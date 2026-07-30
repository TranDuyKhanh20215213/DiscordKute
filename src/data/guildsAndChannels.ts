import { DiscordGuild, ChannelCategory } from '../types';

export const GUILDS: DiscordGuild[] = [
  {
    id: 'ai20k',
    name: 'AI20K Build Phase 2026',
    icon: '🚀',
    unreadCount: 5,
    active: true,
  },
  {
    id: 'vinuni',
    name: 'VinUni AI Club',
    icon: '🏫',
    unreadCount: 0,
  },
  {
    id: 'general-dev',
    name: 'VietAI Community',
    icon: '🇻🇳',
    unreadCount: 2,
  },
];

export const CHANNELS: ChannelCategory[] = [
  {
    id: 'welcome-rules',
    name: 'NHẬP MÔN & QUY ĐỊNH',
    channels: [
      {
        id: 'welcome',
        name: 'chào-mừng-rules',
        type: 'text',
        topic: 'Đọc kĩ nội quy và xác nhận onboarding để vào server Discord AI20K.',
      },
      {
        id: 'thong-bao',
        name: 'thông-báo-chung',
        type: 'text',
        topic: 'Kênh thông báo chính thức từ BTC, Giám đốc chương trình và Mentors.',
        unread: true,
      },
      {
        id: 'so-tay',
        name: 'sổ-tay-sinh-viên',
        type: 'text',
        topic: 'Tra cứu quy định điểm danh, trợ cấp, mốc Gate và quy tắc AI-log.',
      },
    ],
  },
  {
    id: 'ai-assistant',
    name: '🤖 TRỢ LÝ KUTE 24/7',
    channels: [
      {
        id: 'go-commands',
        name: '🤖-gõ-commands',
        type: 'text',
        topic: 'Gõ lệnh / để hỏi Trợ lý Kute, tra cứu RAG, nộp /daily, /weekly, /top-question, /daily-bulletin.',
      },
      {
        id: 'bot-commands-lab',
        name: 'gõ-commands-sub',
        type: 'text',
        topic: 'Kênh dự phòng tương tác lệnh bot.',
      },
    ],
  },
  {
    id: 'discussions',
    name: '💬 TRẢI NGHIỆM & THẢO LUẬN',
    channels: [
      {
        id: 'chia-se',
        name: 'chia-sẻ',
        type: 'forum',
        topic: 'Kênh Diễn đàn Chia sẻ kinh nghiệm, Slide bài giảng, Skill Vibe Coding, AI Feature demo.',
      },
      {
        id: 'hoi-dap',
        name: 'hỏi-đáp',
        type: 'forum',
        topic: 'Hỏi đáp kỹ thuật, Bug report vlearn, hỏi trợ cấp & điểm danh cùng Lab Coach.',
        unread: true,
      },
      {
        id: 'chung',
        name: 'chung',
        type: 'text',
        topic: 'Trò chuyện sinh hoạt, gửi form khảo sát, tìm đồ thất lạc phòng Lab.',
      },
    ],
  },
  {
    id: 'support-channels',
    name: '🎫 HỖ TRỢ TICKETS',
    channels: [
      {
        id: 'ticket-support',
        name: 'tạo-ticket',
        type: 'text',
        topic: 'Gõ /ticket create để tạo channel trao đổi riêng tư cùng Admin & Mentors.',
      },
    ],
  },
];
