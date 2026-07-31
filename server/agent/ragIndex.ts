import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { ai, hasApiKey, EMBEDDING_MODEL } from "./geminiClient";

// ---------------------------------------------------------------------------
// RAG index: chunk hoá data/handbook.json + data/announcements.json, embed
// bằng gemini-embedding-001, cache ra data/embeddings_cache.json (chỉ tính
// lại khi nội dung nguồn thay đổi) và cho phép tìm kiếm bằng cosine similarity.
// ---------------------------------------------------------------------------

const DATA_DIR = path.join(process.cwd(), "data");
const HANDBOOK_PATH = path.join(DATA_DIR, "handbook.json");
const ANNOUNCEMENTS_PATH = path.join(DATA_DIR, "announcements.json");
const CACHE_PATH = path.join(DATA_DIR, "embeddings_cache.json");

export interface KnowledgeChunk {
  id: string;
  source: "handbook" | "announcements";
  title: string;
  text: string;
}

interface CachedChunk extends KnowledgeChunk {
  embedding: number[];
}

interface EmbeddingCache {
  model: string;
  sourceHash: string;
  chunks: CachedChunk[];
}

let indexPromise: Promise<CachedChunk[]> | null = null;

function readJson<T>(filePath: string): T | null {
  try {
    return JSON.parse(fs.readFileSync(filePath, "utf-8")) as T;
  } catch (err) {
    console.error(`[RAG] Không đọc được ${filePath}:`, err);
    return null;
  }
}

interface Handbook {
  leadership?: Record<string, unknown>;
  key_features?: string[];
  structure?: Record<string, string>;
  schedule?: Record<string, string>;
  evaluation?: string[];
  rules?: Record<string, string>;
  facilities?: string[];
  faq?: { q: string; a: string }[];
}

interface AnnouncementDoc {
  doc_id: string;
  title: string;
  category?: string;
  content: string;
  metadata?: Record<string, unknown>;
}

function buildHandbookChunks(handbook: Handbook): KnowledgeChunk[] {
  const chunks: KnowledgeChunk[] = [];
  const add = (id: string, title: string, text: string) => {
    if (text && text.trim()) chunks.push({ id: `handbook_${id}`, source: "handbook", title, text: text.trim() });
  };

  if (handbook.leadership) {
    add(
      "leadership",
      "Ban lãnh đạo & đầu mối liên hệ chương trình",
      Object.entries(handbook.leadership)
        .map(([k, v]) => `${k}: ${Array.isArray(v) ? v.join("; ") : v}`)
        .join("\n")
    );
  }
  if (handbook.key_features?.length) {
    add("key_features", "Đặc điểm nổi bật của chương trình", handbook.key_features.join("\n"));
  }
  if (handbook.structure) {
    add(
      "structure",
      "Cấu trúc 3 giai đoạn của chương trình",
      Object.values(handbook.structure).join("\n")
    );
  }
  if (handbook.schedule) {
    add(
      "daily_schedule",
      "Lịch học hàng ngày & địa điểm",
      Object.entries(handbook.schedule)
        .map(([k, v]) => `${k}: ${v}`)
        .join("\n")
    );
  }
  if (handbook.evaluation?.length) {
    add("evaluation", "Tiêu chí đánh giá / chấm điểm", handbook.evaluation.join("\n"));
  }
  if (handbook.rules) {
    add(
      "rules",
      "Quy định: chuyên cần, bảo lưu, hoàn thành chương trình, trợ cấp/học phí",
      Object.entries(handbook.rules)
        .map(([k, v]) => `${k}: ${v}`)
        .join("\n")
    );
  }
  if (handbook.facilities?.length) {
    add("facilities", "Cơ sở vật chất hỗ trợ học viên", handbook.facilities.join("\n"));
  }
  handbook.faq?.forEach((item, i) => {
    add(`faq_${i}`, `FAQ: ${item.q}`, `Hỏi: ${item.q}\nĐáp: ${item.a}`);
  });

  return chunks;
}

function buildAnnouncementChunks(docs: AnnouncementDoc[]): KnowledgeChunk[] {
  return docs.map((doc) => ({
    id: `announcement_${doc.doc_id}`,
    source: "announcements" as const,
    title: doc.title,
    text: [
      doc.title,
      doc.category ? `Danh mục: ${doc.category}` : "",
      doc.content,
      doc.metadata ? `Thông tin thêm: ${JSON.stringify(doc.metadata)}` : "",
    ]
      .filter(Boolean)
      .join("\n"),
  }));
}

function loadSourceChunks(): KnowledgeChunk[] {
  const handbook = readJson<Handbook>(HANDBOOK_PATH);
  const announcements = readJson<AnnouncementDoc[]>(ANNOUNCEMENTS_PATH);
  return [
    ...(handbook ? buildHandbookChunks(handbook) : []),
    ...(announcements ? buildAnnouncementChunks(announcements) : []),
  ];
}

