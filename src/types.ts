export type UserStatus = 'online' | 'idle' | 'dnd' | 'offline';

export type RoleCategory = 'Admin' | 'Program Director' | 'Coach' | 'Bot & Tiện ích' | 'Cộng đồng';

export interface DiscordUser {
  id: string;
  name: string;
  username?: string;
  avatar: string;
  status: UserStatus;
  statusText?: string;
  customStatus?: string;
  roleCategory?: RoleCategory;
  roleTitle?: string;
  role?: string;
  isBot?: boolean;
  team?: string;
  joinedDate?: string;
  xp?: number;
  rank?: number;
  badges?: string[];
  activity?: {
    name: string;
    type: 'Playing' | 'Listening' | 'Streaming';
    details?: string;
    icon?: string;
  };
}

export interface DiscordGuild {
  id: string;
  name: string;
  icon: string;
  unreadCount?: number;
  active?: boolean;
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
  color?: string;
  fields?: EmbedField[];
  footer?: string;
  timestamp?: string;
  actionButtons?: EmbedActionButton[];
  buttons?: EmbedActionButton[];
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
    status?: UserStatus;
    roleCategory?: RoleCategory;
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
  category?: string;
  type: 'text' | 'announcement' | 'forum' | 'ticket';
  topic?: string;
  unread?: boolean;
  unreadCount?: number;
}

export interface ChannelCategory {
  id: string;
  name: string;
  channels: Channel[];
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
