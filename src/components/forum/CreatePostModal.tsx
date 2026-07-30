import React, { useState } from 'react';
import { X } from 'lucide-react';
import { ForumPost } from '../../types';

interface CreatePostModalProps {
  tags: string[];
  onClose: () => void;
  onSubmitPost: (post: ForumPost) => void;
}

export const CreatePostModal: React.FC<CreatePostModalProps> = ({
  tags,
  onClose,
  onSubmitPost,
}) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [selectedTag, setSelectedTag] = useState(tags[0] || 'Other');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !description.trim()) return;

    const newPost: ForumPost = {
      id: `post-${Date.now()}`,
      title: title.trim(),
      description: description.trim(),
      author: {
        name: 'T064 - Đặng Văn Nhân - 01050',
        avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80',
      },
      tags: [selectedTag],
      likesCount: 1,
      commentsCount: 0,
      timeAgo: 'Vừa xong',
      isNew: true,
    };

    onSubmitPost(newPost);
  };

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-[#313338] border border-[#3f4147] w-full max-w-lg rounded-2xl overflow-hidden shadow-2xl">
        <div className="bg-[#2b2d31] p-4 border-b border-[#3f4147] flex items-center justify-between">
          <h3 className="font-bold text-white text-base">Tạo Bài Đăng Mới</h3>
          <button
            onClick={onClose}
            className="p-1 hover:bg-[#35373c] rounded-full text-[#b5bac1] hover:text-white cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-5 space-y-4">
          <div>
            <label className="text-xs font-bold uppercase text-[#949ba4] block mb-1">
              Tiêu đề bài viết
            </label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="VD: [Chia sẻ] Cách tối ưu Prompt RAG Agent..."
              className="w-full bg-[#1e1f22] text-white text-xs p-3 rounded-lg border border-[#3f4147] focus:outline-none focus:border-[#5865f2]"
            />
          </div>

          <div>
            <label className="text-xs font-bold uppercase text-[#949ba4] block mb-1">
              Thẻ Tag
            </label>
            <select
              value={selectedTag}
              onChange={(e) => setSelectedTag(e.target.value)}
              className="w-full bg-[#1e1f22] text-white text-xs p-3 rounded-lg border border-[#3f4147] focus:outline-none focus:border-[#5865f2]"
            >
              {tags.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="text-xs font-bold uppercase text-[#949ba4] block mb-1">
              Nội dung chi tiết
            </label>
            <textarea
              required
              rows={4}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Nhập nội dung chia sẻ hoặc câu hỏi của bạn..."
              className="w-full bg-[#1e1f22] text-white text-xs p-3 rounded-lg border border-[#3f4147] focus:outline-none focus:border-[#5865f2]"
            />
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 bg-[#2b2d31] hover:bg-[#35373c] text-white text-xs font-semibold rounded-lg cursor-pointer"
            >
              Hủy
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-[#5865f2] hover:bg-[#4752c4] text-white text-xs font-semibold rounded-lg cursor-pointer"
            >
              Đăng bài
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
