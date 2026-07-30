import React, { useRef, useEffect } from 'react';
import Markdown from 'react-markdown';
import { ChatMessage, DiscordUser } from '../types';
import { Pin, CornerDownRight, Sparkles, Send } from 'lucide-react';

interface DiscordChatProps {
  channelName?: string;
  messages: ChatMessage[];
  isBotTyping: boolean;
  onExecuteCommand: (command: string) => void;
  onPinMessage: (messageId: string) => void;
  onUserClick: (user: DiscordUser) => void;
}

export const DiscordChat: React.FC<DiscordChatProps> = ({
  channelName = '🤖-gõ-commands',
  messages,
  isBotTyping,
  onExecuteCommand,
  onPinMessage,
  onUserClick,
}) => {
  const chatBottomRef = useRef<HTMLDivElement>(null);
  const [showUnreadBanner, setShowUnreadBanner] = React.useState(true);

  useEffect(() => {
    chatBottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isBotTyping]);

  return (
    <div className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-thin scrollbar-thumb-[#1a1b1e] bg-[#313338]">
      {/* Top Unread Banner if present (Matching Screenshots 1 & 3) */}
      {showUnreadBanner && (
        <div className="bg-[#5865f2] text-white text-xs font-bold px-3 py-2 rounded-lg flex items-center justify-between shadow-md mb-2">
          <span>10+ các tin nhắn mới từ 16:35</span>
          <button
            onClick={() => setShowUnreadBanner(false)}
            className="hover:underline text-amber-200 cursor-pointer flex items-center gap-1"
          >
            <span>Đánh Dấu Đã Đọc</span>
            <span>🔔</span>
          </button>
        </div>
      )}

      {/* Welcome Banner at Top of Channel */}
      <div className="my-2 p-4 bg-[#2b2d31] rounded-xl border border-[#3f4147] flex items-start gap-3">
        <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-amber-500 to-yellow-300 flex items-center justify-center text-slate-900 font-extrabold text-xl shadow-lg flex-shrink-0">
          ✨
        </div>
        <div>
          <h2 className="text-white text-lg font-bold">Chào mừng tới #{channelName}!</h2>
          <p className="text-[#949ba4] text-xs mt-1 leading-relaxed">
            Kênh dành riêng để tương tác với **Trợ lý Kute (24/7 AI Bot)**. Gõ lệnh{' '}
            <code className="bg-[#1e1f22] text-amber-300 px-1.5 py-0.5 rounded font-mono">
              /
            </code>{' '}
            để xem toàn bộ danh sách câu hỏi và chức năng hỗ trợ từ AI20K Build Phase!
          </p>
        </div>
      </div>

      {messages.map((msg, idx) => {
        const isBot = msg.sender.isBot;
        return (
          <div
            key={msg.id || idx}
            className="group relative flex items-start gap-3 hover:bg-[#2e3035]/60 p-2 rounded-lg transition-colors"
          >
            {/* User or Bot Avatar */}
            <div className="relative flex-shrink-0 mt-0.5">
              <img
                src={msg.sender.avatar}
                alt={msg.sender.name}
                className="w-10 h-10 rounded-full object-cover ring-1 ring-black/20"
              />
              {isBot && (
                <span className="absolute -bottom-1 -right-1 w-4 h-4 bg-amber-500 rounded-full flex items-center justify-center text-[9px] shadow-sm">
                  🤖
                </span>
              )}
            </div>

            <div className="flex-1 min-w-0">
              {/* Reply Header Context if present */}
              {msg.replyToMessage && (
                <div className="flex items-center gap-1.5 text-xs text-[#b5bac1] mb-1 pl-1">
                  <CornerDownRight className="w-3.5 h-3.5 text-[#80848e]" />
                  <span className="font-semibold text-emerald-400">
                    @{msg.replyToMessage.user}
                  </span>
                  <span className="truncate text-[#949ba4] max-w-md italic">
                    {msg.replyToMessage.content}
                  </span>
                </div>
              )}

              {/* Sender Name, Bot Badge & Timestamp */}
              <div className="flex items-center gap-2">
                <button
                  onClick={() =>
                    onUserClick({
                      id: msg.sender.id,
                      name: msg.sender.name,
                      avatar: msg.sender.avatar,
                      status: 'online',
                      roleCategory: isBot ? 'Bot & Tiện ích' : 'Cộng đồng',
                      isBot,
                    })
                  }
                  className={`font-bold text-sm hover:underline ${
                    isBot ? 'text-amber-300' : 'text-emerald-400'
                  }`}
                >
                  {msg.sender.name}
                </button>

                {isBot && (
                  <span className="bg-[#5865F2] text-white text-[9px] font-extrabold px-1.5 py-0.2 rounded tracking-wide uppercase flex items-center gap-0.5">
                    <Sparkles className="w-2.5 h-2.5" />
                    {msg.sender.botTag || 'APP'}
                  </span>
                )}

                <span className="text-[11px] text-[#949ba4]">{msg.timestamp}</span>

                {msg.pinned && (
                  <span className="flex items-center gap-1 text-[10px] text-amber-400 font-semibold bg-amber-500/10 px-1.5 py-0.5 rounded">
                    <Pin className="w-3 h-3" /> Đã ghim
                  </span>
                )}
              </div>

              {/* Main Text Content */}
              {msg.content && (
                <div className="text-[#dbdee1] text-sm leading-relaxed mt-1 break-words">
                  <Markdown
                    components={{
                      strong: ({ node, ...props }) => (
                        <strong
                          className="font-bold text-white bg-white/5 px-1 py-0.5 rounded"
                          {...props}
                        />
                      ),
                      code: ({ node, ...props }) => (
                        <code
                          className="bg-[#1e1f22] text-amber-300 font-mono text-xs px-1.5 py-0.5 rounded border border-[#3f4147]"
                          {...props}
                        />
                      ),
                      ol: ({ node, ...props }) => (
                        <ol className="list-decimal pl-5 my-2 space-y-1 text-[#dbdee1]" {...props} />
                      ),
                      ul: ({ node, ...props }) => (
                        <ul className="list-disc pl-5 my-1 space-y-0.5" {...props} />
                      ),
                      li: ({ node, ...props }) => (
                        <li className="text-[#dbdee1]" {...props} />
                      ),
                    }}
                  >
                    {msg.content}
                  </Markdown>
                </div>
              )}

              {/* Link Preview Embed (Matching Screenshot 3 Google Forms) */}
              {msg.linkPreview && (
                <div className="mt-2 bg-[#2b2d31] border-l-4 border-[#00a8fc] rounded-r-lg p-3 max-w-xl shadow-md flex items-center justify-between gap-3">
                  <div className="space-y-1 flex-1 min-w-0">
                    <span className="text-[10px] uppercase font-bold text-[#949ba4] block">
                      {msg.linkPreview.siteName || 'Google Docs'}
                    </span>
                    <a
                      href={msg.linkPreview.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-bold text-sm text-[#00a8fc] hover:underline block truncate"
                    >
                      {msg.linkPreview.title}
                    </a>
                    {msg.linkPreview.description && (
                      <p className="text-xs text-[#949ba4] line-clamp-2">
                        {msg.linkPreview.description}
                      </p>
                    )}
                  </div>
                  {msg.linkPreview.image && (
                    <img
                      src={msg.linkPreview.image}
                      alt="Form Preview"
                      className="w-16 h-16 rounded border border-[#3f4147] object-cover shrink-0"
                    />
                  )}
                </div>
              )}

              {/* Message Reactions */}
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

              {/* Rich Discord Embed Cards */}
              {msg.embeds && msg.embeds.length > 0 && (
                <div className="mt-2 space-y-2">
                  {msg.embeds.map((embed, eIdx) => (
                    <div
                      key={eIdx}
                      className="bg-[#2b2d31] border-l-4 rounded-r-lg p-3.5 max-w-2xl shadow-md border-[#3f4147]"
                      style={{ borderColor: embed.color || '#EAB308' }}
                    >
                      {embed.title && (
                        <h4 className="text-white font-bold text-sm mb-1.5 flex items-center gap-1.5">
                          {embed.title}
                        </h4>
                      )}

                      {embed.description && (
                        <div className="text-xs text-[#dbdee1] leading-relaxed whitespace-pre-line font-sans">
                          <Markdown
                            components={{
                              strong: ({ node, ...props }) => (
                                <strong className="font-bold text-amber-200" {...props} />
                              ),
                              code: ({ node, ...props }) => (
                                <code className="bg-[#1e1f22] text-amber-300 font-mono text-[11px] px-1 py-0.5 rounded" {...props} />
                              ),
                            }}
                          >
                            {embed.description}
                          </Markdown>
                        </div>
                      )}

                      {/* Embed Fields */}
                      {embed.fields && embed.fields.length > 0 && (
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-2 pt-2 border-t border-[#3f4147]">
                          {embed.fields.map((f, fIdx) => (
                            <div key={fIdx} className={f.inline ? 'col-span-1' : 'col-span-2'}>
                              <div className="text-[11px] font-bold text-amber-300 uppercase tracking-wider">
                                {f.name}
                              </div>
                              <div className="text-xs text-[#dbdee1] mt-0.5">
                                {f.value}
                              </div>
                            </div>
                          ))}
                        </div>
                      )}

                      {/* Interactive Action Buttons inside Embed */}
                      {embed.actionButtons && embed.actionButtons.length > 0 && (
                        <div className="flex flex-wrap gap-2 mt-3 pt-2 border-t border-[#3f4147]/60">
                          {embed.actionButtons.map((btn, bIdx) => (
                            <button
                              key={bIdx}
                              onClick={() => {
                                if (btn.command) {
                                  onExecuteCommand(btn.command);
                                }
                              }}
                              className="px-3 py-1.5 bg-[#4e5058] hover:bg-[#5865F2] text-white text-xs font-semibold rounded-md transition-all flex items-center gap-1.5 shadow active:scale-95 cursor-pointer"
                            >
                              <Send className="w-3 h-3 text-amber-300" />
                              <span>{btn.label}</span>
                            </button>
                          ))}
                        </div>
                      )}

                      {embed.footer && (
                        <div className="mt-2 text-[10px] text-[#949ba4] font-medium border-t border-[#3f4147]/40 pt-1">
                          {embed.footer}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Quick Hover Message Actions */}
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
      })}

      {/* Typing Indicator */}
      {isBotTyping && (
        <div className="flex items-center gap-2 p-2 bg-[#2b2d31]/80 rounded-lg text-xs text-amber-300 border border-amber-500/20 w-fit animate-pulse">
          <div className="w-2 h-2 bg-amber-400 rounded-full animate-bounce" />
          <div className="w-2 h-2 bg-amber-400 rounded-full animate-bounce delay-100" />
          <div className="w-2 h-2 bg-amber-400 rounded-full animate-bounce delay-200" />
          <span className="font-semibold ml-1">Trợ lý Kute đang trả lời...</span>
        </div>
      )}

      <div ref={chatBottomRef} />
    </div>
  );
};
