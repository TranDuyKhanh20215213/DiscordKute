import React, { useState } from 'react';
import {
  PlusCircle,
  Gift,
  Smile,
  Sticker,
  Send,
  Sparkles,
  Slash,
} from 'lucide-react';
import { SlashCommand } from '../types';

interface DiscordInputProps {
  onSendMessage: (text: string) => void;
  onExecuteCommand: (commandName: string) => void;
  commands: SlashCommand[];
  channelName: string;
  showSlashMenu: boolean;
  setShowSlashMenu: (show: boolean) => void;
}

export const DiscordInput: React.FC<DiscordInputProps> = ({
  onSendMessage,
  onExecuteCommand,
  commands,
  channelName,
  showSlashMenu,
  setShowSlashMenu,
}) => {
  const [inputText, setInputText] = useState('');

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      if (!inputText.trim()) return;

      // Check if user typed slash command e.g. /lichhoc
      if (inputText.startsWith('/')) {
        const cmdName = inputText.slice(1).trim().split(' ')[0];
        onExecuteCommand(cmdName);
      } else {
        onSendMessage(inputText);
      }
      setInputText('');
      setShowSlashMenu(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setInputText(val);
    if (val === '/') {
      setShowSlashMenu(true);
    } else if (!val.startsWith('/')) {
      setShowSlashMenu(false);
    }
  };

  return (
    <div className="px-4 pb-4 pt-1 bg-[#313338] relative flex flex-col gap-2 flex-shrink-0">
      {/* Quick Action Chips / Shortcuts */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar text-xs">
        <span className="text-[#949ba4] font-bold text-[11px] flex items-center gap-1 flex-shrink-0 pr-1">
          <Sparkles className="w-3.5 h-3.5 text-amber-400" />
          Lệnh nhanh:
        </span>
        {commands.map((cmd) => (
          <button
            key={cmd.command}
            onClick={() => onExecuteCommand(cmd.command)}
            className="px-2.5 py-1 bg-[#2b2d31] hover:bg-amber-500/20 hover:text-amber-300 text-[#dbdee1] border border-[#3f4147] hover:border-amber-400/50 rounded-full text-xs font-mono font-medium transition-all flex items-center gap-1 flex-shrink-0 active:scale-95 shadow-sm"
          >
            <span>/{cmd.command}</span>
          </button>
        ))}
      </div>

      {/* Main Input Box */}
      <div className="bg-[#383a40] rounded-lg px-4 py-2.5 flex items-center gap-3 border border-transparent focus-within:border-[#5865f2] transition-all">
        {/* Attachment + Button */}
        <button
          className="text-[#b5bac1] hover:text-white transition-colors"
          title="Tải tệp đính kèm lên"
        >
          <PlusCircle className="w-5 h-5" />
        </button>

        {/* Input Text Field */}
        <input
          type="text"
          value={inputText}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          placeholder={`Nhắn #${channelName} (Gõ / để chọn lệnh Trợ lý Kute)...`}
          className="flex-1 bg-transparent text-sm text-white placeholder-[#80848e] outline-none"
        />

        {/* Slash Command Trigger Button */}
        <button
          onClick={() => setShowSlashMenu(!showSlashMenu)}
          className={`px-2 py-0.5 rounded text-xs font-mono font-bold transition-all flex items-center gap-1 ${
            showSlashMenu
              ? 'bg-amber-500 text-black shadow'
              : 'bg-[#2b2d31] text-amber-400 hover:bg-[#404249]'
          }`}
          title="Mở danh sách Slash Commands"
        >
          <Slash className="w-3.5 h-3.5" />
          <span>/</span>
        </button>

        {/* Media Icons */}
        <div className="flex items-center gap-2 text-[#b5bac1] hidden sm:flex">
          <button className="hover:text-amber-300 transition-colors p-0.5" title="Tặng Nitro Gift">
            <Gift className="w-5 h-5" />
          </button>
          <button className="hover:text-amber-300 transition-colors p-0.5" title="Gửi GIF">
            <span className="font-extrabold text-[10px] border border-current px-1 rounded">GIF</span>
          </button>
          <button className="hover:text-amber-300 transition-colors p-0.5" title="Chọn Sticker">
            <Sticker className="w-5 h-5" />
          </button>
          <button className="hover:text-amber-300 transition-colors p-0.5" title="Chọn Biểu cảm">
            <Smile className="w-5 h-5" />
          </button>
        </div>

        {/* Send Button */}
        <button
          onClick={() => {
            if (!inputText.trim()) return;
            if (inputText.startsWith('/')) {
              onExecuteCommand(inputText.slice(1).trim().split(' ')[0]);
            } else {
              onSendMessage(inputText);
            }
            setInputText('');
            setShowSlashMenu(false);
          }}
          disabled={!inputText.trim()}
          className="p-1.5 bg-[#5865F2] hover:bg-indigo-600 disabled:opacity-40 disabled:hover:bg-[#5865F2] text-white rounded-md transition-all active:scale-95"
          title="Gửi tin nhắn"
        >
          <Send className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
