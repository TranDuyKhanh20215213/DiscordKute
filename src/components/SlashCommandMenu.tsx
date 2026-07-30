import React, { useState } from 'react';
import { SlashCommand } from '../types';
import {
  Bot,
  Sparkles,
  Search,
  ChevronRight,
  HelpCircle,
  Calendar,
  Ticket,
  Trophy,
  FileText,
  Award,
  Users,
  GraduationCap,
  Layers,
} from 'lucide-react';

interface SlashCommandMenuProps {
  commands: SlashCommand[];
  onSelectCommand: (cmd: SlashCommand) => void;
  onClose: () => void;
}

export const SlashCommandMenu: React.FC<SlashCommandMenuProps> = ({
  commands,
  onSelectCommand,
  onClose,
}) => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredCommands = commands.filter(
    (c) =>
      c.command.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getCommandIcon = (cmd: string) => {
    if (cmd.startsWith('daily') || cmd.startsWith('weekly')) {
      return <FileText className="w-4 h-4 text-blue-400" />;
    }
    if (cmd.startsWith('rank') || cmd.startsWith('leaderboard')) {
      return <Trophy className="w-4 h-4 text-amber-400" />;
    }
    if (cmd.startsWith('exam')) {
      return <GraduationCap className="w-4 h-4 text-purple-400" />;
    }
    if (cmd.startsWith('gate')) {
      return <Layers className="w-4 h-4 text-indigo-400" />;
    }
    if (cmd.startsWith('myteam')) {
      return <Users className="w-4 h-4 text-emerald-400" />;
    }
    if (cmd.startsWith('ticket')) {
      return <Ticket className="w-4 h-4 text-rose-400" />;
    }
    if (cmd === 'top-question') {
      return <HelpCircle className="w-4 h-4 text-amber-400" />;
    }
    if (cmd === 'daily-bulletin') {
      return <Sparkles className="w-4 h-4 text-pink-400" />;
    }
    if (cmd === 'lichhoc') {
      return <Calendar className="w-4 h-4 text-teal-400" />;
    }
    if (cmd === 'help') {
      return <HelpCircle className="w-4 h-4 text-amber-400" />;
    }
    return <Bot className="w-4 h-4 text-amber-400" />;
  };

  return (
    <div className="absolute bottom-16 left-4 right-4 max-w-xl bg-[#2b2d31] border border-[#3f4147] rounded-xl shadow-2xl z-30 overflow-hidden flex flex-col max-h-80 animate-in fade-in slide-in-from-bottom-2 duration-150">
      {/* Header Search */}
      <div className="p-3 border-b border-[#3f4147] flex items-center justify-between bg-[#1e1f22]">
        <div className="flex items-center gap-2 text-xs font-bold text-amber-300">
          <Bot className="w-4 h-4" />
          <span>Danh sách Lệnh Slash Command (/) — Trợ lý Kute</span>
        </div>
        <div className="relative">
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Tìm lệnh..."
            className="w-36 bg-[#2b2d31] text-xs text-white placeholder-[#949ba4] px-2 py-1 pl-6 rounded outline-none border border-[#3f4147] focus:border-amber-400"
            autoFocus
          />
          <Search className="w-3.5 h-3.5 text-[#949ba4] absolute left-1.5 top-1.5 pointer-events-none" />
        </div>
      </div>

      {/* Command Items */}
      <div className="overflow-y-auto p-1.5 space-y-1 scrollbar-thin scrollbar-thumb-[#1a1b1e]">
        {filteredCommands.length > 0 ? (
          filteredCommands.map((cmd) => (
            <button
              key={cmd.command}
              onClick={() => onSelectCommand(cmd)}
              className="w-full flex items-center justify-between p-2 hover:bg-[#35373c] rounded-lg transition-colors group text-left"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="p-1.5 bg-[#1e1f22] rounded-md group-hover:bg-amber-500/20 transition-colors">
                  {getCommandIcon(cmd.command)}
                </div>
                <div className="flex flex-col min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span className="font-mono font-bold text-xs text-amber-300 group-hover:text-amber-200">
                      /{cmd.command}
                    </span>
                    <span className="text-[10px] bg-[#1e1f22] text-[#949ba4] px-1.5 py-0.2 rounded">
                      {cmd.category}
                    </span>
                  </div>
                  <span className="text-xs text-[#dbdee1] truncate mt-0.5">
                    {cmd.description}
                  </span>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-[#949ba4] group-hover:text-white group-hover:translate-x-0.5 transition-all flex-shrink-0" />
            </button>
          ))
        ) : (
          <div className="p-4 text-center text-xs text-[#949ba4]">
            Không tìm thấy lệnh slash phù hợp.
          </div>
        )}
      </div>

      <div className="p-2 bg-[#232428] border-t border-[#3f4147] text-[10px] text-[#949ba4] flex items-center justify-between">
        <span>Gõ <code className="text-amber-300">/</code> để tương tác trực tiếp với AI Chatbot 24/7</span>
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
