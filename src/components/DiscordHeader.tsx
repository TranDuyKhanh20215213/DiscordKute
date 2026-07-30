import React from 'react';
import {
  Hash,
  Bell,
  Pin,
  Users,
  Search,
  HelpCircle,
  Inbox,
  Sparkles,
} from 'lucide-react';
import { Channel } from '../types';

interface DiscordHeaderProps {
  channel: Channel;
  showMemberList: boolean;
  onToggleMemberList: () => void;
  onOpenPins: () => void;
  pinnedCount: number;
}

export const DiscordHeader: React.FC<DiscordHeaderProps> = ({
  channel,
  showMemberList,
  onToggleMemberList,
  onOpenPins,
  pinnedCount,
}) => {
  return (
    <div className="h-12 bg-[#313338] border-b border-[#1f2023] px-4 flex items-center justify-between shadow-sm z-10 flex-shrink-0">
      {/* Channel Title & Topic */}
      <div className="flex items-center gap-2 min-w-0 pr-2">
        <div className="flex items-center gap-1 font-bold text-white text-base">
          {channel.id === 'go-commands' ? (
            <Sparkles className="w-5 h-5 text-amber-400 animate-pulse flex-shrink-0" />
          ) : (
            <Hash className="w-5 h-5 text-[#80848e] flex-shrink-0" />
          )}
          <span className="truncate">{channel.name}</span>
        </div>

        {channel.topic && (
          <>
            <div className="w-[1px] h-4 bg-[#4e5058] mx-1 hidden sm:block flex-shrink-0" />
            <span className="text-xs text-[#949ba4] truncate font-normal hidden sm:block">
              {channel.topic}
            </span>
          </>
        )}
      </div>

      {/* Header Actions */}
      <div className="flex items-center gap-3 text-[#b5bac1] flex-shrink-0">
        <button
          className="hover:text-white transition-colors p-1 rounded hover:bg-[#35373c]"
          title="Thông báo kênh"
        >
          <Bell className="w-5 h-5" />
        </button>

        <button
          onClick={onOpenPins}
          className="relative hover:text-white transition-colors p-1 rounded hover:bg-[#35373c]"
          title="Tin nhắn đã ghim"
        >
          <Pin className="w-5 h-5" />
          {pinnedCount > 0 && (
            <span className="absolute -top-1 -right-1 w-4 h-4 bg-amber-500 text-black text-[10px] font-extrabold rounded-full flex items-center justify-center">
              {pinnedCount}
            </span>
          )}
        </button>

        <button
          onClick={onToggleMemberList}
          className={`hover:text-white transition-colors p-1 rounded hover:bg-[#35373c] ${
            showMemberList ? 'text-white bg-[#35373c]' : ''
          }`}
          title="Thành viên"
        >
          <Users className="w-5 h-5" />
        </button>

        {/* Search Bar */}
        <div className="relative hidden md:flex items-center">
          <input
            type="text"
            placeholder="Tìm kiếm AI20K..."
            className="w-40 focus:w-56 bg-[#1e1f22] text-xs text-white placeholder-[#80848e] px-2 py-1 pr-6 rounded transition-all outline-none border border-transparent focus:border-[#5865f2]"
          />
          <Search className="w-3.5 h-3.5 text-[#80848e] absolute right-2 pointer-events-none" />
        </div>

        <button className="hover:text-white transition-colors p-1 rounded hover:bg-[#35373c]">
          <Inbox className="w-5 h-5" />
        </button>
        <button className="hover:text-white transition-colors p-1 rounded hover:bg-[#35373c]">
          <HelpCircle className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};
