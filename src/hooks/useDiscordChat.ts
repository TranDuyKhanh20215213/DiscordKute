import { useState } from 'react';
import { ChatMessage, DiscordEmbed, DiscordUser } from '../types';
import { INITIAL_CHAT_MESSAGES, CHUNG_CHAT_MESSAGES, SLASH_COMMANDS } from '../data/discordData';

export function useDiscordChat(selectedChannelId: string) {
  const [channelMessages, setChannelMessages] = useState<Record<string, ChatMessage[]>>({
    'go-commands': INITIAL_CHAT_MESSAGES,
    'chung': CHUNG_CHAT_MESSAGES,
  });
  const [isBotTyping, setIsBotTyping] = useState(false);

  const currentMessages = channelMessages[selectedChannelId] || INITIAL_CHAT_MESSAGES;

  const getCurrentTimeFormatted = () => {
    const now = new Date();
    const hours = now.getHours();
    const minutes = now.getMinutes().toString().padStart(2, '0');
    const ampm = hours >= 12 ? 'CH' : 'SA';
    const formattedHours = hours % 12 || 12;
    return `Hôm nay lúc ${formattedHours}:${minutes} ${ampm}`;
  };

  const handleSendMessage = async (userText: string, currentUser: DiscordUser) => {
    const userMessage: ChatMessage = {
      id: `msg-${Date.now()}`,
      sender: currentUser,
      content: userText,
      timestamp: getCurrentTimeFormatted(),
    };

    setChannelMessages((prev) => ({
      ...prev,
      [selectedChannelId]: [...(prev[selectedChannelId] || []), userMessage],
    }));

    // Check if message mentions @Trợ lý Kute
    const mentionsBotRegex = /@[\s]*(Trợ\s*lý\s*Kute|Kute)/i;
    const mentionsBot = mentionsBotRegex.test(userText);

    // If message doesn't mention bot, just display as normal channel chat
    if (!mentionsBot) {
      return;
    }

    // Only proceed with bot reply if message mentions the bot
    setIsBotTyping(true);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: userText,
          messages: [...currentMessages, userMessage].map((m) => ({
            role: m.sender.isBot ? 'assistant' : 'user',
            content: m.content,
          })),
        }),
      });

      const data = await res.json();
      const botReply: ChatMessage = {
        id: `bot-${Date.now()}`,
        sender: {
          id: 'u-kute',
          name: 'Trợ lý Kute APP',
          avatar: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=150&auto=format&fit=crop&q=80',
          isBot: true,
        },
        content: data.text || 'Chào bạn! Trợ lý Kute luôn sẵn sàng hỗ trợ các thành viên AI20K.',
        timestamp: getCurrentTimeFormatted(),
        embeds: data.embeds,
      };

      setChannelMessages((prev) => ({
        ...prev,
        [selectedChannelId]: [...(prev[selectedChannelId] || []), botReply],
      }));
    } catch (err) {
      console.error('Error fetching bot reply:', err);
    } finally {
      setIsBotTyping(false);
    }
  };

  const handleExecuteCommand = async (commandName: string, currentUser: DiscordUser) => {
    const userCmdMsg: ChatMessage = {
      id: `cmd-user-${Date.now()}`,
      sender: currentUser,
      content: `/${commandName}`,
      timestamp: getCurrentTimeFormatted(),
      commandUsed: commandName,
    };

    setChannelMessages((prev) => ({
      ...prev,
      [selectedChannelId]: [...(prev[selectedChannelId] || []), userCmdMsg],
    }));
    setIsBotTyping(true);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ command: commandName }),
      });

      const data = await res.json();
      const botReplyMsg: ChatMessage = {
        id: `cmd-bot-${Date.now()}`,
        sender: {
          id: 'u-kute',
          name: 'Trợ lý Kute APP',
          avatar: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=150&auto=format&fit=crop&q=80',
          isBot: true,
        },
        content: data.text || `Đã thực hiện thành công lệnh /${commandName}!`,
        timestamp: getCurrentTimeFormatted(),
        embeds: data.embeds,
      };

      setChannelMessages((prev) => ({
        ...prev,
        [selectedChannelId]: [...(prev[selectedChannelId] || []), botReplyMsg],
      }));
    } catch (err) {
      console.error('Error executing command:', err);
    } finally {
      setIsBotTyping(false);
    }
  };

  const handlePinMessage = (messageId: string) => {
    setChannelMessages((prev) => ({
      ...prev,
      [selectedChannelId]: (prev[selectedChannelId] || []).map((m) =>
        m.id === messageId ? { ...m, pinned: !m.pinned } : m
      ),
    }));
  };

  return {
    currentMessages,
    isBotTyping,
    handleSendMessage,
    handleExecuteCommand,
    handlePinMessage,
  };
}
