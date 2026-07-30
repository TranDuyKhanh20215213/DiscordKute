import React from 'react';
import { Send } from 'lucide-react';
import { DiscordEmbed } from '../../types';

interface DiscordEmbedCardProps {
  embed: DiscordEmbed;
  onExecuteCommand: (command: string) => void;
}

export const DiscordEmbedCard: React.FC<DiscordEmbedCardProps> = ({
  embed,
  onExecuteCommand,
}) => {
  return (
    <div
      className="bg-[#2b2d31] border-l-4 rounded-r-lg p-3.5 max-w-2xl shadow-md border-[#3f4147]"
      style={{ borderColor: embed.color || '#EAB308' }}
    >
      {embed.title && (
        <h4 className="text-white text-sm font-bold mb-1">{embed.title}</h4>
      )}

      {embed.description && (
        <p className="text-[#dbdee1] text-xs leading-relaxed whitespace-pre-wrap mb-2">
          {embed.description}
        </p>
      )}

      {embed.fields && embed.fields.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 my-2">
          {embed.fields.map((field, fIdx) => (
            <div key={fIdx} className="bg-[#1e1f22] p-2 rounded border border-[#3f4147]">
              <span className="text-[11px] font-bold text-[#949ba4] block uppercase">
                {field.name}
              </span>
              <span className="text-xs text-[#dbdee1] font-medium">
                {field.value}
              </span>
            </div>
          ))}
        </div>
      )}

      {embed.buttons && embed.buttons.length > 0 && (
        <div className="flex flex-wrap items-center gap-2 mt-3 pt-2 border-t border-[#3f4147]/60">
          {embed.buttons.map((btn, bIdx) => (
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
    </div>
  );
};
