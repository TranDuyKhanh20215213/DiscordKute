import { ForumPost } from '../types';

export const FORUM_TAGS_CHIA_SE = ['Demo', 'Milestone', 'AI Feature', 'UI/UX', 'Deploy', 'Other'];

export const FORUM_POSTS_CHIA_SE: ForumPost[] = [
  {
    id: 'cs-1',
    title: 'Chia sẻ lộ trình Từ ý tưởng đến sản phẩm AI thực tế (tài liệu tham khảo)',
    author: {
      name: 'T038 - Hoang - 01198',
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
    title: 'Trợ cấp của học viên & Quy định bảo lưu',
    author: {
      name: 'Em Thành Thuỳ Nguyên',
      avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80',
    },
    description: 'Dạ cho em hỏi sau khi xong project và em bảo lưu thì có được nhận trợ cấp không ạ?',
    tags: ['Integration'],
    upvotes: 0,
    commentsCount: 2,
    timeAgo: '44 phút trước',
  },
  {
    id: 'hd-4',
    title: 'Sự cố chọn nhầm Cohort Codelabs VLearn',
    author: {
      name: 'Lab Coach - HoangHTB',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
    },
    description: 'Thông báo team Codelabs VLearn đã cập nhật tính năng đổi Cohort trực tiếp trong Profile...',
    tags: ['Tooling'],
    upvotes: 15,
    commentsCount: 18,
    timeAgo: '2 giờ trước',
  },
];