function hashChunks(chunks: KnowledgeChunk[]): string {
  const raw = chunks.map((c) => `${c.id}::${c.text}`).join("\n---\n");
  return crypto.createHash("sha256").update(raw).digest("hex");
}

function loadCache(): EmbeddingCache | null {
  if (!fs.existsSync(CACHE_PATH)) return null;
  try {
    return JSON.parse(fs.readFileSync(CACHE_PATH, "utf-8")) as EmbeddingCache;
  } catch {
    return null;
  }
}

function saveCache(cache: EmbeddingCache) {
  try {
    fs.writeFileSync(CACHE_PATH, JSON.stringify(cache), "utf-8");
  } catch (err) {
    console.error("[RAG] Không ghi được cache embedding:", err);
  }
}

async function embedTexts(texts: string[], taskType: "RETRIEVAL_DOCUMENT" | "RETRIEVAL_QUERY"): Promise<number[][]> {
  // Gemini embedContent nhận tối đa ~100 đoạn/lần gọi — corpus của chúng ta nhỏ
  // (vài chục chunk) nên gọi 1 lần là đủ, nhưng vẫn chia batch 32 để an toàn.
  const BATCH = 32;
  const out: number[][] = [];
  for (let i = 0; i < texts.length; i += BATCH) {
    const batch = texts.slice(i, i + BATCH);
    const res = await ai.models.embedContent({
      model: EMBEDDING_MODEL,
      contents: batch,
      config: { taskType },
    });
    for (const e of res.embeddings ?? []) {
      out.push(e.values ?? []);
    }
  }
  return out;
}

async function buildIndex(): Promise<CachedChunk[]> {
  const sourceChunks = loadSourceChunks();
  if (sourceChunks.length === 0) {
    console.warn("[RAG] Không tìm thấy dữ liệu nguồn (handbook/announcements) để index.");
    return [];
  }

  const sourceHash = hashChunks(sourceChunks);
  const cached = loadCache();
  if (cached && cached.sourceHash === sourceHash && cached.model === EMBEDDING_MODEL && cached.chunks.length === sourceChunks.length) {
    return cached.chunks;
  }

  if (!hasApiKey()) {
    console.warn("[RAG] Thiếu GEMINI_API_KEY — bỏ qua việc build embedding index.");
    return [];
  }

  console.log(`[RAG] Đang embed ${sourceChunks.length} đoạn tài liệu (${EMBEDDING_MODEL})...`);
  const embeddings = await embedTexts(sourceChunks.map((c) => c.text), "RETRIEVAL_DOCUMENT");
  const chunks: CachedChunk[] = sourceChunks.map((c, i) => ({ ...c, embedding: embeddings[i] ?? [] }));

  saveCache({ model: EMBEDDING_MODEL, sourceHash, chunks });
  console.log(`[RAG] Đã build xong index (${chunks.length} chunk).`);
  return chunks;
}

function getIndex(): Promise<CachedChunk[]> {
  if (!indexPromise) {
    indexPromise = buildIndex().catch((err) => {
      console.error("[RAG] Lỗi khi build index:", err);
      indexPromise = null; // cho phép thử lại ở lần gọi sau
      return [];
    });
  }
  return indexPromise;
}

function cosineSimilarity(a: number[], b: number[]): number {
  if (!a.length || !b.length || a.length !== b.length) return -1;
  let dot = 0;
  let normA = 0;
  let normB = 0;
  for (let i = 0; i < a.length; i++) {
    dot += a[i] * b[i];
    normA += a[i] * a[i];
    normB += b[i] * b[i];
  }
  if (normA === 0 || normB === 0) return -1;
  return dot / (Math.sqrt(normA) * Math.sqrt(normB));
}

export interface RetrievedChunk {
  title: string;
  source: string;
  text: string;
  score: number;
}

/**
 * Tìm các đoạn tài liệu (handbook + thông báo) liên quan nhất tới `query`.
 * Đây là "Retrieval" trong RAG — được gọi từ tool `search_knowledge_base`.
 */
export async function searchKnowledgeBase(query: string, topK = 4): Promise<RetrievedChunk[]> {
  const trimmed = query.trim();
  if (!trimmed) return [];

  const chunks = await getIndex();
  if (chunks.length === 0 || !hasApiKey()) return [];

  const [queryEmbedding] = await embedTexts([trimmed], "RETRIEVAL_QUERY");
  if (!queryEmbedding || queryEmbedding.length === 0) return [];

  return chunks
    .map((c) => ({ title: c.title, source: c.source, text: c.text, score: cosineSimilarity(queryEmbedding, c.embedding) }))
    .filter((r) => r.score > 0.3) // guardrail: bỏ kết quả không liên quan thay vì nhồi rác vào context
    .sort((a, b) => b.score - a.score)
    .slice(0, topK);
}

/** Cho phép warm-up index ngay khi server khởi động thay vì đợi request đầu tiên. */
export function warmUpKnowledgeBase() {
  getIndex().catch(() => {});
}
