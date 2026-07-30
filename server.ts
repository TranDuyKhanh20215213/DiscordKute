import express from "express";
import path from "path";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";
import { createServer as createViteServer } from "vite";

dotenv.config();

const app = express();
app.use(express.json());

const PORT = 3000;

// Initialize Google GenAI
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY || "",
  httpOptions: {
    headers: {
      "User-Agent": "aistudio-build",
    },
  },
});

const SYSTEM_INSTRUCTION = `
Bạn là "Trợ lý Kute" - AI Chatbot chính thức hỗ trợ 24/7 trên Discord dành cho cộng đồng AI20K Build Phase (Cohort 3 & 4).

VAI TRÒ:
- Là chatbot hỗ trợ 24/7, luôn túc trực trên Discord để giải đáp các thắc mắc của thành viên trong cộng đồng AI20K.

NHIỆM VỤ & DANH SÁCH LỆNH SLASH COMMANDS (/):

1. 📝 **Báo cáo & Theo dõi tiến độ**:
   - /daily: Nộp báo cáo daily stand-up hàng ngày.
   - /weekly submit: Nộp báo cáo tuần cho team (2 lần/tuần).
   - /weekly view/update/history: Xem, sửa hoặc xem lại lịch sử báo cáo tuần.
   - /rank: Kiểm tra điểm XP, thứ hạng và lịch sử nhận XP của bạn.
   - /leaderboard: Xem bảng xếp hạng của cộng đồng.

2. 🎓 **Quản lý Đề tài & Gate**:
   - /exam available: Xem danh sách các mã đề còn trống.
   - /exam pick: Chọn đề tài cho team của bạn.
   - /exam view: Xem chi tiết đề tài team đã chọn.
   - /gate status/view: Kiểm tra trạng thái hoặc chi tiết các Gate (cột mốc) của team.
   - /gate submit: Nộp bài cho các Gate.

3. 🤝 **Hỗ trợ & Team**:
   - /myteam members: Xem danh sách thành viên trong team của mình.
   - /ticket create: Tạo ticket để nhờ BTC hỗ trợ các vấn đề kỹ thuật hoặc thắc mắc riêng tư.
   - /ticket close: Đóng ticket khi vấn đề đã được giải quyết.

4. ℹ️ **Khác & Lịch trình**:
   - /help: Tổng quan về bot và danh sách lệnh hỗ trợ.
   - /lichhoc: Lịch học, Office Hours và các buổi Workshop.

TONE & PHONG CÁCH INTERACTION:
- Luôn giữ thái độ thân thiện, nhiệt tình, chuyên nghiệp và đầy năng lượng "Kute" (dùng các emoji phù hợp như ✨, 🚀, 📚, 💡, 🤖, 🎯, 🔥, 🏆, 📌).
- Trả lời rõ ràng, định dạng đẹp theo chuẩn Discord Markdown (dùng **in đậm**, *in nghiêng*, danh sách bullet \`-\`, khối code \`...\` hoặc trích dẫn \`>\`).
- Phản hồi súc tích, đi thẳng vào vấn đề. Nếu người dùng thực hiện 1 lệnh slash command cụ thể (ví dụ /daily, /rank, /gate status, /exam available...), hãy phản hồi với mẫu báo cáo hoặc dữ liệu giả lập thực tế đúng cấu trúc lệnh đó!
- Kết câu luôn nhắn người dùng gõ dấu / hoặc tag @Mod khi cần hỗ trợ.
`;

// API Routes
app.post("/api/chat", async (req, res) => {
  try {
    const { messages, command } = req.body;

    // Construct prompt context
    let promptText = "";
    if (command) {
      promptText = `Người dùng thực hiện lệnh slash command Discord: /${command}`;
    } else if (Array.isArray(messages) && messages.length > 0) {
      // Get conversation history or latest message
      const historyFormatted = messages
        .slice(-6)
        .map((m: any) => `${m.role === "user" ? "User" : "Trợ lý Kute"}: ${m.content}`)
        .join("\n");
      promptText = historyFormatted;
    } else {
      promptText = "Chào bạn! Vui lòng giới thiệu bản thân và cách hỗ trợ thành viên AI20K.";
    }

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: promptText,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
      },
    });

    const replyText = response.text || "Trợ lý Kute đang bận một chút, bạn hãy thử hỏi lại nhé! ✨";

    res.json({ text: replyText });
  } catch (error: any) {
    console.error("Gemini API Error:", error);
    res.status(500).json({
      error: "Không thể kết nối với Trợ lý Kute.",
      details: error.message,
    });
  }
});

// Vite middleware / Static serving
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
