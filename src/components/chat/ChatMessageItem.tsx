import React from 'react';
import Markdown from 'react-markdown';
import { Pin, CornerDownRight, Sparkles } from 'lucide-react';
import { ChatMessage, DiscordUser } from '../../types';
import { DiscordEmbedCard } from './DiscordEmbedCard';
import { LinkPreviewEmbed } from './LinkPreviewEmbed';

interface ChatMessageItemProps {
  msg: ChatMessage;
  onExecuteCommand: (command: string) => void;
  onPinMessage: (id: string) => void;
  onUserClick: (user: DiscordUser) => void;
}

export const ChatMessageItem: React.FC<ChatMessageItemProps> = ({
  msg,
  onExecuteCommand,
  onPinMessage,
  onUserClick,
}) => {
  const isBot = msg.sender.isBot;

  const userForModal: DiscordUser = {
    id: msg.sender.id,
    name: msg.sender.name,
    avatar: msg.sender.avatar,
    status: msg.sender.status || 'online',
    roleCategory: msg.sender.roleCategory || (isBot ? 'Bot & Tiện ích' : 'Cộng đồng'),
    isBot: msg.sender.isBot,
  };

  return (
    <div className="group relative flex items-start gap-3 hover:bg-[#2e3035]/60 p-2 rounded-lg transition-colors">
      {/* Avatar */}
      <div className="relative flex-shrink-0 mt-0.5">
        <img
          src={msg.sender.avatar}
          alt={msg.sender.name}
          className="w-10 h-10 rounded-full object-cover ring-1 ring-black/20 cursor-pointer"
          onClick={() => onUserClick(userForModal)}
        />
        {isBot && (
          <span className="absolute -bottom-1 -right-1 w-4 h-4 bg-amber-500 rounded-full flex items-center justify-center text-[9px] shadow-sm">
            🤖
          </span>
        )}
      </div>

      {/* Message Body */}
      <div className="flex-1 min-w-0">
        {msg.replyToMessage && (
          <div className="flex items-center gap-1.5 text-xs text-[#b5bac1] mb-1">
            <CornerDownRight className="w-3 h-3 text-[#949ba4]" />
            <span className="font-semibold text-emerald-400">
              @{msg.replyToMessage.user}
            </span>
            <span className="truncate text-[#949ba4] max-w-md italic">
              {msg.replyToMessage.content}
            </span>
          </div>
        )}

        <div className="flex items-center gap-2 flex-wrap">
          <button
            onClick={() => onUserClick(userForModal)}
            className="font-bold text-sm text-white hover:underline flex items-center gap-1.5 cursor-pointer"
          >
            <span>{msg.sender.name}</span>
            {isBot && (
              <span className="bg-[#5865f2] text-white text-[10px] px-1.5 py-0.2 rounded font-extrabold tracking-wider uppercase">
                BOT
              </span>
            )}
          </button>
          <span className="text-[11px] text-[#949ba4]">{msg.timestamp}</span>

          {msg.pinned && (
            <span className="flex items-center gap-1 bg-amber-500/20 text-amber-300 text-[10px] px-1.5 py-0.5 rounded font-semibold border border-amber-500/30">
              <Pin className="w-2.5 h-2.5" /> Ghim
            </span>
          )}
        </div>

        {/* Content Markdown */}
        <div className="text-sm text-[#dbdee1] leading-relaxed mt-1 whitespace-pre-wrap">
          <Markdown
            components={{
              strong: ({ node, ...props }) => (
                <strong className="font-bold text-white bg-white/5 px-1 py-0.5 rounded" {...props} />
              ),
              code: ({ node, ...props }) => (
                <code className="bg-[#1e1f22] text-amber-300 font-mono text-xs px-1.5 py-0.5 rounded border border-[#3f4147]" {...props} />
              ),
              ol: ({ node, ...props }) => (
                <ol className="list-decimal pl-5 my-2 space-y-1 text-[#dbdee1]" {...props} />
              ),
              ul: ({ node, ...props }) => (
                <ul className="list-disc pl-5 my-1 space-y-0.5" {...props} />
              ),
            }}
          >
            {msg.content}
          </Markdown>
        </div>

        {/* Command Badge */}
        {msg.commandUsed && (
          <div className="mt-1 flex items-center gap-1 text-xs text-amber-400 font-mono bg-amber-500/10 px-2 py-0.5 rounded w-max border border-amber-500/20">
            <Sparkles className="w-3 h-3" />
            <span>/{msg.commandUsed}</span>
          </div>
        )}

        {/* Link Preview Embed */}
        {msg.linkPreview && <LinkPreviewEmbed preview={msg.linkPreview} />}

        {/* Reactions */}
        {msg.reactions && msg.reactions.length > 0 && (
          <div className="flex items-center gap-1.5 mt-2">
            {msg.reactions.map((r, rIdx) => (
              <button
                key={rIdx}
                className={`flex items-center gap-1 px-2 py-0.5 rounded-md text-xs border font-medium transition-all ${
                  r.userReacted
                    ? 'bg-[#5865f2]/20 border-[#5865f2] text-[#5865f2]'
                    : 'bg-[#2b2d31] border-[#3f4147] text-[#b5bac1] hover:bg-[#35373c]'
                }`}
              >
                <span>{r.emoji}</span>
                <span>{r.count}</span>
              </button>
            ))}
          </div>
        )}

        {/* Embed Cards */}
        {msg.embeds && msg.embeds.length > 0 && (
          <div className="mt-2 space-y-2">
            {msg.embeds.map((embed, eIdx) => (
              <DiscordEmbedCard key={eIdx} embed={embed} onExecuteCommand={onExecuteCommand} />
            ))}
          </div>
        )}
      </div>

      {/* Hover Action Bar */}
      <div className="absolute right-2 top-2 hidden group-hover:flex items-center gap-1 bg-[#313338] border border-[#3f4147] rounded-md p-1 shadow-md">
        <button
          onClick={() => onPinMessage(msg.id)}
          className="p-1 hover:bg-[#4e5058] rounded text-[#b5bac1] hover:text-white cursor-pointer"
          title="Ghim tin nhắn"
        >
          <Pin className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};
