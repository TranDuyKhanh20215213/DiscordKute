import React from 'react';
import { DiscordUser, RoleCategory } from '../types';
import { Bot, Gamepad2, Shield } from 'lucide-react';

interface SidebarMembersProps {
  members: DiscordUser[];
  onSelectUser: (user: DiscordUser) => void;
}

export const SidebarMembers: React.FC<SidebarMembersProps> = ({
  members,
  onSelectUser,
}) => {
  // Group members by role category
  const activeMembers = members.filter((m) => m.activity);
  const adminMembers = members.filter((m) => m.roleCategory === 'Admin');
  const directorMembers = members.filter((m) => m.roleCategory === 'Program Director');
  const coachMembers = members.filter((m) => m.roleCategory === 'Coach');
  const botMembers = members.filter((m) => m.isBot);

  const getStatusBg = (status: string) => {
    switch (status) {
      case 'online':
        return 'bg-emerald-500';
      case 'idle':
        return 'bg-amber-500';
      case 'dnd':
        return 'bg-red-500';
      default:
        return 'bg-gray-500';
    }
  };

  return (
    <div className="w-60 bg-[#2b2d31] flex flex-col h-full flex-shrink-0 select-none border-l border-[#1f2023] p-3 overflow-y-auto space-y-4 text-xs scrollbar-thin scrollbar-thumb-[#1a1b1e]">
      {/* Active Gaming Section */}
      {activeMembers.length > 0 && (
        <div className="space-y-1.5">
          <div className="text-[#949ba4] font-bold text-[11px] uppercase tracking-wider flex items-center justify-between">
            <span>Hoạt động — {activeMembers.length}</span>
            <Gamepad2 className="w-3.5 h-3.5 text-indigo-400" />
          </div>
          <div className="space-y-2">
            {activeMembers.map((member) => (
              <button
                key={member.id}
                onClick={() => onSelectUser(member)}
                className="w-full flex items-start gap-2.5 p-1.5 rounded-md hover:bg-[#35373c] text-left transition-colors group"
              >
                <div className="relative flex-shrink-0">
                  <img
                    src={member.avatar}
                    alt={member.name}
                    className="w-8 h-8 rounded-full object-cover"
                  />
                  <span
                    className={`absolute bottom-0 right-0 w-2.5 h-2.5 ${getStatusBg(
                      member.status
                    )} border-2 border-[#2b2d31] rounded-full`}
                  />
                </div>
                <div className="flex flex-col min-w-0 leading-tight">
                  <span className="text-emerald-400 font-semibold truncate group-hover:text-emerald-300">
                    {member.name}
                  </span>
                  {member.activity && (
                    <div className="flex items-center gap-1 text-[10px] text-[#b5bac1] mt-0.5 truncate">
                      <span>{member.activity.icon || '🎮'}</span>
                      <span className="font-semibold text-amber-300 truncate">
                        {member.activity.name}
                      </span>
                    </div>
                  )}
                  {member.activity?.details && (
                    <span className="text-[10px] text-[#949ba4] truncate">
                      {member.activity.details}
                    </span>
                  )}
                </div>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Admin Section */}
      {adminMembers.length > 0 && (
        <div className="space-y-1">
          <div className="text-[#949ba4] font-bold text-[11px] uppercase tracking-wider flex items-center justify-between">
            <span>Admin — {adminMembers.length}</span>
            <Shield className="w-3.5 h-3.5 text-red-400" />
          </div>
          {adminMembers.map((member) => (
            <button
              key={member.id}
              onClick={() => onSelectUser(member)}
              className="w-full flex items-center gap-2 p-1.5 rounded-md hover:bg-[#35373c] text-left transition-colors"
            >
              <div className="relative flex-shrink-0">
                <img
                  src={member.avatar}
                  alt={member.name}
                  className="w-8 h-8 rounded-full object-cover"
                />
                <span
                  className={`absolute bottom-0 right-0 w-2.5 h-2.5 ${getStatusBg(
                    member.status
                  )} border-2 border-[#2b2d31] rounded-full`}
                />
              </div>
              <div className="flex flex-col min-w-0 leading-tight">
                <span className="text-red-400 font-bold truncate">{member.name}</span>
                {member.customStatus && (
                  <span className="text-[10px] text-[#949ba4] truncate">
                    {member.customStatus}
                  </span>
                )}
              </div>
            </button>
          ))}
        </div>
      )}

      {/* Program Director */}
      {directorMembers.length > 0 && (
        <div className="space-y-1">
          <div className="text-[#949ba4] font-bold text-[11px] uppercase tracking-wider">
            Program Director — {directorMembers.length}
          </div>
          {directorMembers.map((member) => (
            <button
              key={member.id}
              onClick={() => onSelectUser(member)}
              className="w-full flex items-center gap-2 p-1.5 rounded-md hover:bg-[#35373c] text-left transition-colors"
            >
              <div className="relative flex-shrink-0">
                <img
                  src={member.avatar}
                  alt={member.name}
                  className="w-8 h-8 rounded-full object-cover"
                />
                <span
                  className={`absolute bottom-0 right-0 w-2.5 h-2.5 ${getStatusBg(
                    member.status
                  )} border-2 border-[#2b2d31] rounded-full`}
                />
              </div>
              <span className="text-purple-400 font-bold truncate">{member.name}</span>
            </button>
          ))}
        </div>
      )}

      {/* Bot Section */}
      {botMembers.length > 0 && (
        <div className="space-y-1">
          <div className="text-[#949ba4] font-bold text-[11px] uppercase tracking-wider flex items-center gap-1">
            <span>Bot AI20K — {botMembers.length}</span>
            <Bot className="w-3.5 h-3.5 text-amber-400" />
          </div>
          {botMembers.map((member) => (
            <button
              key={member.id}
              onClick={() => onSelectUser(member)}
              className="w-full flex items-center gap-2 p-1.5 rounded-md hover:bg-[#35373c] bg-[#313338]/60 text-left transition-colors border border-amber-500/20"
            >
              <div className="relative flex-shrink-0">
                <img
                  src={member.avatar}
                  alt={member.name}
                  className="w-8 h-8 rounded-full object-cover ring-1 ring-amber-400/50"
                />
                <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-500 border-2 border-[#2b2d31] rounded-full" />
              </div>
              <div className="flex flex-col min-w-0 leading-tight">
                <div className="flex items-center gap-1">
                  <span className="text-amber-300 font-bold truncate">{member.name}</span>
                  <span className="bg-[#5865F2] text-white text-[9px] font-extrabold px-1 py-0.2 rounded">
                    APP
                  </span>
                </div>
                <span className="text-[10px] text-amber-200/80 truncate">Trợ lý AI 24/7</span>
              </div>
            </button>
          ))}
        </div>
      )}

      {/* Coaches Section */}
      {coachMembers.length > 0 && (
        <div className="space-y-1">
          <div className="text-[#949ba4] font-bold text-[11px] uppercase tracking-wider">
            Coach — {coachMembers.length}
          </div>
          {coachMembers.map((member) => (
            <button
              key={member.id}
              onClick={() => onSelectUser(member)}
              className="w-full flex items-center gap-2 p-1.5 rounded-md hover:bg-[#35373c] text-left transition-colors"
            >
              <div className="relative flex-shrink-0">
                <img
                  src={member.avatar}
                  alt={member.name}
                  className="w-8 h-8 rounded-full object-cover"
                />
                <span
                  className={`absolute bottom-0 right-0 w-2.5 h-2.5 ${getStatusBg(
                    member.status
                  )} border-2 border-[#2b2d31] rounded-full`}
                />
              </div>
              <span className="text-blue-400 font-semibold truncate">{member.name}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};
