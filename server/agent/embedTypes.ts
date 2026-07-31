// Kiểu dữ liệu embed tối giản, khớp với `DiscordEmbed` ở src/types.ts (frontend).
// Khai báo riêng ở phía server để tránh phụ thuộc chéo giữa 2 cụm build
// (Vite cho frontend, esbuild cho server.ts).

export interface AgentEmbedField {
  name: string;
  value: string;
  inline?: boolean;
}

export interface AgentEmbedButton {
  label: string;
  command?: string;
  variant?: "primary" | "secondary" | "success" | "danger";
}

export interface AgentEmbed {
  title?: string;
  description?: string;
  color?: string;
  fields?: AgentEmbedField[];
  buttons?: AgentEmbedButton[];
  footer?: string;
}

export interface AgentReply {
  text: string;
  embeds?: AgentEmbed[];
}
