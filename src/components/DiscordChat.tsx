import React, { useRef, useEffect, useState } from 'react';
import { ChatMessage, DiscordUser } from '../types';
import { ChatMessageItem } from './chat/ChatMessageItem';

interface DiscordChatProps {
  channelName?: string;
  messages: ChatMessage[];
  isBotTyping: boolean;
  onExecuteCommand: (command: string) => void;
  onPinMessage: (id: string) => void;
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
  const [showUnreadBanner, setShowUnreadBanner] = useState(true);

  useEffect(() => {
    chatBottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isBotTyping]);

  return (
    <div className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-thin scrollbar-thumb-[#1a1b1e] bg-[#313338]">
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

      {/* Welcome Banner */}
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
            để xem danh sách câu hỏi và chức năng hỗ trợ từ AI20K Build Phase!
          </p>
        </div>
      </div>

      {messages.map((msg, idx) => (
        <ChatMessageItem
          key={msg.id || idx}
          msg={msg}
          onExecuteCommand={onExecuteCommand}
          onPinMessage={onPinMessage}
          onUserClick={onUserClick}
        />
      ))}

      {isBotTyping && (
        <div className="flex items-center gap-2 text-xs text-amber-400 font-medium pl-2 italic animate-pulse">
          <span>🤖 Trợ lý Kute đang tra cứu RAG & suy nghĩ trả lời...</span>
        </div>
      )}

      <div ref={chatBottomRef} />
    </div>
  );
};
