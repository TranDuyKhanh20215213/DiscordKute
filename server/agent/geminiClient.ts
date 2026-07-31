import "dotenv/config";
import { GoogleGenAI, HarmCategory, HarmBlockThreshold } from "@google/genai";
import type { SafetySetting } from "@google/genai";

// ---------------------------------------------------------------------------
// Cấu hình dùng chung cho toàn bộ Kute ReAct Agent (chat agent, /top-question,
// /daily-bulletin và RAG index). Chỉ có 1 nơi khởi tạo client Gemini để tránh
// rò rỉ / nhân bản API key ra nhiều module.
// ---------------------------------------------------------------------------

const RAW_API_KEY = process.env.GEMINI_API_KEY?.trim();

if (!RAW_API_KEY) {
  // Không throw để server vẫn khởi động được (guardrail: fail soft, không crash
  // toàn bộ app chỉ vì thiếu key) — các handler sẽ tự trả lời fallback.
  console.warn(
    "[Kute Agent] Thiếu GEMINI_API_KEY trong .env — Trợ lý Kute sẽ trả lời ở chế độ fallback."
  );
}

export const ai = new GoogleGenAI({ apiKey: RAW_API_KEY || "MISSING_KEY" });

export function hasApiKey(): boolean {
  return Boolean(RAW_API_KEY);
}

// Model sinh câu trả lời / lý luận ReAct.
export const CHAT_MODEL = "gemini-3.6-flash";

// Model embedding dùng cho RAG. text-embedding-004 đã bị Google khai tử
// (14/01/2026) nên bắt buộc dùng gemini-embedding-001.
export const EMBEDDING_MODEL = "gemini-embedding-001";

// Guardrail: chặn nội dung độc hại ở mức vừa phải — đủ an toàn cho môi trường
// học viên đại học nhưng không quá tay gây false-positive với thảo luận kỹ thuật.
export const DEFAULT_SAFETY_SETTINGS: SafetySetting[] = [
  { category: HarmCategory.HARM_CATEGORY_HARASSMENT, threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE },
  { category: HarmCategory.HARM_CATEGORY_HATE_SPEECH, threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE },
  { category: HarmCategory.HARM_CATEGORY_SEXUALLY_EXPLICIT, threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE },
  { category: HarmCategory.HARM_CATEGORY_DANGEROUS_CONTENT, threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE },
];

// Guardrail: giới hạn số vòng lặp ReAct (reason -> act -> observe) để tránh
// model gọi tool vô hạn, vừa tốn quota vừa treo request.
export const MAX_REACT_STEPS = 5;

// Guardrail: timeout tổng cho một lượt trả lời của agent (ms).
export const AGENT_TIMEOUT_MS = 25_000;
