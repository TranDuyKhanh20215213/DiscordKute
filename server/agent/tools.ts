import fs from "node:fs";
import path from "node:path";
import type { FunctionDeclaration } from "@google/genai";
import { searchKnowledgeBase } from "./ragIndex";
import { getTodayISO, addDaysISO } from "./dateUtils";

// ---------------------------------------------------------------------------
// Tool cho Kute ReAct Agent. Cả 2 tool đều READ-ONLY / không side-effect —
// đây là 1 guardrail có chủ đích: agent hỏi-đáp thông thường không được phép
// ghi/xoá/gửi bất cứ thứ gì, chỉ được phép tra cứu dữ liệu tĩnh.
// ---------------------------------------------------------------------------

const SCHEDULE_PATH = path.join(process.cwd(), "data", "schedule.json");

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
  period: { start: string; end: string; batchStartDate: string };
  activities: ScheduleDay[];
}

function readSchedule(): ScheduleFile | null {
  try {
    return JSON.parse(fs.readFileSync(SCHEDULE_PATH, "utf-8")) as ScheduleFile;
  } catch (err) {
    console.error("[Tools] Không đọc được schedule.json:", err);
    return null;
  }
}

// --- Tool declarations (đây chính là "tool prompt" — mô tả càng rõ, model
// càng gọi đúng tool đúng lúc, giảm hallucination) --------------------------

export const KUTE_TOOLS: FunctionDeclaration[] = [
  {
    name: "get_current_datetime",
    description:
      "Lấy ngày/giờ hiện tại thực tế theo giờ Việt Nam (Asia/Ho_Chi_Minh). BẮT BUỘC gọi tool này trước khi trả " +
      "lời bất kỳ câu hỏi nào có nhắc tới 'hôm nay', 'hôm qua', 'ngày mai', 'thứ mấy', hoặc trước khi gọi " +
      "get_schedule nếu bạn cần tự xác định ngày cụ thể — không được tự đoán ngày hiện tại từ kiến thức cũ.",
    parametersJsonSchema: { type: "object", properties: {} },
  },
  {
    name: "search_knowledge_base",
    description:
      "Tìm kiếm trong Sổ tay học viên (quy định, trợ cấp/học phí, cách tính điểm, cơ sở vật chất, FAQ) và " +
      "các Thông báo chính thức của BTC (workshop, office hours). BẮT BUỘC gọi tool này trước khi trả lời " +
      "bất kỳ câu hỏi nào liên quan đến quy định/nội dung/chính sách của chương trình AI20K — không được tự " +
      "suy đoán hay bịa thông tin cụ thể (số tiền, ngày tháng, tên người, điều kiện) nếu chưa tra cứu.",
    parametersJsonSchema: {
      type: "object",
      properties: {
        query: {
          type: "string",
          description: "Câu hỏi hoặc từ khoá tiếng Việt cần tìm, ví dụ: 'chính sách bảo lưu và trợ cấp'.",
        },
      },
      required: ["query"],
    },
  },
  {
    name: "get_schedule",
    description:
      "Tra cứu lịch Workshop / Office Hours / Mentor Duty / Demo Day của chương trình theo ngày cụ thể hoặc " +
      "khoảng thời gian. Dùng khi học viên hỏi 'hôm nay/ngày mai/tuần này có gì', hoặc hỏi lịch của 1 ngày cụ thể.",
    parametersJsonSchema: {
      type: "object",
      properties: {
        range: {
          type: "string",
          enum: ["today", "tomorrow", "this_week", "upcoming", "all"],
          description: "Khoảng thời gian cần tra. Mặc định là 'today' nếu không truyền date.",
        },
        date: {
          type: "string",
          description: "Ngày cụ thể định dạng YYYY-MM-DD, ví dụ 2026-07-31. Ưu tiên hơn range nếu có.",
        },
      },
    },
  },
];

const ALLOWED_RANGES = new Set(["today", "tomorrow", "this_week", "upcoming", "all"]);

function getScheduleImpl(args: { range?: string; date?: string }) {
  const schedule = readSchedule();
  if (!schedule) return { error: "Không tải được dữ liệu lịch học." };

  const today = getTodayISO();
  let targetDates: string[] | null = null; // null => lấy tất cả

  if (args.date) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(args.date)) {
      return { error: `Tham số date '${args.date}' không đúng định dạng YYYY-MM-DD.` };
    }
    targetDates = [args.date];
  } else {
    const range = ALLOWED_RANGES.has(args.range || "") ? args.range! : "today";
    if (range === "all") {
      targetDates = null;
    } else if (range === "tomorrow") {
      targetDates = [addDaysISO(today, 1)];
    } else if (range === "this_week") {
      targetDates = Array.from({ length: 7 }, (_, i) => addDaysISO(today, i));
    } else if (range === "upcoming") {
      targetDates = Array.from({ length: 14 }, (_, i) => addDaysISO(today, i));
    } else {
      targetDates = [today];
    }
  }

  const matched = targetDates
    ? schedule.activities.filter((a) => targetDates!.includes(a.date))
    : schedule.activities;

  return {
    today,
    cohort: schedule.cohort,
    period: schedule.period,
    results: matched.map((a) => ({
      date: a.date,
      day: a.day,
      events: a.events.map((e) => ({ type: e.type, time: e.time })),
    })),
  };
}

/**
 * Chạy 1 tool call theo tên, có validate/try-catch để trả lỗi có kiểm soát
 * về cho model tự sửa thay vì làm crash cả request (guardrail).
 */
export async function runTool(name: string, rawArgs: unknown): Promise<Record<string, unknown>> {
  const args = (typeof rawArgs === "object" && rawArgs !== null ? rawArgs : {}) as Record<string, unknown>;

  try {
    switch (name) {
      case "get_current_datetime": {
        const now = new Date();
        const today = getTodayISO();
        const weekday = new Intl.DateTimeFormat("vi-VN", { timeZone: "Asia/Ho_Chi_Minh", weekday: "long" }).format(now);
        const time = new Intl.DateTimeFormat("vi-VN", {
          timeZone: "Asia/Ho_Chi_Minh",
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        }).format(now);
        return {
          date: today,
          weekday,
          time,
          timezone: "Asia/Ho_Chi_Minh",
          yesterday: addDaysISO(today, -1),
          tomorrow: addDaysISO(today, 1),
        };
      }
      case "search_knowledge_base": {
        const query = typeof args.query === "string" ? args.query.slice(0, 500) : "";
        if (!query.trim()) return { error: "Thiếu tham số query." };
        const results = await searchKnowledgeBase(query, 4);
        if (results.length === 0) {
          return { results: [], note: "Không tìm thấy tài liệu liên quan trong handbook/thông báo." };
        }
        return { results };
      }
      case "get_schedule": {
        const range = typeof args.range === "string" ? args.range : undefined;
        const date = typeof args.date === "string" ? args.date : undefined;
        return getScheduleImpl({ range, date });
      }
      default:
        // Guardrail: model không được phép gọi tool ngoài allow-list.
        return { error: `Tool '${name}' không tồn tại hoặc không được phép sử dụng.` };
    }
  } catch (err) {
    console.error(`[Tools] Lỗi khi chạy tool '${name}':`, err);
    return { error: "Đã có lỗi kỹ thuật khi tra cứu dữ liệu, hãy thử trả lời dựa trên thông tin đã có hoặc xin lỗi người dùng." };
  }
}
