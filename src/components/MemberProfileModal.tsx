import React from 'react';
import { DiscordUser } from '../types';
import { X, Bot, Shield, Sparkles, MessageSquare, Send } from 'lucide-react';

interface MemberProfileModalProps {
  user: DiscordUser;
  onClose: () => void;
  onMentionUser: (userName: string) => void;
}

export const MemberProfileModal: React.FC<MemberProfileModalProps> = ({
  user,
  onClose,
  onMentionUser,
}) => {
  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center z-50 p-4 animate-in fade-in duration-200">
      <div className="w-full max-w-sm bg-[#232428] border border-[#3f4147] rounded-xl overflow-hidden shadow-2xl relative text-white">
        {/* Banner Top */}
        <div className="h-24 bg-gradient-to-r from-emerald-600 via-teal-600 to-indigo-700 relative">
          <button
            onClick={onClose}
            className="absolute top-2 right-2 p-1.5 bg-black/40 hover:bg-black/60 text-white rounded-full transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Profile Info */}
        <div className="px-4 pb-5 pt-0 relative">
          {/* Avatar */}
          <div className="-mt-12 mb-3 relative inline-block">
            <img
              src={user.avatar}
              alt={user.name}
              className="w-20 h-20 rounded-full object-cover ring-4 ring-[#232428]"
            />
            <span className="absolute bottom-1 right-1 w-4 h-4 bg-emerald-500 border-2 border-[#232428] rounded-full" />
          </div>

          <div className="bg-[#111214] p-3 rounded-lg space-y-3">
            <div>
              <div className="flex items-center gap-1.5 font-extrabold text-base text-white">
                <span>{user.name}</span>
                {user.isBot && (
                  <span className="bg-[#5865F2] text-white text-[9px] font-extrabold px-1.5 py-0.5 rounded flex items-center gap-0.5">
                    <Sparkles className="w-2.5 h-2.5" /> APP
                  </span>
                )}
              </div>
              <p className="text-xs text-[#949ba4] font-medium mt-0.5">
                {user.roleTitle || user.roleCategory || 'Thành viên AI20K'}
              </p>
            </div>

            {user.customStatus && (
              <div className="p-2 bg-[#1e1f22] rounded text-xs text-amber-300 font-medium border border-amber-500/20">
                💬 {user.customStatus}
              </div>
            )}

            {user.activity && (
              <div className="p-2 bg-[#1e1f22] rounded text-xs space-y-1">
                <div className="text-[10px] text-[#949ba4] uppercase font-bold tracking-wider flex items-center gap-1">
                  <span>Đang chơi</span>
                </div>
                <div className="font-bold text-emerald-400 flex items-center gap-1">
                  <span>{user.activity.icon || '🎮'}</span>
                  <span>{user.activity.name}</span>
                </div>
                {user.activity.details && (
                  <div className="text-[11px] text-[#b5bac1]">{user.activity.details}</div>
                )}
              </div>
            )}

            {/* Role Badges */}
            <div>
              <div className="text-[10px] text-[#949ba4] font-bold uppercase tracking-wider mb-1">
                Vai trò (Roles)
              </div>
              <div className="flex flex-wrap gap-1">
                <span className="px-2 py-0.5 bg-[#2b2d31] text-emerald-400 text-xs font-semibold rounded border border-[#3f4147] flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-emerald-400" />
                  {user.roleCategory}
                </span>
                <span className="px-2 py-0.5 bg-[#2b2d31] text-amber-300 text-xs font-semibold rounded border border-[#3f4147]">
                  AI20K Build Phase
                </span>
              </div>
            </div>
          </div>

          {/* Action button */}
          <button
            onClick={() => {
              onMentionUser(user.name);
              onClose();
            }}
            className="w-full mt-3 py-2 bg-[#5865F2] hover:bg-indigo-600 text-white font-bold text-xs rounded-lg transition-colors flex items-center justify-center gap-2 shadow"
          >
            <MessageSquare className="w-4 h-4" />
            <span>Tag @{user.name} trong chat</span>
          </button>
        </div>
      </div>
    </div>
  );
};
