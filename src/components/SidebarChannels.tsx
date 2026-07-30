import React, { useState } from 'react';
import {
  ChevronDown,
  ChevronRight,
  Hash,
  Volume2,
  Ticket,
  UserPlus,
  Mic,
  MicOff,
  Headphones,
  Settings,
  Bot,
  Sparkles,
} from 'lucide-react';
import { Channel, DiscordUser } from '../types';

interface SidebarChannelsProps {
  channels: Channel[];
  selectedChannelId: string;
  onSelectChannel: (channelId: string) => void;
  currentUser: DiscordUser;
}

export const SidebarChannels: React.FC<SidebarChannelsProps> = ({
  channels,
  selectedChannelId,
  onSelectChannel,
  currentUser,
}) => {
  const [collapsedCategories, setCollapsedCategories] = useState<Record<string, boolean>>({});
  const [isMuted, setIsMuted] = useState(false);
  const [isDeafened, setIsDeafened] = useState(false);

  // Group channels by category
  const categoriesMap: Record<string, Channel[]> = {};
  channels.forEach((c) => {
    const cat = c.category || 'CHANNELS';
    if (!categoriesMap[cat]) {
      categoriesMap[cat] = [];
    }
    categoriesMap[cat].push(c);
  });

  const toggleCategory = (category: string) => {
    setCollapsedCategories((prev) => ({
      ...prev,
      [category]: !prev[category],
    }));
  };

  const getChannelIcon = (channel: Channel) => {
    if (channel.type === 'announcement') {
      return <span className="mr-1 text-[#949ba4] font-semibold">📢</span>;
    }
    if (channel.type === 'ticket') {
      return <Ticket className="w-4 h-4 mr-1 text-[#949ba4]" />;
    }
    if (channel.id === 'go-commands') {
      return <Bot className="w-4 h-4 mr-1 text-amber-400 animate-pulse" />;
    }
    return <Hash className="w-4 h-4 mr-1 text-[#949ba4]" />;
  };

  return (
    <div className="w-60 bg-[#2b2d31] flex flex-col h-full flex-shrink-0 select-none border-r border-[#1f2023]">
      {/* Server Dropdown Header */}
      <button className="h-12 px-4 border-b border-[#1f2023] flex items-center justify-between font-bold text-white text-sm hover:bg-[#35373c] transition-colors shadow-sm">
        <div className="flex items-center gap-1.5 truncate">
          <Sparkles className="w-4 h-4 text-emerald-400 flex-shrink-0" />
          <span className="truncate">AI20K Build Phase — Coh...</span>
        </div>
        <div className="flex items-center gap-1 text-[#b5bac1]">
          <UserPlus className="w-4 h-4 hover:text-white" />
          <ChevronDown className="w-4 h-4" />
        </div>
      </button>

      {/* Channel Categories & List */}
      <div className="flex-1 overflow-y-auto py-3 px-2 space-y-4 text-xs font-medium scrollbar-thin scrollbar-thumb-[#1a1b1e]">
        {Object.entries(categoriesMap).map(([category, channelList]) => {
          const isCollapsed = collapsedCategories[category];
          return (
            <div key={category} className="space-y-0.5">
              {/* Category Header */}
              <button
                onClick={() => toggleCategory(category)}
                className="w-full flex items-center justify-between px-1 py-1 text-[#949ba4] hover:text-white uppercase font-bold tracking-wider text-[11px] group transition-colors"
              >
                <div className="flex items-center gap-1 truncate">
                  {isCollapsed ? (
                    <ChevronRight className="w-3 h-3 text-[#949ba4] group-hover:text-white" />
                  ) : (
                    <ChevronDown className="w-3 h-3 text-[#949ba4] group-hover:text-white" />
                  )}
                  <span className="truncate">{category}</span>
                </div>
              </button>

              {/* Channels */}
              {!isCollapsed &&
                channelList.map((ch) => {
                  const isSelected = selectedChannelId === ch.id;
                  return (
                    <button
                      key={ch.id}
                      onClick={() => onSelectChannel(ch.id)}
                      className={`w-full flex items-center justify-between px-2 py-1.5 rounded-md transition-colors ${
                        isSelected
                          ? 'bg-[#404249] text-white font-semibold'
                          : ch.unreadCount
                          ? 'text-white hover:bg-[#35373c]'
                          : 'text-[#949ba4] hover:bg-[#35373c] hover:text-[#dbdee1]'
                      }`}
                    >
                      <div className="flex items-center truncate min-w-0 pr-1">
                        {getChannelIcon(ch)}
                        <span className="truncate">{ch.name}</span>
                      </div>

                      {/* Unread count badge */}
                      {ch.unreadCount ? (
                        <span className="px-1.5 py-0.5 bg-indigo-500 text-white text-[10px] font-bold rounded-full flex-shrink-0 animate-pulse">
                          {ch.unreadCount > 9 ? `${ch.unreadCount}` : ch.unreadCount} tin mới
                        </span>
                      ) : null}
                    </button>
                  );
                })}
            </div>
          );
        })}
      </div>

      {/* User Bottom Panel */}
      <div className="h-14 bg-[#232428] px-2 flex items-center justify-between border-t border-[#1f2023]">
        <div className="flex items-center gap-2 min-w-0 hover:bg-[#35373c] p-1 rounded-md cursor-pointer transition-colors flex-1">
          <div className="relative flex-shrink-0">
            <img
              src={currentUser.avatar}
              alt={currentUser.name}
              className="w-8 h-8 rounded-full object-cover"
            />
            <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-500 border-2 border-[#232428] rounded-full" />
          </div>
          <div className="flex flex-col min-w-0 leading-tight">
            <span className="text-white font-semibold text-xs truncate">
              {currentUser.name}
            </span>
            <span className="text-[#949ba4] text-[10px] truncate">Trực tuyến</span>
          </div>
        </div>

        {/* User audio & setting buttons */}
        <div className="flex items-center gap-0.5 text-[#b5bac1]">
          <button
            onClick={() => setIsMuted(!isMuted)}
            className={`p-1.5 hover:bg-[#35373c] hover:text-white rounded-md transition-colors ${
              isMuted ? 'text-red-400' : ''
            }`}
            title={isMuted ? 'Tắt mic' : 'Bật mic'}
          >
            {isMuted ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
          </button>
          <button
            onClick={() => setIsDeafened(!isDeafened)}
            className={`p-1.5 hover:bg-[#35373c] hover:text-white rounded-md transition-colors ${
              isDeafened ? 'text-red-400' : ''
            }`}
            title={isDeafened ? 'Tắt tiếng' : 'Bật tiếng'}
          >
            <Headphones className="w-4 h-4" />
          </button>
          <button
            className="p-1.5 hover:bg-[#35373c] hover:text-white rounded-md transition-colors"
            title="Cài đặt người dùng"
          >
            <Settings className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
