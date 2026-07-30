import React, { useState } from 'react';
import { ForumPost } from '../types';
import {
  Search,
  Plus,
  Pin,
  Heart,
  MessageSquare,
  ChevronDown,
  ArrowUpDown,
  ThumbsUp,
  CheckCircle2,
  Sparkles,
  ExternalLink,
  Tag as TagIcon,
  X,
} from 'lucide-react';

interface DiscordForumViewProps {
  channelName: string;
  posts: ForumPost[];
  tags: string[];
  isQnaChannel?: boolean; // true for hỏi-đáp
}

export const DiscordForumView: React.FC<DiscordForumViewProps> = ({
  channelName,
  posts,
  tags,
  isQnaChannel = false,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedTag, setSelectedTag] = useState<string | null>(null);
  const [selectedSort, setSelectedSort] = useState('mới-nhất');
  const [showNewPostModal, setShowNewPostModal] = useState(false);

  // New post form state
  const [newPostTitle, setNewPostTitle] = useState('');
  const [newPostDesc, setNewPostDesc] = useState('');
  const [newPostTags, setNewPostTags] = useState<string[]>([]);

  // Post interaction state (upvotes/likes)
  const [postList, setPostList] = useState<ForumPost[]>(posts);

  // Update postList when props change
  React.useEffect(() => {
    setPostList(posts);
  }, [posts]);

  const handleLike = (id: string) => {
    setPostList((prev) =>
      prev.map((p) => {
        if (p.id === id) {
          if (p.likesCount !== undefined) {
            return { ...p, likesCount: p.likesCount + 1 };
          }
          if (p.upvotes !== undefined) {
            return { ...p, upvotes: p.upvotes + 1 };
          }
        }
        return p;
      })
    );
  };

  const filteredPosts = postList.filter((p) => {
    const matchesSearch =
      p.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.author.name.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesTag = selectedTag ? p.tags.includes(selectedTag) : true;

    return matchesSearch && matchesTag;
  });

  const handleCreatePost = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPostTitle.trim()) return;

    const newPost: ForumPost = {
      id: `post-${Date.now()}`,
      title: newPostTitle,
      author: {
        name: 'G23 - T099 - Trần Duy Khánh',
        avatar:
          'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
      },
      description: newPostDesc,
      tags: newPostTags.length > 0 ? newPostTags : ['Demo'],
      likesCount: isQnaChannel ? undefined : 1,
      upvotes: isQnaChannel ? 1 : undefined,
      commentsCount: 0,
      timeAgo: 'Vừa xong',
      isNew: true,
    };

    setPostList([newPost, ...postList]);
    setNewPostTitle('');
    setNewPostDesc('');
    setNewPostTags([]);
    setShowNewPostModal(false);
  };

  return (
    <div className="flex-1 flex flex-col h-full bg-[#313338] overflow-hidden text-gray-200">
      {/* Search and Action Bar */}
      <div className="p-4 bg-[#313338] border-b border-[#232428] space-y-3 shrink-0">
        <div className="flex items-center gap-3">
          <div className="flex-1 relative">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#949ba4]" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Tìm kiếm hoặc tạo bài đăng..."
              className="w-full bg-[#1e1f22] text-sm text-[#dbdee1] pl-9 pr-4 py-2 rounded-lg border border-transparent focus:border-[#5865f2] focus:outline-none placeholder-[#80848e]"
            />
          </div>

          <button
            onClick={() => setShowNewPostModal(true)}
            className="flex items-center gap-2 bg-[#5865f2] hover:bg-[#4752c4] text-white px-4 py-2 rounded-lg font-medium text-sm transition-all shadow-md shrink-0 cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Bài đăng mới</span>
          </button>
        </div>

        {/* Filter Tags & Sorting */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none text-xs">
          <button className="flex items-center gap-1 bg-[#2b2d31] hover:bg-[#35373c] text-[#dbdee1] px-2.5 py-1.5 rounded-md border border-[#3f4147] shrink-0 font-medium">
            <ArrowUpDown className="w-3.5 h-3.5 text-[#949ba4]" />
            <span>Sắp xếp & Hiển thị</span>
            <ChevronDown className="w-3.5 h-3.5 text-[#949ba4]" />
          </button>

          <div className="h-4 w-[1px] bg-[#3f4147] mx-1 shrink-0" />

          <button
            onClick={() => setSelectedTag(null)}
            className={`px-3 py-1.5 rounded-full font-medium transition-all shrink-0 cursor-pointer ${
              selectedTag === null
                ? 'bg-[#5865f2] text-white'
                : 'bg-[#2b2d31] hover:bg-[#35373c] text-[#949ba4] hover:text-white border border-[#3f4147]'
            }`}
          >
            Tất cả
          </button>

          {tags.map((tag) => (
            <button
              key={tag}
              onClick={() =>
                setSelectedTag(selectedTag === tag ? null : tag)
              }
              className={`px-3 py-1.5 rounded-full font-medium transition-all shrink-0 flex items-center gap-1 cursor-pointer ${
                selectedTag === tag
                  ? 'bg-[#5865f2] text-white'
                  : 'bg-[#2b2d31] hover:bg-[#35373c] text-[#949ba4] hover:text-white border border-[#3f4147]'
              }`}
            >
              <span>{tag}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Posts List */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3.5 scrollbar-thin scrollbar-thumb-[#1a1b1e]">
        {filteredPosts.length > 0 ? (
          filteredPosts.map((post) => (
            <div
              key={post.id}
              className={`group bg-[#2b2d31] hover:bg-[#313338] border ${
                post.isPinned ? 'border-indigo-500/50 bg-[#2b2d31]' : 'border-[#3f4147]'
              } rounded-xl p-4 transition-all hover:shadow-lg flex items-start gap-4 cursor-pointer relative overflow-hidden`}
            >
              {/* Left Main Content */}
              <div className="flex-1 min-w-0 space-y-2">
                {/* Title & Badges */}
                <div className="flex items-center gap-2 flex-wrap">
                  {post.isPinned && (
                    <div className="w-6 h-6 bg-[#5865f2] text-white rounded-full flex items-center justify-center shrink-0 shadow-sm">
                      <Pin className="w-3.5 h-3.5 rotate-45" />
                    </div>
                  )}

                  <h3 className="font-bold text-base text-white hover:text-[#5865f2] transition-colors leading-snug">
                    {post.title}
                  </h3>

                  {post.isNew && (
                    <span className="bg-[#5865f2] text-white text-[10px] font-extrabold px-1.5 py-0.5 rounded shadow-xs uppercase">
                      Mới
                    </span>
                  )}
                </div>

                {/* Author & Meta */}
                <div className="flex items-center gap-2 text-xs">
                  <span className="font-semibold text-emerald-400 truncate">
                    {post.author.name}
                  </span>
                  <span className="text-[#949ba4]">•</span>
                  <span className="text-[#dbdee1] line-clamp-1 flex-1">
                    {post.description}
                  </span>
                </div>

                {/* Tags */}
                {post.tags && post.tags.length > 0 && (
                  <div className="flex items-center gap-1.5 pt-1">
                    {post.tags.map((t) => (
                      <span
                        key={t}
                        className="bg-[#1e1f22] text-[#949ba4] hover:text-white px-2 py-0.5 rounded text-[11px] font-medium border border-[#3f4147]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                )}

                {/* Footer Reactions & Stats */}
                <div className="flex items-center gap-4 pt-2 text-xs text-[#949ba4]">
                  {/* Upvote or Like button */}
                  {!isQnaChannel ? (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleLike(post.id);
                      }}
                      className="flex items-center gap-1.5 bg-[#1e1f22] hover:bg-[#35373c] text-rose-400 px-2.5 py-1 rounded-md border border-[#3f4147] transition-all cursor-pointer"
                    >
                      <Heart className="w-3.5 h-3.5 fill-rose-400" />
                      <span className="font-bold">{post.likesCount || 0}</span>
                    </button>
                  ) : (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleLike(post.id);
                      }}
                      className="flex items-center gap-1.5 bg-[#1e1f22] hover:bg-[#35373c] text-indigo-400 px-2.5 py-1 rounded-md border border-[#3f4147] transition-all cursor-pointer"
                    >
                      <ThumbsUp className="w-3.5 h-3.5" />
                      <span className="font-bold">{post.upvotes || 0}</span>
                    </button>
                  )}

                  {/* Comments count */}
                  <div className="flex items-center gap-1.5 text-[#dbdee1]">
                    <MessageSquare className="w-3.5 h-3.5 text-[#949ba4]" />
                    <span className="font-medium">{post.commentsCount}</span>
                    {post.newCommentsCount && (
                      <span className="text-indigo-400 text-[11px] font-semibold">
                        ({post.newCommentsCount} tin mới)
                      </span>
                    )}
                  </div>

                  <span className="text-[11px] text-[#949ba4] ml-auto">
                    {post.timeAgo}
                  </span>
                </div>
              </div>

              {/* Right Thumbnail or Image Preview */}
              {(post.thumbnail || post.qrCodeUrl) && (
                <div className="w-24 h-24 rounded-lg overflow-hidden border border-[#3f4147] bg-[#1e1f22] shrink-0 relative group-hover:scale-105 transition-transform">
                  <img
                    src={post.thumbnail || post.qrCodeUrl}
                    alt={post.title}
                    className="w-full h-full object-cover"
                  />
                  {post.qrCodeUrl && (
                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center text-[10px] text-white font-bold">
                      QR CODE
                    </div>
                  )}
                </div>
              )}
            </div>
          ))
        ) : (
          <div className="text-center py-12 space-y-2">
            <TagIcon className="w-10 h-10 text-[#949ba4] mx-auto" />
            <p className="text-[#dbdee1] font-medium">Chưa có bài đăng nào phù hợp</p>
            <p className="text-xs text-[#949ba4]">
              Thử tìm kiếm với từ khóa khác hoặc bấm nút "Bài đăng mới".
            </p>
          </div>
        )}
      </div>

      {/* New Post Modal */}
      {showNewPostModal && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-xs flex items-center justify-center z-50 p-4 animate-in fade-in">
          <div className="w-full max-w-lg bg-[#2b2d31] border border-[#3f4147] rounded-xl shadow-2xl overflow-hidden flex flex-col">
            <div className="p-4 bg-[#1e1f22] border-b border-[#3f4147] flex items-center justify-between">
              <h3 className="font-bold text-white text-base">Tạo bài đăng mới trong #{channelName}</h3>
              <button
                onClick={() => setShowNewPostModal(false)}
                className="p-1 text-[#949ba4] hover:text-white hover:bg-[#35373c] rounded"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreatePost} className="p-4 space-y-4">
              <div>
                <label className="block text-xs font-bold text-[#b5bac1] uppercase mb-1">
                  Tiêu đề bài đăng *
                </label>
                <input
                  type="text"
                  required
                  value={newPostTitle}
                  onChange={(e) => setNewPostTitle(e.target.value)}
                  placeholder="Nhập tiêu đề rõ ràng..."
                  className="w-full bg-[#1e1f22] text-sm text-[#dbdee1] p-2.5 rounded-lg border border-[#3f4147] focus:border-[#5865f2] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#b5bac1] uppercase mb-1">
                  Nội dung chi tiết
                </label>
                <textarea
                  rows={4}
                  value={newPostDesc}
                  onChange={(e) => setNewPostDesc(e.target.value)}
                  placeholder="Mô tả ý tưởng, câu hỏi hoặc chia sẻ tài liệu..."
                  className="w-full bg-[#1e1f22] text-sm text-[#dbdee1] p-2.5 rounded-lg border border-[#3f4147] focus:border-[#5865f2] focus:outline-none resize-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#b5bac1] uppercase mb-1">
                  Gắn thẻ (Tags)
                </label>
                <div className="flex flex-wrap gap-2 pt-1">
                  {tags.map((t) => {
                    const selected = newPostTags.includes(t);
                    return (
                      <button
                        type="button"
                        key={t}
                        onClick={() => {
                          if (selected) {
                            setNewPostTags(newPostTags.filter((x) => x !== t));
                          } else {
                            setNewPostTags([...newPostTags, t]);
                          }
                        }}
                        className={`px-3 py-1 rounded-full text-xs font-medium cursor-pointer ${
                          selected
                            ? 'bg-[#5865f2] text-white'
                            : 'bg-[#1e1f22] text-[#949ba4] hover:text-white border border-[#3f4147]'
                        }`}
                      >
                        {t}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="pt-2 flex justify-end gap-2 border-t border-[#3f4147]">
                <button
                  type="button"
                  onClick={() => setShowNewPostModal(false)}
                  className="px-4 py-2 rounded-lg text-sm font-medium text-[#dbdee1] hover:bg-[#35373c]"
                >
                  Hủy
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-lg text-sm font-bold bg-[#5865f2] hover:bg-[#4752c4] text-white"
                >
                  Đăng bài
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
