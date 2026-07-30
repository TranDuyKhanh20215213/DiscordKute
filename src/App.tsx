import React, { useState } from 'react';
import { SidebarGuilds } from './components/SidebarGuilds';
import { SidebarChannels } from './components/SidebarChannels';
import { SidebarMembers } from './components/SidebarMembers';
import { DiscordHeader } from './components/DiscordHeader';
import { DiscordChat } from './components/DiscordChat';
import { DiscordInput } from './components/DiscordInput';
import { DiscordForumView } from './components/DiscordForumView';
import { SlashCommandMenu } from './components/SlashCommandMenu';
import { MemberProfileModal } from './components/MemberProfileModal';
import { PinsModal } from './components/PinsModal';

import {
  CHANNELS,
  CURRENT_USER,
  DISCORD_MEMBERS,
  INITIAL_CHAT_MESSAGES,
  SLASH_COMMANDS,
  FORUM_POSTS_CHIA_SE,
  FORUM_TAGS_CHIA_SE,
  FORUM_POSTS_HOI_DAP,
  FORUM_TAGS_HOI_DAP,
  CHUNG_CHAT_MESSAGES,
} from './data/discordData';
import { ChatMessage, DiscordEmbed, DiscordUser, SlashCommand } from './types';

export default function App() {
  const [activeGuild, setActiveGuild] = useState('ai20k');
  const [selectedChannelId, setSelectedChannelId] = useState('go-commands');
  const [channelMessages, setChannelMessages] = useState<Record<string, ChatMessage[]>>({
    'go-commands': INITIAL_CHAT_MESSAGES,
    'chung': CHUNG_CHAT_MESSAGES,
  });
  const [isBotTyping, setIsBotTyping] = useState(false);
  const [showMemberList, setShowMemberList] = useState(true);
  const [showSlashMenu, setShowSlashMenu] = useState(false);
  const [selectedUser, setSelectedUser] = useState<DiscordUser | null>(null);
  const [showPinsModal, setShowPinsModal] = useState(false);

  const activeChannel =
    CHANNELS.find((c) => c.id === selectedChannelId) || CHANNELS[0];

  const currentMessages = channelMessages[selectedChannelId] || INITIAL_CHAT_MESSAGES;

  // Helper to format current time string like "Hôm nay lúc 4:10 CH"
  const getCurrentTimeFormatted = () => {
    const now = new Date();
    const hours = now.getHours();
    const minutes = now.getMinutes().toString().padStart(2, '0');
    const ampm = hours >= 12 ? 'CH' : 'SÁNG';
    const displayHours = hours % 12 || 12;
    return `Hôm nay lúc ${displayHours}:${minutes} ${ampm}`;
  };

  // Send standard chat message
  const handleSendMessage = async (text: string) => {
    const newMsgId = `msg-${Date.now()}`;
    const userMessage: ChatMessage = {
      id: newMsgId,
      sender: {
        id: CURRENT_USER.id,
        name: CURRENT_USER.name,
        avatar: CURRENT_USER.avatar,
      },
      content: text,
      timestamp: getCurrentTimeFormatted(),
    };

    setChannelMessages((prev) => ({
      ...prev,
      [selectedChannelId]: [...(prev[selectedChannelId] || []), userMessage],
    }));
    setIsBotTyping(true);

    try {
      // Call Express server API for Trợ lý Kute AI response
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: [...currentMessages, userMessage].map((m) => ({
            role: m.sender.isBot ? 'assistant' : 'user',
            content: m.content,
          })),
        }),
      });

      const data = await res.json();
      const replyText = data.text || 'Trợ lý Kute đã nhận được câu hỏi!';

      const botReply: ChatMessage = {
        id: `msg-bot-${Date.now()}`,
        sender: {
          id: 'tro-ly-kute',
          name: 'Trợ lý Kute',
          avatar: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=150&auto=format&fit=crop&q=80',
          isBot: true,
          botTag: 'APP',
        },
        replyToMessage: {
          user: CURRENT_USER.name,
          content: text,
        },
        content: replyText,
        timestamp: getCurrentTimeFormatted(),
        embeds: [
          {
            color: '#EAB308',
            footer: 'Trợ lý Kute — AI Chatbot 24/7 AI20K Build Phase',
            actionButtons: [
              { label: '📝 Báo Cáo Daily', command: 'daily' },
              { label: '🏆 Xem Rank XP', command: 'rank' },
              { label: '🎓 Trạng Thái Gate', command: 'gate status' },
            ],
          },
        ],
      };

      setChannelMessages((prev) => ({
        ...prev,
        [selectedChannelId]: [...(prev[selectedChannelId] || []), botReply],
      }));
    } catch (err) {
      console.error('Error fetching bot reply:', err);
      // Fallback bot response
      const fallbackBotReply: ChatMessage = {
        id: `msg-bot-err-${Date.now()}`,
        sender: {
          id: 'tro-ly-kute',
          name: 'Trợ lý Kute',
          avatar: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=150&auto=format&fit=crop&q=80',
          isBot: true,
          botTag: 'APP',
        },
        content: 'Chào bạn! Trợ lý Kute luôn sẵn sàng hỗ trợ các thành viên AI20K. Hãy sử dụng các lệnh `/daily`, `/rank`, `/gate status` hoặc `/ticket create` nhé! ✨',
        timestamp: getCurrentTimeFormatted(),
      };
      setChannelMessages((prev) => ({
        ...prev,
        [selectedChannelId]: [...(prev[selectedChannelId] || []), fallbackBotReply],
      }));
    } finally {
      setIsBotTyping(false);
    }
  };

  // Execute slash command directly e.g. /lichhoc
  const handleExecuteCommand = async (commandName: string) => {
    setShowSlashMenu(false);
    const cmdObj = SLASH_COMMANDS.find(
      (c) => c.command.toLowerCase() === commandName.toLowerCase()
    );

    const userCmdMsg: ChatMessage = {
      id: `cmd-msg-${Date.now()}`,
      sender: {
        id: CURRENT_USER.id,
        name: CURRENT_USER.name,
        avatar: CURRENT_USER.avatar,
      },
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
        body: JSON.stringify({
          command: commandName,
          prompt: cmdObj?.examplePrompt,
        }),
      });

      const data = await res.json();
      const replyText = data.text;

      let embedData: DiscordEmbed = {
        color: '#EAB308',
        title: `🤖 Kết quả lệnh Slash: /${commandName}`,
        description: replyText,
        footer: 'Gõ / để xem danh sách câu hỏi hỗ trợ tiếp theo | AI20K Build Phase',
        actionButtons: [
          { label: '📝 Báo Cáo Daily', command: 'daily' },
          { label: '🏆 Xem Thứ Hạng', command: 'rank' },
          { label: '🎓 Quản Lý Gate', command: 'gate status' },
        ],
      };

      const botReplyMsg: ChatMessage = {
        id: `bot-cmd-reply-${Date.now()}`,
        sender: {
          id: 'tro-ly-kute',
          name: 'Trợ lý Kute',
          avatar: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=150&auto=format&fit=crop&q=80',
          isBot: true,
          botTag: 'APP',
        },
        content: `**Trợ lý Kute** vừa phản hồi lệnh \`/${commandName}\`:`,
        timestamp: getCurrentTimeFormatted(),
        embeds: [embedData],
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

  const handleSelectSlashCommand = (cmd: SlashCommand) => {
    handleExecuteCommand(cmd.command);
  };

  const handlePinMessage = (messageId: string) => {
    setChannelMessages((prev) => ({
      ...prev,
      [selectedChannelId]: (prev[selectedChannelId] || []).map((m) =>
        m.id === messageId ? { ...m, pinned: !m.pinned } : m
      ),
    }));
  };

  const handleMentionUser = (userName: string) => {
    handleSendMessage(`@${userName} `);
  };

  return (
    <div className="flex h-screen w-screen bg-[#313338] text-gray-200 font-sans overflow-hidden select-none">
      {/* 1. Left Guilds Bar */}
      <SidebarGuilds
        activeGuild={activeGuild}
        onSelectGuild={(id) => setActiveGuild(id)}
      />

      {/* 2. Channels Sidebar */}
      <SidebarChannels
        channels={CHANNELS}
        selectedChannelId={selectedChannelId}
        onSelectChannel={(id) => setSelectedChannelId(id)}
        currentUser={CURRENT_USER}
      />

      {/* 3. Main Chat View or Forum View */}
      <div className="flex-1 flex flex-col h-full min-w-0 bg-[#313338] relative">
        <DiscordHeader
          channel={activeChannel}
          showMemberList={showMemberList}
          onToggleMemberList={() => setShowMemberList(!showMemberList)}
          onOpenPins={() => setShowPinsModal(true)}
          pinnedCount={currentMessages.filter((m) => m.pinned).length}
        />

        {activeChannel.type === 'forum' ? (
          <DiscordForumView
            channelName={activeChannel.name}
            posts={
              activeChannel.id === 'hoi-dap'
                ? FORUM_POSTS_HOI_DAP
                : FORUM_POSTS_CHIA_SE
            }
            tags={
              activeChannel.id === 'hoi-dap'
                ? FORUM_TAGS_HOI_DAP
                : FORUM_TAGS_CHIA_SE
            }
            isQnaChannel={activeChannel.id === 'hoi-dap'}
          />
        ) : (
          <>
            <DiscordChat
              channelName={activeChannel.name}
              messages={currentMessages}
              isBotTyping={isBotTyping}
              onExecuteCommand={handleExecuteCommand}
              onPinMessage={handlePinMessage}
              onUserClick={(u) => setSelectedUser(u)}
            />

            <DiscordInput
              onSendMessage={handleSendMessage}
              onExecuteCommand={handleExecuteCommand}
              commands={SLASH_COMMANDS}
              channelName={activeChannel.name}
              showSlashMenu={showSlashMenu}
              setShowSlashMenu={setShowSlashMenu}
            />
          </>
        )}

        {/* Slash Command Overlay Menu */}
        {showSlashMenu && (
          <SlashCommandMenu
            commands={SLASH_COMMANDS}
            onSelectCommand={handleSelectSlashCommand}
            onClose={() => setShowSlashMenu(false)}
          />
        )}
      </div>

      {/* 4. Right Online Members List */}
      {showMemberList && (
        <SidebarMembers
          members={DISCORD_MEMBERS}
          onSelectUser={(user) => setSelectedUser(user)}
        />
      )}

      {/* Modals */}
      {selectedUser && (
        <MemberProfileModal
          user={selectedUser}
          onClose={() => setSelectedUser(null)}
          onMentionUser={handleMentionUser}
        />
      )}

      {showPinsModal && (
        <PinsModal
          messages={currentMessages}
          onClose={() => setShowPinsModal(false)}
        />
      )}
    </div>
  );
}
