import React from 'react';
import { Plus, Compass, Download, ShieldCheck } from 'lucide-react';

interface SidebarGuildsProps {
  activeGuild: string;
  onSelectGuild: (guildId: string) => void;
}

export const SidebarGuilds: React.FC<SidebarGuildsProps> = ({
  activeGuild,
  onSelectGuild,
}) => {
  return (
    <div className="w-[72px] bg-[#1e1f22] flex flex-col items-center py-3 gap-2 flex-shrink-0 select-none z-20">
      {/* Discord Direct Messages Icon */}
      <div className="relative group flex items-center justify-center w-full">
        <div
          className={`absolute left-0 w-1 bg-white rounded-r-full transition-all duration-200 ${
            activeGuild === 'dm' ? 'h-10' : 'h-0 group-hover:h-5'
          }`}
        />
        <button
          onClick={() => onSelectGuild('dm')}
          className={`w-12 h-12 rounded-[24px] group-hover:rounded-[16px] bg-[#313338] hover:bg-[#5865F2] flex items-center justify-center transition-all duration-200 text-slate-200 hover:text-white ${
            activeGuild === 'dm' ? 'rounded-[16px] bg-[#5865F2] text-white' : ''
          }`}
          title="Direct Messages"
        >
          <svg className="w-7 h-7 fill-current" viewBox="0 0 28 20">
            <path d="M23.0212 1.5767C21.2473 0.75841 19.3409 0.158332 17.3323 0C17.0543 0.493863 16.7412 1.1491 16.5186 1.68063C14.3853 1.36306 12.2687 1.36306 10.1601 1.68063C9.93744 1.1491 9.61286 0.493863 9.33489 0C7.32332 0.158332 5.41695 0.75841 3.64303 1.5767C0.063851 6.9458 -0.908051 12.1818 0.43793 17.3486C2.81268 19.1009 5.11181 20.1632 7.37322 20.8654C7.93006 20.103 8.42878 19.2902 8.86016 18.4312C8.03362 18.1181 7.24151 17.7282 6.48625 17.2625C6.6834 17.1188 6.87483 16.969 7.06052 16.8135C11.5332 18.8929 16.3888 18.8929 20.8124 16.8135C21.0007 16.969 21.1922 17.1188 21.3867 17.2625C20.6288 17.7308 19.8341 18.1207 19.005 18.4338C19.4364 19.2928 19.9351 20.1056 20.492 20.868C22.756 20.1658 25.0577 19.1035 27.4299 17.3486C29.006 11.4552 28.0286 6.27092 24.3569 1.5767V1.5767ZM9.51061 14.2045C8.15286 14.2045 7.03541 12.9557 7.03541 11.4285C7.03541 9.90135 8.12727 8.65257 9.51061 8.65257C10.8939 8.65257 12.0114 9.90135 11.9858 11.4285C11.9858 12.9557 10.8939 14.2045 9.51061 14.2045ZM18.3894 14.2045C17.0317 14.2045 15.9142 12.9557 15.9142 11.4285C15.9142 9.90135 17.0061 8.65257 18.3894 8.65257C19.7728 8.65257 20.8902 9.90135 20.8646 11.4285C20.8646 12.9557 19.7728 14.2045 18.3894 14.2045Z" />
          </svg>
        </button>
      </div>

      <div className="w-8 h-[2px] bg-[#35363c] rounded my-1" />

      {/* Primary Server: AI20K Build Phase */}
      <div className="relative group flex items-center justify-center w-full">
        <div
          className={`absolute left-0 w-1 bg-white rounded-r-full transition-all duration-200 ${
            activeGuild === 'ai20k' ? 'h-10' : 'h-0 group-hover:h-5'
          }`}
        />
        <button
          onClick={() => onSelectGuild('ai20k')}
          className={`relative w-12 h-12 rounded-[24px] group-hover:rounded-[16px] bg-emerald-600 flex items-center justify-center transition-all duration-200 overflow-hidden ${
            activeGuild === 'ai20k' ? 'rounded-[16px] ring-2 ring-emerald-500' : ''
          }`}
          title="AI20K Build Phase — Cohort 3 & 4"
        >
          <div className="w-full h-full bg-gradient-to-tr from-emerald-800 via-teal-600 to-emerald-400 flex flex-col items-center justify-center text-white font-extrabold text-xs leading-none p-1">
            <ShieldCheck className="w-5 h-5 mb-0.5 text-emerald-200" />
            <span className="tracking-tighter">AI20K</span>
          </div>
          {/* Unread dot */}
          <span className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-emerald-500 border-2 border-[#1e1f22] rounded-full" />
        </button>
      </div>

      {/* Secondary Guild Mock 1 */}
      <div className="relative group flex items-center justify-center w-full">
        <div
          className={`absolute left-0 w-1 bg-white rounded-r-full transition-all duration-200 ${
            activeGuild === 'vcad' ? 'h-10' : 'h-0 group-hover:h-5'
          }`}
        />
        <button
          onClick={() => onSelectGuild('vcad')}
          className={`w-12 h-12 rounded-[24px] group-hover:rounded-[16px] bg-[#313338] hover:bg-amber-600 text-amber-300 flex items-center justify-center font-bold text-xs transition-all duration-200 ${
            activeGuild === 'vcad' ? 'rounded-[16px] bg-amber-600 text-white' : ''
          }`}
          title="V-C-A-D Dev Community"
        >
          V-C-A-D
        </button>
      </div>

      {/* Secondary Guild Mock 2 */}
      <div className="relative group flex items-center justify-center w-full">
        <div
          className={`absolute left-0 w-1 bg-white rounded-r-full transition-all duration-200 ${
            activeGuild === 'maycuc' ? 'h-10' : 'h-0 group-hover:h-5'
          }`}
        />
        <button
          onClick={() => onSelectGuild('maycuc')}
          className={`w-12 h-12 rounded-[24px] group-hover:rounded-[16px] bg-[#313338] hover:bg-orange-600 text-orange-200 flex items-center justify-center font-bold text-xs transition-all duration-200 ${
            activeGuild === 'maycuc' ? 'rounded-[16px] bg-orange-600 text-white' : ''
          }`}
          title="Máy Của..."
        >
          MáyCủa...
        </button>
      </div>

      {/* Action Buttons */}
      <div className="mt-auto flex flex-col items-center gap-2">
        <button
          className="w-12 h-12 rounded-[24px] hover:rounded-[16px] bg-[#313338] hover:bg-emerald-600 text-emerald-500 hover:text-white flex items-center justify-center transition-all duration-200"
          title="Thêm máy chủ"
        >
          <Plus className="w-6 h-6" />
        </button>
        <button
          className="w-12 h-12 rounded-[24px] hover:rounded-[16px] bg-[#313338] hover:bg-emerald-600 text-emerald-500 hover:text-white flex items-center justify-center transition-all duration-200"
          title="Khám phá các máy chủ công khai"
        >
          <Compass className="w-6 h-6" />
        </button>
        <div className="w-8 h-[2px] bg-[#35363c] rounded" />
        <button
          className="w-12 h-12 rounded-[24px] hover:rounded-[16px] bg-[#313338] hover:bg-emerald-600 text-emerald-500 hover:text-white flex items-center justify-center transition-all duration-200"
          title="Tải ứng dụng Discord"
        >
          <Download className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};
