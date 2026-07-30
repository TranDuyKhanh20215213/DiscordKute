import React from 'react';
import { ChatMessage } from '../types';
import { X, Pin, Sparkles } from 'lucide-react';
import Markdown from 'react-markdown';

interface PinsModalProps {
  messages: ChatMessage[];
  onClose: () => void;
}

export const PinsModal: React.FC<PinsModalProps> = ({ messages, onClose }) => {
  const pinnedMessages = messages.filter((m) => m.pinned || m.embeds?.length);

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center z-50 p-4 animate-in fade-in duration-200">
      <div className="w-full max-w-lg bg-[#2b2d31] border border-[#3f4147] rounded-xl shadow-2xl overflow-hidden flex flex-col max-h-[80vh]">
        {/* Header */}
        <div className="p-4 bg-[#1e1f22] border-b border-[#3f4147] flex items-center justify-between">
          <div className="flex items-center gap-2 text-white font-bold text-sm">
            <Pin className="w-4 h-4 text-amber-400" />
            <span>Tin nhắn đã ghim — AI20K Build Phase</span>
          </div>
          <button
            onClick={onClose}
            className="p-1 hover:bg-[#35373c] text-[#949ba4] hover:text-white rounded"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* List of Pinned Messages */}
        <div className="p-4 overflow-y-auto space-y-3 flex-1 scrollbar-thin scrollbar-thumb-[#1a1b1e]">
          {pinnedMessages.length > 0 ? (
            pinnedMessages.map((msg) => (
              <div key={msg.id} className="p-3 bg-[#1e1f22] rounded-lg border border-[#3f4147] space-y-1.5">
                <div className="flex items-center gap-2">
                  <img src={msg.sender.avatar} alt={msg.sender.name} className="w-6 h-6 rounded-full object-cover" />
                  <span className="font-bold text-xs text-amber-300">{msg.sender.name}</span>
                  {msg.sender.isBot && (
                    <span className="bg-[#5865F2] text-white text-[8px] font-extrabold px-1 py-0.2 rounded">APP</span>
                  )}
                  <span className="text-[10px] text-[#949ba4]">{msg.timestamp}</span>
                </div>

                <div className="text-xs text-[#dbdee1]">
                  <Markdown>{msg.content}</Markdown>
                </div>

                {msg.embeds && msg.embeds.map((e, idx) => (
                  <div key={idx} className="p-2 bg-[#2b2d31] border-l-2 border-amber-400 text-xs text-[#dbdee1] rounded-r mt-1">
                    {e.description}
                  </div>
                ))}
              </div>
            ))
          ) : (
            <div className="text-center py-8 text-xs text-[#949ba4]">
              Chưa có tin nhắn nào được ghim trong kênh này.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
