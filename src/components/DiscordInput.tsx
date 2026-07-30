import React, { useState } from 'react';
import {
  PlusCircle,
  Gift,
  Smile,
  Sticker,
  Send,
  Sparkles,
} from 'lucide-react';
import { SlashCommand, DiscordUser } from '../types';
import { SlashCommandMenu } from './SlashCommandMenu';
import { MentionMenu } from './MentionMenu';

interface DiscordInputProps {
  onSendMessage: (text: string) => void;
  onExecuteCommand: (commandName: string) => void;
  commands: SlashCommand[];
  channelName: string;
  showSlashMenu: boolean;
  setShowSlashMenu: (show: boolean) => void;
  members?: DiscordUser[];
}

export const DiscordInput: React.FC<DiscordInputProps> = ({
  onSendMessage,
  onExecuteCommand,
  commands,
  channelName,
  showSlashMenu,
  setShowSlashMenu,
  members = [],
}) => {
  const [inputText, setInputText] = useState('');
  const [showMentionMenu, setShowMentionMenu] = useState(false);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    // Close menus on Escape
    if (e.key === 'Escape') {
      setShowSlashMenu(false);
      setShowMentionMenu(false);
      return;
    }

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
      setShowMentionMenu(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setInputText(val);

    // Detect "/" for slash commands
    if (val.endsWith('/')) {
      setShowSlashMenu(true);
      setShowMentionMenu(false);
    } else if (val === '/') {
      setShowSlashMenu(true);
    } else if (!val.includes('/')) {
      setShowSlashMenu(false);
    }

    // Detect "@" for mentions
    const lastWord = val.split(/\s/).pop() || '';
    if (lastWord.startsWith('@')) {
      setShowMentionMenu(true);
      setShowSlashMenu(false);
    } else if (val.endsWith(' ')) {
      setShowMentionMenu(false);
    }
  };

  const handleSelectCommand = (cmd: SlashCommand) => {
    const newText = `/${cmd.command} `;
    setInputText(newText);
    setShowSlashMenu(false);
  };

  const handleSelectMember = (member: DiscordUser) => {
    // Replace @word with @username
    const words = inputText.split(/\s/);
    const lastWord = words[words.length - 1];
    if (lastWord.startsWith('@')) {
      words[words.length - 1] = `@${member.username || member.name.split(' ').pop()} `;
      const newText = words.join(' ');
      setInputText(newText);
    }
    setShowMentionMenu(false);
  };

  return (
    <div className="px-4 pb-4 pt-1 bg-[#313338] relative flex flex-col gap-2 flex-shrink-0">
      {/* Slash Command Menu Popup */}
      {showSlashMenu && (
        <SlashCommandMenu
          commands={commands}
          onSelectCommand={handleSelectCommand}
          onClose={() => setShowSlashMenu(false)}
        />
      )}

      {/* Mention Menu Popup */}
      {showMentionMenu && members.length > 0 && (
        <MentionMenu
          members={members}
          onSelectMember={handleSelectMember}
          onClose={() => setShowMentionMenu(false)}
        />
      )}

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
          placeholder={`Nhắn #${channelName} (@Trợ lý Kute hoặc Gõ / để chọn lệnh)...`}
          className="flex-1 bg-transparent text-sm text-white placeholder-[#80848e] outline-none"
        />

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
