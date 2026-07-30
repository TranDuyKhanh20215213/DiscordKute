import React, { useState } from 'react';
import { DiscordUser } from '../types';
import { Search, ChevronRight, Bot, Users } from 'lucide-react';

interface MentionMenuProps {
  members: DiscordUser[];
  onSelectMember: (member: DiscordUser) => void;
  onClose: () => void;
}

export const MentionMenu: React.FC<MentionMenuProps> = ({
  members,
  onSelectMember,
  onClose,
}) => {
  const [searchTerm, setSearchTerm] = useState('');

  // Filter members and prioritize Kute bot
  const filteredMembers = members
    .filter((m) =>
      m.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (m.username && m.username.toLowerCase().includes(searchTerm.toLowerCase()))
    )
    .sort((a, b) => {
      // Prioritize Kute bot
      if (a.isBot) return -1;
      if (b.isBot) return 1;
      return 0;
    });

  return (
    <div className="absolute bottom-16 left-4 right-4 max-w-xl bg-[#2b2d31] border border-[#3f4147] rounded-xl shadow-2xl z-30 overflow-hidden flex flex-col max-h-80 animate-in fade-in slide-in-from-bottom-2 duration-150">
      {/* Header Search */}
      <div className="p-3 border-b border-[#3f4147] flex items-center justify-between bg-[#1e1f22]">
        <div className="flex items-center gap-2 text-xs font-bold text-amber-300">
          <Users className="w-4 h-4" />
          <span>Đề cập thành viên (@) — Gợi ý</span>
        </div>
        <div className="relative">
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Tìm thành viên..."
            className="w-36 bg-[#2b2d31] text-xs text-white placeholder-[#949ba4] px-2 py-1 pl-6 rounded outline-none border border-[#3f4147] focus:border-amber-400"
            autoFocus
          />
          <Search className="w-3.5 h-3.5 text-[#949ba4] absolute left-1.5 top-1.5 pointer-events-none" />
        </div>
      </div>

      {/* Member Items */}
      <div className="overflow-y-auto p-1.5 space-y-1 scrollbar-thin scrollbar-thumb-[#1a1b1e]">
        {filteredMembers.length > 0 ? (
          filteredMembers.map((member) => (
            <button
              key={member.id}
              onClick={() => onSelectMember(member)}
              className="w-full flex items-center justify-between p-2 hover:bg-[#35373c] rounded-lg transition-colors group text-left"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <img
                  src={member.avatar}
                  alt={member.name}
                  className="w-8 h-8 rounded-full border border-[#3f4147]"
                />
                <div className="flex flex-col min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span className="font-semibold text-xs text-white group-hover:text-amber-300">
                      @{member.username || member.name.split(' ').pop()}
                    </span>
                    {member.isBot && (
                      <Bot className="w-3 h-3 text-amber-400" />
                    )}
                    <span className="text-[10px] bg-[#1e1f22] text-[#949ba4] px-1.5 py-0.2 rounded">
                      {member.roleTitle || member.role}
                    </span>
                  </div>
                  <span className="text-xs text-[#dbdee1] truncate mt-0.5">
                    {member.name}
                  </span>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-[#949ba4] group-hover:text-white group-hover:translate-x-0.5 transition-all flex-shrink-0" />
            </button>
          ))
        ) : (
          <div className="p-4 text-center text-xs text-[#949ba4]">
            Không tìm thấy thành viên phù hợp.
          </div>
        )}
      </div>

      <div className="p-2 bg-[#232428] border-t border-[#3f4147] text-[10px] text-[#949ba4] flex items-center justify-between">
        <span>
          Gõ <code className="text-amber-300">@</code> để đề cập thành viên
        </span>
        <button
          onClick={onClose}
          className="text-amber-400 hover:underline font-semibold"
        >
          Đóng [Esc]
        </button>
      </div>
    </div>
  );
};
