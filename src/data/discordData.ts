import { Channel, DiscordUser, SlashCommand, ChatMessage, ForumPost } from '../types';

export const CURRENT_USER: DiscordUser = {
  id: 'user-g23-t099',
  name: 'G23 - T099 - Trần Duy Khánh',
  avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
  status: 'online',
  customStatus: 'Trực tuyến | AI20K Build Phase',
  roleCategory: 'Cộng đồng',
};

export const CHANNELS: Channel[] = [
  { id: 'thuc-hanh-lab', name: 'thực-hành-lab', category: 'CỘNG ĐỒNG', type: 'text', unreadCount: 5, topic: 'Kênh chia sẻ kinh nghiệm & thực hành lab AI20K' },
  
  // Build
  { id: 'thong-bao', name: '📢-thông-báo', category: '#Build', type: 'announcement', topic: 'Thông báo chính thức từ BTC AI20K Build Phase' },
  { id: 'tai-nguyen', name: '📚-tài-nguyên', category: '#Build', type: 'text', topic: 'Tổng hợp tài liệu, slide giảng dạy, codebase mẫu' },

  // CỘNG ĐỒNG
  { id: 'chung', name: '💬-chung', category: 'CỘNG ĐỒNG', type: 'text', topic: 'Kênh giao lưu, chém gió của thành viên AI20K' },
  { id: 'hoi-dap', name: '🙋-hỏi-đáp', category: 'CỘNG ĐỒNG', type: 'forum', unreadCount: 1, topic: 'Đặt câu hỏi kỹ thuật & thảo luận bài tập' },
  { id: 'onboarding', name: '[OnBoarding] chưa hoàn thành được bước', category: 'CỘNG ĐỒNG', type: 'text', topic: 'Hướng dẫn hoàn thành các bước Onboarding' },
  { id: 'chia-se', name: '🏆-chia-sẻ', category: 'CỘNG ĐỒNG', type: 'forum', unreadCount: 93, topic: 'Chia sẻ sản phẩm, demo project & thành tựu' },
  { id: 'bai-hoc', name: '📖-bài-học', category: 'CỘNG ĐỒNG', type: 'text', topic: 'Tổng hợp kiến thức & bài học rút ra trong Build Phase' },

  // Bot & Tiện ích
  { id: 'activity', name: '🔝-activity', category: 'Bot & Tiện ích', type: 'text', topic: 'Bảng xếp hạng đóng góp & hoạt động trong server' },
  { id: 'go-commands', name: '🤖-gõ-commands', category: 'Bot & Tiện ích', type: 'text', topic: 'Kênh để tương tác / commands với Trợ lý Kute' },

  // Tickets
  { id: 'cac-van-de-khac', name: '❓-các-vấn-đề-khác', category: '---> Tickets <---', type: 'ticket', topic: 'Gửi ticket giải đáp thắc mắc phát sinh' },
  { id: 'build-phase-tickets', name: '🎟️-build-phase-tickets', category: '---> Tickets <---', type: 'ticket', topic: 'Kênh khởi tạo Ticket hỗ trợ kỹ thuật' },
  { id: 'de-xuat-de-tai', name: '💡-đề-xuất-đề-tài-mới', category: '---> Tickets <---', type: 'ticket', topic: 'Gửi đề xuất chủ đề / đề tài AI mới' },
  { id: 'team', name: '👥-team', category: '---> Tickets <---', type: 'text', topic: 'Tìm đồng đội & lập nhóm ghép đội Build Phase' },
];

