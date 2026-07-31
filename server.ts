import "dotenv/config";
import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { handleChatRequest, warmUpKnowledgeBase, type ChatRequestBody } from "./server/agent/index";

async function startServer() {
  const app = express();
  const PORT = process.env.PORT ? parseInt(process.env.PORT, 10) : 3000;

  app.use(express.json({ limit: "1mb" })); // guardrail: chặn payload quá lớn

  // Warm-up RAG index (embed handbook/announcements) ngay khi server khởi động
  // thay vì đợi tin nhắn đầu tiên của học viên phải chờ build index.
  warmUpKnowledgeBase();

  // API Route — Kute ReAct Agent (TypeScript, chạy trực tiếp trong process, dùng
  // @google/genai + model gemini-3.6-flash). Xem server/agent/index.ts.
  app.post("/api/chat", async (req, res) => {
    try {
      const body = req.body as ChatRequestBody;
      const reply = await handleChatRequest(body);
      res.json(reply);
    } catch (err) {
      console.error("Chat endpoint error:", err);
      res.json({
        text: "Xin lỗi bạn, Trợ lý Kute đang gặp sự cố kỹ thuật 🙏. Bạn thử lại sau ít phút nhé!",
      });
    }
  });

  // Vite middleware for development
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
