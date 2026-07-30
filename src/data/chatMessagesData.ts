import { ChatMessage } from '../types';

export const INITIAL_CHAT_MESSAGES: ChatMessage[] = [
  {
    id: 'm1',
    sender: {
      id: 'u-odin',
      name: 'Admin — ODIN',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    },
    content: 'Chào mừng cả nhà đến với kênh **#🤖-gõ-commands**! Đây là nơi tương tác chính thức với Trợ lý Kute (24/7 AI Bot).',
    timestamp: 'Hôm nay lúc 8:00 SA',
    pinned: true,
  },
  {
    id: 'm2',
    sender: {
      id: 'u-kute',
      name: 'Trợ lý Kute APP',
      avatar: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=150&auto=format&fit=crop&q=80',
      isBot: true,
    },
    content: 'Hi cả nhà! Mình là **Trợ lý Kute** 🤖. Bạn có thể gõ `/` để khám phá các lệnh: \n• `/top-question`: Top 5 câu hỏi thường gặp nhất & trả lời từ Coach.\n• `/daily-bulletin`: Bản tin hàng ngày & xâu chuỗi sự kiện hot.\n• `/daily`: Báo cáo daily stand-up nhận +10 XP.\n• `/rank`: Kiểm tra điểm XP cá nhân.\n• `/gate status`: Xem tiến độ Gate 1, 2, 3!',
    timestamp: 'Hôm nay lúc 8:01 SA',
    embeds: [
      {
        title: '🤖 Tương tác nhanh cùng Trợ lý Kute (ReAct RAG Engine)',
        description: 'Bấm nút nhanh bên dưới hoặc gõ lệnh `/` bất kì lúc nào nhé!',
        color: '#EAB308',
        buttons: [
          { label: '📌 Top Câu Hỏi (/top-question)', command: 'top-question', variant: 'primary' },
          { label: '📰 Bản Tin Hôm Nay (/daily-bulletin)', command: 'daily-bulletin', variant: 'primary' },
          { label: '🏆 Xem Thứ Hạng (/rank)', command: 'rank', variant: 'success' },
          { label: '🎓 Trạng Thái Gate (/gate status)', command: 'gate status', variant: 'secondary' },
        ],
      },
    ],
  },
];

export const CHUNG_CHAT_MESSAGES: ChatMessage[] = [
  {
    id: 'chung-1',
    sender: {
      id: 'u-1050',
      name: 'T064 - Đặng Văn Nhân - 01050',
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80',
    },
    content: 'Xin chào mn, nhóm mình cần điền khảo sát về việc khó khăn trong khi hỏi đáp quy định trên Discord. Mn dành thời gian 1 phút hồi ạ, mình xin cảm ơn mn, và nhóm nào cần khảo sát cứ dm riêng mình nha:\nhttps://forms.gle/hTSoxztBBat6zrmt9',
    timestamp: 'Hôm nay lúc 3:52 CH',
    linkPreview: {
      siteName: 'Google Docs',
      title: 'Form khảo sát Hackathon - Đề tài Discord',
      url: 'https://forms.gle/hTSoxztBBat6zrmt9',
      image: 'https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=200&auto=format&fit=crop&q=80',
    },
    reactions: [
      { emoji: '✅', count: 1, userReacted: true },
      { emoji: '🙂', count: 1 },
    ],
  },
  {
    id: 'chung-2',
    sender: {
      id: 'u-1314',
      name: 'T215 - Nguyễn Quang Huy - 01314',
      avatar: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=150&auto=format&fit=crop&q=80',
    },
    content: 'Xin chào mn, nhóm mình cần điền khảo sát về việc xem thông báo trên Discord, nhóm hoặc bạn nào muốn chéo cứ điền form của bọn mình có phần điền url khảo sát của các bạn để chéo nha. Mình cảm ơn nhiều ạ.\nhttps://docs.google.com/forms/d/e/1FAIpQLSdpXtTMCie3NSl8pxS5eBHT6ckd40o54tNOhkjQQ5Aqc0TJ0w/viewform?usp=publish-editor',
    timestamp: 'Hôm nay lúc 4:01 CH',
    linkPreview: {
      siteName: 'Google Docs',
      title: 'Khảo sát trải nghiệm sử dụng Discord',
      description: 'Chia sẻ ý kiến của bạn về cách bạn quản lý thông báo trên Discord.',
      url: 'https://docs.google.com/forms/d/e/1FAIpQLSdpXtTMCie3NSl8pxS5eBHT6ckd40o54tNOhkjQQ5Aqc0TJ0w/viewform',
      image: 'https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=200&auto=format&fit=crop&q=80',
    },
  },
];