export const DISCORD_MEMBERS: DiscordUser[] = [
  // Admin & Leadership
  {
    id: 'admin-odin',
    name: 'Admin — ODIN',
    avatar: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=150&auto=format&fit=crop&q=80',
    status: 'online',
    customStatus: '📌 Liên hệ trực tiếp BTC Build Phase',
    roleCategory: 'Admin',
    roleTitle: 'Server Admin',
  },
  {
    id: 'le-duy-dung',
    name: 'Le Duy Dung',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    status: 'online',
    customStatus: 'Program Director AI20K',
    roleCategory: 'Program Director',
    roleTitle: 'Program Director',
  },
  
  // Bot
  {
    id: 'tro-ly-kute',
    name: 'Trợ lý Kute',
    avatar: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=150&auto=format&fit=crop&q=80',
    status: 'online',
    customStatus: 'Chatbot hỗ trợ 24/7 AI20K',
    roleCategory: 'Bot & Tiện ích',
    roleTitle: 'AI Bot 24/7',
    isBot: true,
  },

  // Coaches
  {
    id: 'coach-g01',
    name: 'G01 - Đặng Hải Lộc',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
    status: 'online',
    roleCategory: 'Coach',
    roleTitle: 'Coach AI20K',
  },
  {
    id: 'coach-g04',
    name: 'G04 - Lưu Trọng Hiếu',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&auto=format&fit=crop&q=80',
    status: 'online',
    roleCategory: 'Coach',
    roleTitle: 'Coach AI20K',
  },
  {
    id: 'coach-g05',
    name: 'G05 - Trần Thành Trung',
    avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150&auto=format&fit=crop&q=80',
    status: 'online',
    roleCategory: 'Coach',
    roleTitle: 'Coach AI20K',
  },
  {
    id: 'coach-g11',
    name: 'G11 - Ngô Đình Luân',
    avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&auto=format&fit=crop&q=80',
    status: 'online',
    roleCategory: 'Coach',
    roleTitle: 'Coach AI20K',
  },
  {
    id: 'coach-g13',
    name: 'G13 - Trần Thanh Duy',
    avatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=150&auto=format&fit=crop&q=80',
    status: 'online',
    roleCategory: 'Coach',
    roleTitle: 'Coach AI20K',
  },
  {
    id: 'coach-g14',
    name: 'G14 - Phạm Văn Ngoan',
    avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150&auto=format&fit=crop&q=80',
    status: 'online',
    roleCategory: 'Coach',
    roleTitle: 'Coach AI20K',
  },

  // Active Gaming members (matching screenshot top)
  {
    id: 'member-viet-linh-1',
    name: 'T099 - Nguyễn Việt Linh',
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80',
    status: 'online',
    roleCategory: 'Cộng đồng',
    activity: {
      name: 'Minecraft',
      type: 'Playing',
      details: '1 ngày trước • Người Chơi ...',
      icon: '⛏️',
    },
  },
  {
    id: 'member-viet-linh-2',
    name: 'T099 - Nguyễn Việt Linh',
    avatar: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=150&auto=format&fit=crop&q=80',
    status: 'idle',
    roleCategory: 'Cộng đồng',
    activity: {
      name: 'League of Legends',
      type: 'Playing',
      details: '3 ngày trước',
      icon: '⚔️',
    },
  },
  {
    id: 'member-viet-linh-3',
    name: 'T099 - Nguyễn Việt Linh',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&auto=format&fit=crop&q=80',
    status: 'online',
    roleCategory: 'Cộng đồng',
    activity: {
      name: 'Palworld',
      type: 'Playing',
      details: '27 phút trước • Chuỗi x4 n...',
      icon: '🦖',
    },
  },
];

