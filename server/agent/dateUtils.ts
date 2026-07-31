const TZ = "Asia/Ho_Chi_Minh";

/** Ngày hôm nay theo giờ Việt Nam, dạng YYYY-MM-DD — độc lập với timezone của máy chủ. */
export function getTodayISO(): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: TZ,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
}

export function addDaysISO(iso: string, days: number): string {
  const [y, m, d] = iso.split("-").map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  dt.setUTCDate(dt.getUTCDate() + days);
  return dt.toISOString().slice(0, 10);
}

/**
 * chatlog_structured.json dùng timestamp dạng "16:01 31/7/26" (H:mm d/M/yy,
 * giờ Việt Nam). Chuyển về YYYY-MM-DD để so sánh với getTodayISO().
 * Trả về null nếu không parse được (guardrail: không throw, không rớt tin nhắn khác).
 */
export function parseChatlogDateISO(timestamp: string): string | null {
  const match = timestamp.trim().match(/(\d{1,2}):(\d{2})\s+(\d{1,2})\/(\d{1,2})\/(\d{2})$/);
  if (!match) return null;
  const [, , , d, mo, y] = match;
  const day = d.padStart(2, "0");
  const month = mo.padStart(2, "0");
  const year = `20${y}`;
  return `${year}-${month}-${day}`;
}
