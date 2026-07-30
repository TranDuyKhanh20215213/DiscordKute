import React, { useState } from 'react';
import { Plus, Search, Tag } from 'lucide-react';
import { ForumPost } from '../types';
import { ForumPostCard } from './forum/ForumPostCard';
import { ForumPostDetailModal } from './forum/ForumPostDetailModal';
import { CreatePostModal } from './forum/CreatePostModal';

interface DiscordForumViewProps {
  channelName: string;
  posts: ForumPost[];
  tags: string[];
  isQnaChannel?: boolean;
}

export const DiscordForumView: React.FC<DiscordForumViewProps> = ({
  channelName,
  posts: initialPosts,
  tags,
  isQnaChannel = false,
}) => {
  const [posts, setPosts] = useState<ForumPost[]>(initialPosts);
  const [selectedTag, setSelectedTag] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [activePost, setActivePost] = useState<ForumPost | null>(null);
  const [showCreateModal, setShowCreateModal] = useState(false);

  const filteredPosts = posts.filter((post) => {
    const matchesTag = !selectedTag || post.tags.includes(selectedTag);
    const matchesSearch =
      !searchQuery ||
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesTag && matchesSearch;
  });

  return (
    <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-[#313338] scrollbar-thin scrollbar-thumb-[#1a1b1e]">
      {/* Header Banner */}
      <div className="p-4 bg-[#2b2d31] rounded-2xl border border-[#3f4147] flex flex-wrap items-center justify-between gap-3 shadow-sm">
        <div>
          <h2 className="text-white text-lg font-bold flex items-center gap-2">
            <span>📌</span> #{channelName}
          </h2>
          <p className="text-[#949ba4] text-xs mt-1">
            {isQnaChannel
              ? 'Hỏi đáp bài học VLearn, quy định điểm danh, trợ cấp & lỗi kỹ thuật cùng Lab Coach.'
              : 'Chia sẻ kinh nghiệm Vibe Coding, Slide bài giảng và sản phẩm AI20K.'}
          </p>
        </div>

        <button
          onClick={() => setShowCreateModal(true)}
          className="px-4 py-2 bg-[#5865f2] hover:bg-[#4752c4] text-white text-xs font-bold rounded-xl flex items-center gap-2 shadow-md transition-all cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Tạo Bài Đăng Mới</span>
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-wrap items-center gap-2">
        <div className="relative flex-1 min-w-[200px]">
          <Search className="w-4 h-4 absolute left-3 top-2.5 text-[#949ba4]" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Tìm kiếm bài viết..."
            className="w-full bg-[#1e1f22] text-white text-xs pl-9 pr-3 py-2 rounded-xl border border-[#3f4147] focus:outline-none focus:border-[#5865f2]"
          />
        </div>

        <button
          onClick={() => setSelectedTag(null)}
          className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
            selectedTag === null
              ? 'bg-[#5865f2] text-white border-[#5865f2]'
              : 'bg-[#2b2d31] text-[#b5bac1] border-[#3f4147] hover:bg-[#35373c]'
          }`}
        >
          Tất cả
        </button>

        {tags.map((tag) => (
          <button
            key={tag}
            onClick={() => setSelectedTag(tag === selectedTag ? null : tag)}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all flex items-center gap-1 cursor-pointer ${
              selectedTag === tag
                ? 'bg-[#5865f2] text-white border-[#5865f2]'
                : 'bg-[#2b2d31] text-[#b5bac1] border-[#3f4147] hover:bg-[#35373c]'
            }`}
          >
            <Tag className="w-3 h-3" />
            <span>{tag}</span>
          </button>
        ))}
      </div>

      {/* Posts Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {filteredPosts.map((post) => (
          <ForumPostCard
            key={post.id}
            post={post}
            isQnaChannel={isQnaChannel}
            onSelectPost={(p) => setActivePost(p)}
          />
        ))}
      </div>

      {activePost && (
        <ForumPostDetailModal
          post={activePost}
          onClose={() => setActivePost(null)}
        />
      )}

      {showCreateModal && (
        <CreatePostModal
          tags={tags}
          onClose={() => setShowCreateModal(false)}
          onSubmitPost={(newPost) => {
            setPosts((prev) => [newPost, ...prev]);
            setShowCreateModal(false);
          }}
        />
      )}
    </div>
  );
};