export const SLASH_COMMANDS: SlashCommand[] = [
  // 📝 Báo cáo & Theo dõi tiến độ
  {
    command: 'daily',
    description: 'Nộp báo cáo daily stand-up hàng ngày',
    usage: '/daily',
    category: '📝 Báo cáo & Tiến độ',
    examplePrompt: 'Hướng dẫn nộp báo cáo daily stand-up và định dạng mẫu.',
  },
  {
    command: 'weekly submit',
    description: 'Nộp báo cáo tuần cho team (2 lần/tuần)',
    usage: '/weekly submit',
    category: '📝 Báo cáo & Tiến độ',
    examplePrompt: 'Nộp báo cáo tuần cho team Build Phase AI20K.',
  },
  {
    command: 'weekly view',
    description: 'Xem chi tiết báo cáo tuần của team',
    usage: '/weekly view',
    category: '📝 Báo cáo & Tiến độ',
    examplePrompt: 'Xem báo cáo tuần hiện tại của team.',
  },
  {
    command: 'weekly update',
    description: 'Chỉnh sửa báo cáo tuần đã nộp',
    usage: '/weekly update',
    category: '📝 Báo cáo & Tiến độ',
    examplePrompt: 'Sửa nội dung báo cáo tuần.',
  },
  {
    command: 'weekly history',
    description: 'Xem lại lịch sử báo cáo tuần',
    usage: '/weekly history',
    category: '📝 Báo cáo & Tiến độ',
    examplePrompt: 'Xem lại toàn bộ lịch sử nộp báo cáo tuần.',
  },
  {
    command: 'rank',
    description: 'Kiểm tra điểm XP, thứ hạng và lịch sử nhận XP của bạn',
    usage: '/rank',
    category: '📝 Báo cáo & Tiến độ',
    examplePrompt: 'Tra cứu điểm XP, thứ hạng cá nhân và lịch sử tích lũy.',
  },
  {
    command: 'leaderboard',
    description: 'Xem bảng xếp hạng điểm XP & thành tích của cộng đồng',
    usage: '/leaderboard',
    category: '📝 Báo cáo & Tiến độ',
    examplePrompt: 'Hiển thị Top 10 bảng xếp hạng XP cộng đồng AI20K.',
  },

  // 🎓 Quản lý Đề tài & Gate
  {
    command: 'exam available',
    description: 'Xem danh sách các mã đề còn trống',
    usage: '/exam available',
    category: '🎓 Đề tài & Gate',
    examplePrompt: 'Danh sách các mã đề tài thi đấu AI20K chưa được chọn.',
  },
  {
    command: 'exam pick',
    description: 'Chọn đề tài cho team của bạn',
    usage: '/exam pick [mã_đề]',
    category: '🎓 Đề tài & Gate',
    examplePrompt: 'Chọn mã đề tài cho team.',
  },
  {
    command: 'exam view',
    description: 'Xem chi tiết đề tài team đã chọn',
    usage: '/exam view',
    category: '🎓 Đề tài & Gate',
    examplePrompt: 'Xem lại chi tiết thông tin đề tài đã chọn.',
  },
  {
    command: 'gate status',
    description: 'Kiểm tra trạng thái các Gate (cột mốc) của team',
    usage: '/gate status',
    category: '🎓 Đề tài & Gate',
    examplePrompt: 'Kiểm tra tiến độ các Gate 1, Gate 2, Gate 3 của team.',
  },
  {
    command: 'gate view',
    description: 'Xem chi tiết yêu cầu & tiêu chí đánh giá các Gate',
    usage: '/gate view',
    category: '🎓 Đề tài & Gate',
    examplePrompt: 'Xem yêu cầu chi tiết và tiêu chí chấm điểm của Gate 1.',
  },
  {
    command: 'gate submit',
    description: 'Nộp bài cho các Gate',
    usage: '/gate submit [gate_id]',
    category: '🎓 Đề tài & Gate',
    examplePrompt: 'Nộp link sản phẩm / repository bài làm cho Gate.',
  },

  // 🤝 Hỗ trợ & Team
  {
    command: 'myteam members',
    description: 'Xem danh sách thành viên trong team của mình',
    usage: '/myteam members',
    category: '🤝 Hỗ trợ & Team',
    examplePrompt: 'Hiển thị danh sách các thành viên, vai trò trong team.',
  },
  {
    command: 'ticket create',
    description: 'Tạo ticket nhờ BTC hỗ trợ các vấn đề kỹ thuật hoặc thắc mắc riêng tư',
    usage: '/ticket create [nội_dung]',
    category: '🤝 Hỗ trợ & Team',
    examplePrompt: 'Tạo ticket cần hỗ trợ kỹ thuật về môi trường dev.',
  },
  {
    command: 'ticket close',
    description: 'Đóng ticket khi vấn đề đã được giải quyết',
    usage: '/ticket close',
    category: '🤝 Hỗ trợ & Team',
    examplePrompt: 'Đóng ticket hiện tại.',
  },

  // ℹ️ Khác & Lịch trình
  {
    command: 'help',
    description: 'Xem danh sách các lệnh hỗ trợ và hướng dẫn từ Trợ lý Kute',
    usage: '/help',
    category: 'ℹ️ Khác',
    examplePrompt: 'Giới thiệu danh sách các lệnh hỗ trợ từ Trợ lý Kute.',
  },
  {
    command: 'lichhoc',
    description: 'Xem lịch học Build Phase, Office Hours & Workshop',
    usage: '/lichhoc',
    category: 'ℹ️ Khác',
    examplePrompt: 'Xem lịch học và Office Hours tuần này.',
  },
];

