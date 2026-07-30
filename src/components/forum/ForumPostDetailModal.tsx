import React, { useState } from 'react';
import { X, ThumbsUp, Send } from 'lucide-react';
import { ForumPost } from '../../types';

interface ForumPostDetailModalProps {
  post: ForumPost;
  onClose: () => void;
}

export const ForumPostDetailModal: React.FC<ForumPostDetailModalProps> = ({
  post,
  onClose,
}) => {
  const [likes, setLikes] = useState(post.likesCount || post.upvotes || 0);
  const [commentText, setCommentText] = useState('');
  const [comments, setComments] = useState<string[]>([
    'Cảm ơn thông tin hữu ích từ tác giả ạ!',
    'Bài viết chuẩn chỉnh, team mình đang áp dụng cực kì mượt.',
  ]);

  const handleAddComment = () => {
    if (!commentText.trim()) return;
    setComments((prev) => [...prev, commentText.trim()]);
    setCommentText('');
  };

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-[#313338] border border-[#3f4147] w-full max-w-2xl rounded-2xl overflow-hidden shadow-2xl flex flex-col max-h-[85vh]">
        <div className="bg-[#2b2d31] p-4 border-b border-[#3f4147] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img
              src={post.author.avatar}
              alt={post.author.name}
              className="w-10 h-10 rounded-full object-cover"
            />
            <div>
              <h3 className="font-bold text-white text-base leading-snug">
                {post.title}
              </h3>
              <p className="text-xs text-[#949ba4]">
                Đăng bởi {post.author.name} • {post.timeAgo}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1 hover:bg-[#35373c] rounded-full text-[#b5bac1] hover:text-white cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 overflow-y-auto space-y-4 flex-1">
          <p className="text-sm text-[#dbdee1] leading-relaxed whitespace-pre-wrap">
            {post.description}
          </p>

          {post.thumbnail && (
            <img
              src={post.thumbnail}
              alt="Detail"
              className="w-full max-h-64 object-cover rounded-xl border border-[#3f4147]"
            />
          )}

          <div className="flex items-center gap-2 pt-2">
            <button
              onClick={() => setLikes((prev) => prev + 1)}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-[#2b2d31] hover:bg-[#35373c] text-amber-400 border border-[#3f4147] rounded-lg text-xs font-semibold cursor-pointer"
            >
              <ThumbsUp className="w-4 h-4" />
              <span>Hữu ích ({likes})</span>
            </button>
          </div>

          <div className="pt-4 border-t border-[#3f4147] space-y-3">
            <h4 className="font-bold text-white text-xs uppercase tracking-wider text-[#949ba4]">
              Bình luận ({comments.length})
            </h4>
            {comments.map((c, i) => (
              <div
                key={i}
                className="bg-[#2b2d31] p-3 rounded-xl border border-[#3f4147] text-xs text-[#dbdee1]"
              >
                <span className="font-bold text-emerald-400 block mb-0.5">
                  Học viên AI20K
                </span>
                {c}
              </div>
            ))}
          </div>
        </div>

        <div className="p-3 bg-[#2b2d31] border-t border-[#3f4147] flex items-center gap-2">
          <input
            type="text"
            value={commentText}
            onChange={(e) => setCommentText(e.target.value)}
            placeholder="Viết bình luận..."
            className="flex-1 bg-[#1e1f22] text-white text-xs px-3 py-2 rounded-lg border border-[#3f4147] focus:outline-none focus:border-[#5865f2]"
          />
          <button
            onClick={handleAddComment}
            className="p-2 bg-[#5865f2] hover:bg-[#4752c4] text-white rounded-lg cursor-pointer"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
