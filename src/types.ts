export type UserStatus = 'online' | 'idle' | 'dnd' | 'offline';

export type RoleCategory = 'Admin' | 'Program Director' | 'Coach' | 'Bot & Tiện ích' | 'Cộng đồng';

export interface DiscordUser {
  id: string;
  name: string;
  avatar: string;
  status: UserStatus;
  customStatus?: string;
  roleCategory: RoleCategory;
  roleTitle?: string;
  isBot?: boolean;
  activity?: {
    name: string;
    type: 'Playing' | 'Listening' | 'Streaming';
    details?: string;
    icon?: string;
  };
}

export interface EmbedField {
  name: string;
  value: string;
  inline?: boolean;
}

export interface EmbedActionButton {
  label: string;
  command?: string;
  url?: string;
  variant?: 'primary' | 'secondary' | 'success' | 'danger';
}

export interface DiscordEmbed {
  title?: string;
  description?: string;
  color?: string; // hex color e.g. "#EAB308"
  fields?: EmbedField[];
  footer?: string;
  timestamp?: string;
  actionButtons?: EmbedActionButton[];
}

export interface ChatMessage {
  id: string;
  sender: {
    id: string;
    name: string;
    avatar: string;
    isBot?: boolean;
    botTag?: string;
    roleColor?: string;
  };
  content: string;
  timestamp: string;
  embeds?: DiscordEmbed[];
  commandUsed?: string;
  pinned?: boolean;
  replyToMessage?: {
    user: string;
    content: string;
  };
  reactions?: {
    emoji: string;
    count: number;
    userReacted?: boolean;
  }[];
  linkPreview?: {
    siteName?: string;
    title: string;
    url: string;
    description?: string;
    image?: string;
  };
}

export interface Channel {
  id: string;
  name: string;
  category: string;
  type: 'text' | 'announcement' | 'forum' | 'ticket';
  topic?: string;
  unreadCount?: number;
}

export interface ForumPost {
  id: string;
  title: string;
  author: {
    name: string;
    avatar: string;
    badge?: string;
  };
  description: string;
  tags: string[];
  likesCount?: number;
  upvotes?: number;
  commentsCount: number;
  newCommentsCount?: number;
  timeAgo: string;
  isPinned?: boolean;
  isNew?: boolean;
  thumbnail?: string;
  qrCodeUrl?: string;
  isSolved?: boolean;
}

export interface SlashCommand {
  command: string;
  description: string;
  usage: string;
  category: string;
  examplePrompt?: string;
}