export const INITIAL_CHAT_MESSAGES: ChatMessage[] = [
  {
    id: 'msg-1',
    sender: {
      id: 'tro-ly-kute',
      name: 'Trợ lý Kute',
      avatar: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=150&auto=format&fit=crop&q=80',
      isBot: true,
      botTag: 'APP',
    },
    content: 'Đội ngũ **@Mod** luôn sẵn sàng hỗ trợ nếu bạn gặp vấn đề khó khăn.\nCác buổi Workshop/Office Hours để giải đáp thắc mắc.',
    timestamp: 'Hôm nay lúc 4:07 CH',
  },
  {
    id: 'msg-2',
    sender: {
      id: 'tro-ly-kute',
      name: 'Trợ lý Kute',
      avatar: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=150&auto=format&fit=crop&q=80',
      isBot: true,
      botTag: 'APP',
    },
    content: 'Hiện tại, chúng mình đang ở giai đoạn **Gate 1 - Chốt đề tài**. Bạn có muốn mình giải thích kỹ hơn về cách nộp bài hay cách setup AI Log không? 😊',
    timestamp: 'Hôm nay lúc 4:07 CH',
  },
  {
    id: 'msg-3',
    sender: {
      id: 'user-g23-t099',
      name: 'G23 - T099 - Trần Duy Khánh',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    },
    content: '**@Trợ lý Kute** danh sách lệnh hỗ trợ',
    timestamp: 'Hôm nay lúc 4:08 CH',
  },
  {
    id: 'msg-4',
    sender: {
      id: 'tro-ly-kute',
      name: 'Trợ lý Kute',
      avatar: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=150&auto=format&fit=crop&q=80',
      isBot: true,
      botTag: 'APP',
    },
    replyToMessage: {
      user: 'G23 - T099 - Trần Duy Khánh',
      content: '@Trợ lý Kute danh sách lệnh hỗ trợ',
    },
    content: 'Chào bạn! Dưới đây là hệ thống các lệnh Slash Command ( \`/\` ) đầy đủ hỗ trợ bạn trong **AI20K Build Phase**: ✨',
    timestamp: 'Hôm nay lúc 4:08 CH',
    embeds: [
      {
        color: '#EAB308', // Gold yellow embed border
        description: `📝 **Báo cáo & Theo dõi tiến độ**
◦ \`/daily\`: Nộp báo cáo daily stand-up hàng ngày.
◦ \`/weekly submit\`: Nộp báo cáo tuần cho team (2 lần/tuần).
◦ \`/weekly view/update/history\`: Xem, sửa hoặc xem lại lịch sử báo cáo tuần.
◦ \`/rank\`: Kiểm tra điểm XP, thứ hạng và lịch sử nhận XP của bạn.
◦ \`/leaderboard\`: Xem bảng xếp hạng của cộng đồng.

🎓 **Quản lý Đề tài & Gate**
◦ \`/exam available\`: Xem danh sách các mã đề còn trống.
◦ \`/exam pick\`: Chọn đề tài cho team của bạn.
◦ \`/exam view\`: Xem chi tiết đề tài team đã chọn.
◦ \`/gate status/view\`: Kiểm tra trạng thái hoặc chi tiết các Gate (cột mốc) của team.
◦ \`/gate submit\`: Nộp bài cho các Gate.

🤝 **Hỗ trợ & Team**
◦ \`/myteam members\`: Xem danh sách thành viên trong team của mình.
◦ \`/ticket create\`: Tạo ticket để nhờ BTC hỗ trợ các vấn đề kỹ thuật hoặc thắc mắc riêng tư.
◦ \`/ticket close\`: Đóng ticket khi vấn đề đã được giải quyết.

💡 *Mẹo nhỏ*: Bạn chỉ cần gõ dấu \`/\` vào khung chat là Discord sẽ tự động hiển thị danh sách và hướng dẫn chi tiết cho từng lệnh đó.

Nếu bạn gặp khó khăn khi sử dụng lệnh nào, cứ nhắn mình hoặc tag **@Mod** để được hỗ trợ nha! ✨`,
        actionButtons: [
          { label: '📝 Báo cáo Daily (/daily)', command: 'daily', variant: 'primary' },
          { label: '🏆 Xem Thứ Hạng (/rank)', command: 'rank', variant: 'success' },
          { label: '🎓 Trạng Thái Gate (/gate status)', command: 'gate status', variant: 'secondary' },
        ],
      },
    ],
  },
];

