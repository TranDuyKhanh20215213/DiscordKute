import fs from "node:fs";
import path from "node:path";
import { ai, CHAT_MODEL, DEFAULT_SAFETY_SETTINGS, hasApiKey } from "./geminiClient";
import { getTodayISO, parseChatlogDateISO } from "./dateUtils";
import type { AgentReply } from "./embedTypes";

// ---------------------------------------------------------------------------
// /daily-bulletin — xâu chuỗi 3 nguồn dữ liệu tĩnh (schedule.json hôm nay +
// announcements.json liên quan + chủ đề đang hot trong chatlog hôm nay) rồi
// dùng Gemini viết lại thành bản tin ngắn gọn. Cũng là pipeline "closed",
// không cho model gọi tool — input đã được chuẩn bị sẵn từ trước.
// ---------------------------------------------------------------------------

const DATA_DIR = path.join(process.cwd(), "data");

interface ScheduleEvent {
  type: string;
  time: string;
}
interface ScheduleDay {
  date: string;
  day: string;
  events: ScheduleEvent[];
}
interface ScheduleFile {
  cohort: string;
  activities: ScheduleDay[];
}

interface AnnouncementDoc {
  doc_id: string;
  title: string;
  category?: string;
  content: string;
  metadata?: { date?: string };
}

interface ChatLogMessage {
  sender: string;
  timestamp: string;
  content: string;
}
interface ChatLogTopic {
  topic: string;
  messages: ChatLogMessage[];
}

function readJson<T>(filePath: string): T | null {
  try {
    return JSON.parse(fs.readFileSync(filePath, "utf-8")) as T;
  } catch (err) {
    console.error(`[DailyBulletin] Không đọc được ${filePath}:`, err);
    return null;
  }
}

function clean(text: string, max: number): string {
  return (text || "").replace(/\s+/g, " ").trim().slice(0, max);
}

function getTodayEvents(today: string): { day: string; events: ScheduleEvent[] } | null {
  const schedule = readJson<ScheduleFile>(path.join(DATA_DIR, "schedule.json"));
  const day = schedule?.activities.find((a) => a.date === today);
  return day ? { day: day.day, events: day.events } : null;
}

function getRelevantAnnouncements(today: string): AnnouncementDoc[] {
  const docs = readJson<AnnouncementDoc[]>(path.join(DATA_DIR, "announcements.json")) || [];
  // Ưu tiên thông báo đúng ngày hôm nay, sau đó tới thông báo lịch tuần chung.
  const todays = docs.filter((d) => d.metadata?.date === today);
  const weekly = docs.filter((d) => d.category === "Lịch tuần");
  const merged = [...todays, ...weekly.filter((d) => !todays.includes(d))];
  return merged.slice(0, 3);
}

function getHotTopicsToday(today: string, limit = 3): { topic: string; question: string; messageCount: number }[] {
  const topics = readJson<ChatLogTopic[]>(path.join(DATA_DIR, "chatlog_structured.json")) || [];
  return topics
    .filter((t) => t.messages[0] && parseChatlogDateISO(t.messages[0].timestamp) === today)
    .sort((a, b) => b.messages.length - a.messages.length)
    .slice(0, limit)
    .map((t) => ({ topic: t.topic, question: clean(t.messages[0].content, 200), messageCount: t.messages.length }));
}

function templateFallback(
  today: string,
  scheduleInfo: { day: string; events: ScheduleEvent[] } | null,
  hotTopics: { topic: string; question: string; messageCount: number }[]
): AgentReply {
  const scheduleLines = scheduleInfo?.events.length
    ? scheduleInfo.events.map((e) => `• ${e.time} — ${e.type}`)
    : ["Hôm nay không có Workshop / Office Hours / Mentor Duty chính thức nào."];
  const hotLines = hotTopics.length
    ? hotTopics.map((h) => `• **${h.topic}** (${h.messageCount} tin nhắn) — ${h.question}`)
    : ["Chưa có chủ đề nổi bật nào được ghi nhận hôm nay."];

  return {
    text: `📰 **Bản tin AI20K ngày ${today}**`,
    embeds: [
      {
        title: `📰 Bản tin hôm nay — ${today}`,
        color: "#5865F2",
        fields: [
          { name: "🗓️ Lịch hôm nay", value: scheduleLines.join("\n") },
          { name: "🔥 Chủ đề đang hot", value: hotLines.join("\n") },
        ],
      },
    ],
  };
}

