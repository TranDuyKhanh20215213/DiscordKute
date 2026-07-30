import { SlashCommand } from '../types';

export const SLASH_COMMANDS: SlashCommand[] = [
  // 📝 Báo cáo & Tiến độ
  {
    command: 'daily',
    description: 'Nộp báo cáo Daily Stand-up hàng ngày (Nhận +10 XP)',
    usage: '/daily',
    category: '📝 Báo cáo & Tiến độ',
    examplePrompt: 'Tôi muốn nộp báo cáo daily hôm nay: đã hoàn thành thiết kế prompt, đang làm RAG API.',
  },
  {
    command: 'weekly submit',
    description: 'Nộp báo cáo tuần cho cả team (Yêu cầu 2 lần/tuần)',
    usage: '/weekly submit',
    category: '📝 Báo cáo & Tiến độ',
    examplePrompt: 'Nộp báo cáo tuần 2 cho nhóm P-048.',
  },
  {
    command: 'weekly view',
    description: 'Xem lại các báo cáo tuần đã gửi của nhóm',
    usage: '/weekly view',
    category: '📝 Báo cáo & Tiến độ',
  },
  {
    command: 'rank',
    description: 'Kiểm tra điểm XP, thứ hạng cá nhân và lịch sử nhận thưởng',
    usage: '/rank',
    category: '📝 Báo cáo & Tiến độ',
  },
  {
    command: 'leaderboard',
    description: 'Xem bảng xếp hạng Top học viên & đội xuất sắc nhất',
    usage: '/leaderboard',
    category: '📝 Báo cáo & Tiến độ',
  },

  // 🎓 Quản lý Đề tài & Gate
  {
    command: 'exam available',
    description: 'Xem danh sách các mã đề tài còn trống để chọn',
    usage: '/exam available',
    category: '🎓 Quản lý Đề tài & Gate',
  },
  {
    command: 'exam pick',
    description: 'Đăng ký chọn đề tài cho team của bạn',
    usage: '/exam pick [mã_đề]',
    category: '🎓 Quản lý Đề tài & Gate',
  },
  {
    command: 'gate status',
    description: 'Kiểm tra trạng thái phê duyệt các cột mốc Gate 1, 2, 3 của team',
    usage: '/gate status',
    category: '🎓 Quản lý Đề tài & Gate',
  },
  {
    command: 'gate submit',
    description: 'Nộp sản phẩm / slide / MVP link cho mốc Gate',
    usage: '/gate submit [mốc_gate] [link_demo]',
    category: '🎓 Quản lý Đề tài & Gate',
  },

  // 🤝 Hỗ trợ & Team
  {
    command: 'myteam members',
    description: 'Xem danh sách thành viên và phân công trong nhóm của mình',
    usage: '/myteam members',
    category: '🤝 Hỗ trợ & Team',
  },
  {
    command: 'ticket create',
    description: 'Tạo channel ticket làm việc riêng với BTC / Mentor',
    usage: '/ticket create [vấn_đề]',
    category: '🤝 Hỗ trợ & Team',
  },

  // ℹ️ Bản tin & Q&A RAG Knowledge
  {
    command: 'top-question',
    description: 'Tổng hợp Top 5 câu hỏi thường gặp nhất & câu trả lời từ Lab Coach',
    usage: '/top-question',
    category: 'ℹ️ Bản tin & Q&A',
    examplePrompt: 'Hiển thị Top 5 câu hỏi thường gặp nhất và câu trả lời từ Lab Coach.',
  },
  {
    command: 'daily-bulletin',
    description: 'Bản tin hàng ngày: Xâu chuỗi lịch trình hôm nay & chủ đề thảo luận hot',
    usage: '/daily-bulletin',
    category: 'ℹ️ Bản tin & Q&A',
    examplePrompt: 'Tổng hợp bản tin hàng ngày xâu chuỗi lịch học và chủ đề thảo luận.',
  },
  {
    command: 'help',
    description: 'Xem danh sách các lệnh hỗ trợ và hướng dẫn từ Trợ lý Kute',
    usage: '/help',
    category: 'ℹ️ Bản tin & Q&A',
  },
  {
    command: 'lichhoc',
    description: 'Xem lịch Workshop, Office Hours và Mentor Duty trong tuần',
    usage: '/lichhoc',
    category: 'ℹ️ Bản tin & Q&A',
  },
];