export const FORUM_TAGS_CHIA_SE = ['Demo', 'Milestone', 'AI Feature', 'UI/UX', 'Deploy', 'Other'];

export const FORUM_POSTS_CHIA_SE: ForumPost[] = [
  {
    id: 'cs-1',
    title: 'Chia sẻ lộ trình Từ ý tưởng đến sản phẩm AI thực tế ( tài liệu tham khảo)',
    author: {
      name: 'T038- Hoang - 01198',
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80',
    },
    description: 'Đây là bộ tài liệu mình xây dựng trong quá trình làm AI Trainer và triển khai các sản phẩm AI cho doanh nghiệp...',
    tags: ['Other'],
    likesCount: 37,
    commentsCount: 15,
    timeAgo: '1 ngày trước',
    isPinned: true,
    thumbnail: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=200&auto=format&fit=crop&q=80',
  },
  {
    id: 'cs-2',
    title: '[Chia sẻ SKILL] Tạo slide nhanh và đẹp với Frontend Slides',
    author: {
      name: 'T184 - Nguyễn Tuấn Đức - 01380',
      avatar: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=150&auto=format&fit=crop&q=80',
    },
    description: 'Trong các buổi học, hoàn thành slide sớm có thể giúp nhóm được demo trước, nhận feedback trực tiếp từ Mentor...',
    tags: ['UI/UX', 'AI Feature'],
    likesCount: 5,
    commentsCount: 4,
    timeAgo: '18 phút trước',
    isNew: true,
    thumbnail: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=200&auto=format&fit=crop&q=80',
  },
  {
    id: 'cs-3',
    title: 'DeepSeek-OCR',
    author: {
      name: 'T064 - Nguyễn Quốc Anh - 01079',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    },
    description: 'DeepSeek-OCR là mô hình OCR mã nguồn mở do DeepSeek phát triển, được xây dựng tối ưu hóa cho nhận diện tiếng Việt...',
    tags: ['UI/UX', 'AI Feature'],
    likesCount: 2,
    commentsCount: 0,
    timeAgo: '1 giờ trước',
    isNew: true,
    thumbnail: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=200&auto=format&fit=crop&q=80',
  },
  {
    id: 'cs-4',
    title: 'CÁCH SETUP AI LOG CODEX (CODEX nha)',
    author: {
      name: 'T029 - Nguyễn Thanh Hoàn - 01201',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
    },
    description: 'Chào cả nhà, nếu bạn đang gặp vấn đề AI log với Codex như mình thì mình có một cài đặt tiện ích rất nhanh gọn...',
    tags: ['Deploy'],
    likesCount: 7,
    commentsCount: 2,
    timeAgo: '3 giờ trước',
  },
  {
    id: 'cs-5',
    title: 'Cách tải slide bài giảng trên Vlearn',
    author: {
      name: 'T033-Đặng Quang Trung - 01510',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&auto=format&fit=crop&q=80',
    },
    description: '1. Mở slide cần tải trong trình đọc VLearn Học liệu môn học -> chọn Day -> bấm vào file .pdf để tải về nhanh.',
    tags: ['Milestone'],
    likesCount: 3,
    commentsCount: 1,
    timeAgo: '5 giờ trước',
    isNew: true,
  },
];