interface BulletinPayload {
  headline: string;
  schedule_lines: string[];
  hot_topics: string[];
  closing?: string;
}

export async function runDailyBulletin(): Promise<AgentReply> {
  const today = getTodayISO();
  const scheduleInfo = getTodayEvents(today);
  const announcements = getRelevantAnnouncements(today);
  const hotTopics = getHotTopicsToday(today);

  if (!hasApiKey()) return templateFallback(today, scheduleInfo, hotTopics);

  const scheduleText = scheduleInfo?.events.length
    ? scheduleInfo.events.map((e) => `- ${e.time}: ${e.type}`).join("\n")
    : "- Không có sự kiện chính thức nào trong lịch hôm nay.";

  const announcementsText = announcements.length
    ? announcements.map((a) => `- [${a.title}] ${clean(a.content, 300)}`).join("\n")
    : "- Không có thông báo nào nổi bật.";

  const hotTopicsText = hotTopics.length
    ? hotTopics.map((h) => `- (${h.messageCount} tin nhắn) ${h.topic}: ${h.question}`).join("\n")
    : "- Chưa có chủ đề nào được thảo luận nhiều hôm nay.";

  const prompt = `Bạn đang soạn "Bản tin hàng ngày" cho kênh Discord của chương trình đào tạo AI20K, ngày ${today}. Dữ liệu có sẵn:

LỊCH HỌC HÔM NAY:
${scheduleText}

THÔNG BÁO LIÊN QUAN:
${announcementsText}

CHỦ ĐỀ ĐANG ĐƯỢC THẢO LUẬN SÔI NỔI HÔM NAY:
${hotTopicsText}

Hãy viết lại thành bản tin ngắn gọn, chỉ dựa trên dữ liệu trên (không bịa thêm sự kiện/thông tin khác):
- headline: 1 câu mở đầu thân thiện, có thể nêu tổng quan hôm nay có mấy sự kiện.
- schedule_lines: danh sách các dòng mô tả sự kiện hôm nay (giờ - tên sự kiện, kèm 1 ý ngắn nếu có thông báo liên quan); nếu không có sự kiện thì trả về 1 dòng nói rõ điều đó.
- hot_topics: danh sách 1-3 dòng tóm tắt các chủ đề đang hot, viết tự nhiên, dễ hiểu; nếu không có thì để mảng rỗng.
- closing: 1 câu chốt ngắn, khích lệ hoặc nhắc nhở học viên.`;

  try {
    const response = await ai.models.generateContent({
      model: CHAT_MODEL,
      contents: [{ role: "user", parts: [{ text: prompt }] }],
      config: {
        safetySettings: DEFAULT_SAFETY_SETTINGS,
        temperature: 0.4,
        responseMimeType: "application/json",
        responseJsonSchema: {
          type: "object",
          properties: {
            headline: { type: "string" },
            schedule_lines: { type: "array", items: { type: "string" } },
            hot_topics: { type: "array", items: { type: "string" } },
            closing: { type: "string" },
          },
          required: ["headline", "schedule_lines"],
        },
      },
    });

    const parsed = JSON.parse(response.text || "{}") as BulletinPayload;
    if (!parsed.headline) return templateFallback(today, scheduleInfo, hotTopics);

    return {
      text: `📰 ${parsed.headline}${parsed.closing ? `\n${parsed.closing}` : ""}`,
      embeds: [
        {
          title: `📰 Bản tin hôm nay — ${today}`,
          color: "#5865F2",
          fields: [
            { name: "🗓️ Lịch hôm nay", value: (parsed.schedule_lines || []).join("\n") || "Không có sự kiện nào." },
            { name: "🔥 Chủ đề đang hot", value: (parsed.hot_topics || []).join("\n") || "Chưa có chủ đề nổi bật." },
          ],
        },
      ],
    };
  } catch (err) {
    console.error("[DailyBulletin] Lỗi khi gọi Gemini:", err);
    return templateFallback(today, scheduleInfo, hotTopics);
  }
}
