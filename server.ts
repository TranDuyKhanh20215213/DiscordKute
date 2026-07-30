import "dotenv/config";
import express from "express";
import path from "path";
import { execFile } from "child_process";
import { createServer as createViteServer } from "vite";

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Route calling Python ReAct Agent
  app.post("/api/chat", (req, res) => {
    try {
      const { prompt, command, messages } = req.body;
      const agentScript = path.join(process.cwd(), "python_agent", "agent.py");

      const args = [agentScript];
      if (command) {
        args.push("--command", command);
      } else if (prompt) {
        args.push("--prompt", prompt);
      } else if (Array.isArray(messages) && messages.length > 0) {
        const lastUserMsg = [...messages].reverse().find((m: any) => m.role === "user");
        const queryText = lastUserMsg ? lastUserMsg.content : "Chào Kute";
        args.push("--prompt", queryText);
      } else {
        args.push("--prompt", "Chào bạn!");
      }

      execFile("python3", args, { timeout: 15000, env: process.env }, (error, stdout, stderr) => {
        if (error) {
          console.error("Python agent error:", stderr || error.message);
          return res.json({
            text: "Chào bạn! Trợ lý Kute sẵn sàng hỗ trợ các thành viên AI20K. Hãy gõ các lệnh `/top-question`, `/daily-bulletin`, `/rank`, `/gate status` hoặc `/ticket create` nhé! ✨",
          });
        }

        try {
          const parsed = JSON.parse(stdout.trim());
          return res.json({ text: parsed.text });
        } catch (e) {
          return res.json({ text: stdout.trim() });
        }
      });
    } catch (err) {
      console.error("Chat endpoint error:", err);
      res.status(500).json({ error: "Internal server error" });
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
