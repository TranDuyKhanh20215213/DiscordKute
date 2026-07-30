import React from 'react';
import { ThumbsUp, MessageSquare, Pin } from 'lucide-react';
import { ForumPost } from '../../types';

interface ForumPostCardProps {
  post: ForumPost;
  isQnaChannel?: boolean;
  onSelectPost: (post: ForumPost) => void;
}

export const ForumPostCard: React.FC<ForumPostCardProps> = ({
  post,
  isQnaChannel,
  onSelectPost,
}) => {
  return (
    <div
      onClick={() => onSelectPost(post)}
      className="bg-[#2b2d31] hover:bg-[#313338] border border-[#3f4147] rounded-xl p-4 transition-all cursor-pointer flex flex-col justify-between group shadow-sm hover:shadow-md hover:border-[#5865f2]/50"
    >
      <div>
        <div className="flex items-start justify-between gap-2 mb-2">
          <h3 className="font-bold text-white text-base group-hover:text-[#5865f2] transition-colors line-clamp-2">
            {post.title}
          </h3>
          {post.isPinned && (
            <span className="flex-shrink-0 bg-amber-500/20 text-amber-300 p-1 rounded">
              <Pin className="w-3.5 h-3.5" />
            </span>
          )}
        </div>

        <p className="text-[#dbdee1] text-xs line-clamp-3 leading-relaxed mb-3">
          {post.description}
        </p>

        {post.thumbnail && (
          <img
            src={post.thumbnail}
            alt="Thumbnail"
            className="w-full h-28 object-cover rounded-lg mb-3 border border-[#3f4147]"
          />
        )}

        {post.qrCodeUrl && (
          <div className="flex items-center gap-2 p-2 bg-[#1e1f22] rounded-lg border border-[#3f4147] mb-3">
            <img src={post.qrCodeUrl} alt="QR" className="w-8 h-8 rounded" />
            <span className="text-[11px] text-amber-300 font-semibold">
              Quét mã QR để hoàn thành thông tin
            </span>
          </div>
        )}

        <div className="flex flex-wrap gap-1 mb-3">
          {post.tags.map((tag, tIdx) => (
            <span
              key={tIdx}
              className="text-[10px] font-semibold bg-[#1e1f22] text-[#b5bac1] px-2 py-0.5 rounded border border-[#3f4147]"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      <div className="pt-3 border-t border-[#3f4147]/60 flex items-center justify-between text-xs text-[#949ba4]">
        <div className="flex items-center gap-2 min-w-0">
          <img
            src={post.author.avatar}
            alt={post.author.name}
            className="w-5 h-5 rounded-full object-cover shrink-0"
          />
          <span className="truncate font-medium text-[#dbdee1]">
            {post.author.name}
          </span>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <span className="flex items-center gap-1 hover:text-white">
            <ThumbsUp className="w-3.5 h-3.5 text-amber-400" />
            <span>{post.likesCount || post.upvotes || 0}</span>
          </span>
          <span className="flex items-center gap-1 hover:text-white">
            <MessageSquare className="w-3.5 h-3.5 text-sky-400" />
            <span>{post.commentsCount}</span>
          </span>
        </div>
      </div>
    </div>
  );
};
