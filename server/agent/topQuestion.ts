import fs from "node:fs";
import path from "node:path";
import { ai, CHAT_MODEL, DEFAULT_SAFETY_SETTINGS, hasApiKey } from "./geminiClient";
import { getTodayISO, addDaysISO, parseChatlogDateISO } from "./dateUtils";
import type { AgentReply } from "./embedTypes";

// ---------------------------------------------------------------------------
// /top-question — đọc data/chatlog_structured.json, lọc các thread câu hỏi
// của học viên trong ngày HÔM QUA (không phải hôm nay — bản tin /daily-bulletin
// mới là của hôm nay; /top-question tổng kết một ngày hoạt động đã khép lại),
// rồi dùng Gemini (1 lần gọi, KHÔNG cho dùng tool) để gom nhóm/khái quát hoá
// thành Top 5 câu hỏi thường gặp nhất. Đây là pipeline "closed" (không phải
// ReAct tự do) vì input đã được chuẩn bị sẵn.
// ---------------------------------------------------------------------------

const CHATLOG_PATH = path.join(process.cwd(), "data", "chatlog_structured.json");
const MAX_CANDIDATES = 80; // guardrail: chặn phình prompt nếu log lớn hơn dự kiến

interface ChatLogMessage {
  sender: string;
  timestamp: string;
  content: string;
}

interface ChatLogTopic {
  topic: string;
  messages: ChatLogMessage[];
}

function loadChatlog(): ChatLogTopic[] {
  try {
    const raw = JSON.parse(fs.readFileSync(CHATLOG_PATH, "utf-8"));
    return Array.isArray(raw) ? raw : [];
  } catch (err) {
    console.error("[TopQuestion] Không đọc được chatlog_structured.json:", err);
    return [];
  }
}

function clean(text: string, max: number): string {
  return (text || "").replace(/\s+/g, " ").trim().slice(0, max);
}

function buildCandidateBlock(topic: ChatLogTopic, idx: number): string {
  const question = clean(topic.messages[0]?.content, 300);
  const answers = topic.messages
    .slice(1, 3)
    .map((m) => clean(m.content, 200))
    .filter(Boolean)
    .join(" | ");
  return `#${idx + 1} [Chủ đề gốc: ${topic.topic}]\nCâu hỏi: ${question}${answers ? `\nTrao đổi trong thread: ${answers}` : ""}`;
}

interface TopQuestionItem {
  question: string;
  count: number;
  answer_hint?: string;
}

const EMPTY_REPLY: AgentReply = {
  text: "Hôm qua Trợ lý Kute chưa ghi nhận đủ câu hỏi trong log để tổng hợp Top câu hỏi 📋. Quay lại sau nhé!",
};

function fallbackWithoutLLM(topics: ChatLogTopic[], usingYesterday: boolean): AgentReply {
  const top = topics.slice(0, 5).map((t) => ({
    question: clean(t.messages[0]?.content, 200),
    count: 1,
  }));
  return buildEmbedReply(top, usingYesterday);
}

function buildEmbedReply(items: TopQuestionItem[], usingYesterday: boolean): AgentReply {
  if (items.length === 0) return EMPTY_REPLY;
  const periodLabel = usingYesterday ? "hôm qua" : "gần đây";
  return {
    text: `📌 **Top ${items.length} câu hỏi được hỏi nhiều nhất ${periodLabel}** — tổng hợp tự động từ kênh hỏi đáp AI20K.`,
    embeds: [
      {
        title: `📌 Top ${items.length} câu hỏi ${periodLabel} (AI20K)`,
        description: "Tổng hợp & khái quát hoá bằng Trợ lý Kute từ các thread hỏi đáp thực tế trên Discord.",
        color: "#EAB308",
        fields: items.map((it, i) => ({
          name: `#${i + 1} · ${it.count} lượt hỏi tương tự — ${it.question}`,
          value: it.answer_hint?.trim() || "Chưa có câu trả lời chính thức trong log, hãy hỏi BTC/Lab Coach ở Office Hours nhé.",
        })),
      },
    ],
  };
}

export async function runTopQuestion(): Promise<AgentReply> {
  const topics = loadChatlog();
  if (topics.length === 0) return EMPTY_REPLY;

  // /top-question tổng kết câu hỏi của NGÀY HÔM QUA (khác /daily-bulletin
  // là của hôm nay) — dùng get_current_datetime cùng cơ chế tính ngày (dateUtils)
  // để đảm bảo nhất quán, không lệch múi giờ.
  const yesterday = addDaysISO(getTodayISO(), -1);
  const yesterdaysTopics = topics.filter((t) => {
    const first = t.messages[0];
    return first && parseChatlogDateISO(first.timestamp) === yesterday;
  });
  const usingYesterday = yesterdaysTopics.length > 0;
  const selected = (usingYesterday ? yesterdaysTopics : topics).slice(0, MAX_CANDIDATES);

  if (!hasApiKey()) return fallbackWithoutLLM(selected, usingYesterday);

  const candidateBlock = selected.map(buildCandidateBlock).join("\n\n");
  const periodLabel = usingYesterday ? "hôm qua" : "gần đây";
  const prompt = `Dưới đây là ${selected.length} câu hỏi học viên đã đặt ra ${periodLabel} trong chương trình đào tạo AI20K (mỗi mục có chủ đề gốc, nội dung câu hỏi, và có thể kèm vài tin nhắn trả lời trong thread):

${candidateBlock}

Nhiệm vụ:
1. Gom nhóm các câu hỏi có CÙNG Ý NGHĨA / cùng chủ đề thực chất lại với nhau (dù cách diễn đạt khác nhau).
2. Chọn ra tối đa 5 nhóm được hỏi nhiều nhất hoặc đáng chú ý nhất.
3. Với mỗi nhóm: viết lại thành 1 câu hỏi khái quát, ngắn gọn, rõ ràng bằng tiếng Việt (question); đếm số câu hỏi gốc thuộc nhóm đó (count); nếu trong dữ liệu có câu trả lời liên quan thì tóm tắt lại ngắn gọn thành answer_hint (nếu không có thì bỏ trống).
Chỉ dựa trên dữ liệu đã cho ở trên, không bịa thêm thông tin ngoài dữ liệu.`;

  try {
    const response = await ai.models.generateContent({
      model: CHAT_MODEL,
      contents: [{ role: "user", parts: [{ text: prompt }] }],
      config: {
        safetySettings: DEFAULT_SAFETY_SETTINGS,
        temperature: 0.3,
        responseMimeType: "application/json",
        responseJsonSchema: {
          type: "object",
          properties: {
            items: {
              type: "array",
              maxItems: 5,
              items: {
                type: "object",
                properties: {
                  question: { type: "string" },
                  count: { type: "integer" },
                  answer_hint: { type: "string" },
                },
                required: ["question", "count"],
              },
            },
          },
          required: ["items"],
        },
      },
    });

    const parsed = JSON.parse(response.text || "{}") as { items?: TopQuestionItem[] };
    const items = Array.isArray(parsed.items) ? parsed.items.slice(0, 5) : [];
    if (items.length === 0) return fallbackWithoutLLM(selected, usingYesterday);
    return buildEmbedReply(items, usingYesterday);
  } catch (err) {
    console.error("[TopQuestion] Lỗi khi gọi Gemini:", err);
    return fallbackWithoutLLM(selected, usingYesterday);
  }
}