export const FORUM_TAGS_HOI_DAP = ['Tooling', 'Deploy', 'Integration', 'Frontend', 'Backend', 'AI/LLM'];

export const FORUM_POSTS_HOI_DAP: ForumPost[] = [
  {
    id: 'hd-1',
    title: 'QR báo lỗi/ thiếu thẻ',
    author: {
      name: 'Lab Coach - Nguyen Minh Anh',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    },
    description: 'Những bạn nào hiện chưa có thẻ hoặc có thẻ rồi mà bị lỗi mở cổng/ mở các phòng học thì quét mã QR điền thông tin...',
    tags: ['Tooling'],
    likesCount: 4,
    commentsCount: 22,
    timeAgo: '37 phút trước',
    isPinned: true,
    qrCodeUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=150&auto=format&fit=crop&q=80',
  },
  {
    id: 'hd-2',
    title: 'Feedback, bug report vlearn.dev',
    author: {
      name: 'Lab Coach — Sang',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    },
    description: 'Bất kỳ bug nào, lỗi nào cứ nhắn cho team VLearn nhé! Với cú pháp report MSSV + Email + lỗi + hình ảnh...',
    tags: ['Tooling', 'Deploy', 'Integration'],
    upvotes: 12,
    commentsCount: 232,
    newCommentsCount: 25,
    timeAgo: '1 phút trước',
  },
  {
    id: 'hd-3',
    title: 'Trợ cấp của học viên',
    author: {
      name: 'Em Thành Thuỳ Nguyên',
      avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80',
    },
    description: 'Dạ cho em hỏi sau khi xong project và em bảo lưu thì có được nhận trợ cấp không ạ?',
    tags: ['Integration'],
    upvotes: 0,
    commentsCount: 0,
    timeAgo: '44 phút trước',
  },
  {
    id: 'hd-4',
    title: 'QR Feedback Vlearn',
    author: {
      name: 'Lab Coach - Trần Hoàng Hà',
      avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150&auto=format&fit=crop&q=80',
    },
    description: 'Mình gửi Qr FeedBack ở đây nhé. Những bạn nào gặp vấn đề với tk Vlearn hoặc là có feedback...',
    tags: ['Tooling'],
    upvotes: 4,
    commentsCount: 30,
    newCommentsCount: 3,
    timeAgo: '1 giờ trước',
    qrCodeUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=150&auto=format&fit=crop&q=80',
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
  {
    id: 'chung-3',
    sender: {
      id: 'u-1649',
      name: 'T230 - Lê Công Dũng - 01649',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    },
    content: 'https://forms.cloud.microsoft/Pages/ResponsePage.aspx?id=n7jxBugHT0a0COwbRXA_Mefw4TDDz4NDq5Ln-',
    timestamp: 'Hôm nay lúc 4:04 CH',
  },
];

