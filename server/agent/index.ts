import { runChatAgent, type ChatTurn } from "./chatAgent";
import { runTopQuestion } from "./topQuestion";
import { runDailyBulletin } from "./dailyBulletin";
import { warmUpKnowledgeBase } from "./ragIndex";
import type { AgentReply } from "./embedTypes";

export { warmUpKnowledgeBase };

interface IncomingMessage {
  role: string;
  content: string;
}

export interface ChatRequestBody {
  prompt?: string;
  command?: string;
  messages?: IncomingMessage[];
}

// Các slash command khác (/rank, /gate status, /ticket create, /exam...) chưa có
// logic nghiệp vụ thật trong phạm vi triển khai này — trả lời gợi ý thay vì bịa
// dữ liệu (XP, gate...) để tránh gây hiểu nhầm cho học viên.
const COMMAND_FALLBACK_TEXT =
  "Lệnh này sẽ sớm được kết nối dữ liệu thật! Hiện tại bạn có thể dùng `/top-question` hoặc `/daily-bulletin` " +
  "để trải nghiệm Trợ lý Kute (ReAct Agent + RAG), hoặc gõ @Trợ lý Kute để hỏi đáp trực tiếp nhé 🤖";

function normalizeHistory(messages: unknown): ChatTurn[] {
  if (!Array.isArray(messages)) return [];
  return messages
    .filter((m): m is IncomingMessage => typeof m?.content === "string")
    .slice(-20) // guardrail: chặn payload lịch sử quá dài
    .map((m) => ({ role: m.role === "assistant" ? "assistant" : "user", content: m.content }));
}

/**
 * Dispatcher trung tâm cho route POST /api/chat. Quyết định gửi request tới
 * pipeline nào: slash command đã cài đặt (/top-question, /daily-bulletin),
 * fallback cho command khác, hoặc ReAct chat agent cho hỏi đáp @Trợ lý Kute.
 */
export async function handleChatRequest(body: ChatRequestBody): Promise<AgentReply> {
  const command = body.command?.trim();

  if (command === "top-question") return runTopQuestion();
  if (command === "daily-bulletin") return runDailyBulletin();
  if (command) return { text: COMMAND_FALLBACK_TEXT };

  let history = normalizeHistory(body.messages);
  let prompt = (body.prompt || "").trim();

  // Frontend luôn append tin nhắn hiện tại vào cuối `messages` trước khi gọi API,
  // nên nếu trùng với `prompt` (hoặc prompt rỗng) thì bóc tách ra để tránh lặp.
  if (history.length > 0) {
    const last = history[history.length - 1];
    if (!prompt) {
      prompt = last.content;
      history = history.slice(0, -1);
    } else if (last.role === "user" && last.content === prompt) {
      history = history.slice(0, -1);
    }
  }

  return runChatAgent(prompt, history);
}
