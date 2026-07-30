import React, { useState } from 'react';
import { SidebarGuilds } from './components/SidebarGuilds';
import { SidebarChannels } from './components/SidebarChannels';
import { DiscordHeader } from './components/DiscordHeader';
import { DiscordChat } from './components/DiscordChat';
import { DiscordForumView } from './components/DiscordForumView';
import { DiscordInput } from './components/DiscordInput';
import { SidebarMembers } from './components/SidebarMembers';
import { PinsModal } from './components/PinsModal';
import { MemberProfileModal } from './components/MemberProfileModal';

import {
  CHANNELS,
  DISCORD_MEMBERS,
  CURRENT_USER,
  FORUM_POSTS_CHIA_SE,
  FORUM_TAGS_CHIA_SE,
  FORUM_POSTS_HOI_DAP,
  FORUM_TAGS_HOI_DAP,
  SLASH_COMMANDS,
} from './data/discordData';
import { useDiscordChat } from './hooks/useDiscordChat';
import { DiscordUser, Channel } from './types';

export function App() {
  const [activeGuild, setActiveGuild] = useState('ai20k');
  const [selectedChannelId, setSelectedChannelId] = useState('go-commands');
  const [showPinsModal, setShowPinsModal] = useState(false);
  const [showMembersSidebar, setShowMembersSidebar] = useState(true);
  const [selectedUser, setSelectedUser] = useState<DiscordUser | null>(null);
  const [showSlashMenu, setShowSlashMenu] = useState(false);

  const {
    currentMessages,
    isBotTyping,
    handleSendMessage,
    handleExecuteCommand,
    handlePinMessage,
  } = useDiscordChat(selectedChannelId);

  // Flatten channels for SidebarChannels
  const allChannels: Channel[] = CHANNELS.flatMap((cat) =>
    cat.channels.map((c) => ({
      id: c.id,
      name: c.name,
      category: cat.name,
      type: (c.type as any) || 'text',
      topic: c.topic,
    }))
  );

  const currentChannel: Channel = allChannels.find(
    (c) => c.id === selectedChannelId
  ) || {
    id: selectedChannelId,
    name: selectedChannelId,
    category: 'CHANNELS',
    type: 'text',
    topic: 'Kênh thảo luận Discord AI20K Build Phase.',
  };

  const isForumChiaSe = selectedChannelId === 'chia-se';
  const isForumHoiDap = selectedChannelId === 'hoi-dap';
  const isForumView = isForumChiaSe || isForumHoiDap;

  const pinnedMessages = currentMessages.filter((m) => m.pinned);

  return (
    <div className="flex h-screen w-screen bg-[#1e1f22] text-[#dbdee1] overflow-hidden font-sans select-none">
      {/* Guilds Sidebar */}
      <SidebarGuilds
        activeGuild={activeGuild}
        onSelectGuild={(id) => setActiveGuild(id)}
      />

      {/* Channels Sidebar */}
      <SidebarChannels
        channels={allChannels}
        selectedChannelId={selectedChannelId}
        onSelectChannel={(id) => setSelectedChannelId(id)}
        currentUser={CURRENT_USER}
      />

      {/* Main Container */}
      <div className="flex-1 flex flex-col min-w-0 bg-[#313338]">
        {/* Header */}
        <DiscordHeader
          channel={currentChannel}
          showMemberList={showMembersSidebar}
          onToggleMemberList={() => setShowMembersSidebar((prev) => !prev)}
          onOpenPins={() => setShowPinsModal(true)}
          pinnedCount={pinnedMessages.length}
        />

        {/* Content Area */}
        <div className="flex-1 flex min-h-0 relative">
          <div className="flex-1 flex flex-col min-w-0">
            {isForumChiaSe && (
              <DiscordForumView
                channelName="chia-sẻ"
                posts={FORUM_POSTS_CHIA_SE}
                tags={FORUM_TAGS_CHIA_SE}
              />
            )}

            {isForumHoiDap && (
              <DiscordForumView
                channelName="hỏi-đáp"
                posts={FORUM_POSTS_HOI_DAP}
                tags={FORUM_TAGS_HOI_DAP}
                isQnaChannel
              />
            )}

            {!isForumView && (
              <>
                <DiscordChat
                  channelName={currentChannel.name}
                  messages={currentMessages}
                  isBotTyping={isBotTyping}
                  onExecuteCommand={(cmd) => handleExecuteCommand(cmd, CURRENT_USER)}
                  onPinMessage={handlePinMessage}
                  onUserClick={(user) => setSelectedUser(user)}
                />

                <DiscordInput
                  channelName={currentChannel.name}
                  commands={SLASH_COMMANDS}
                  showSlashMenu={showSlashMenu}
                  setShowSlashMenu={setShowSlashMenu}
                  members={DISCORD_MEMBERS}
                  onSendMessage={(txt) => handleSendMessage(txt, CURRENT_USER)}
                  onExecuteCommand={(cmd) => handleExecuteCommand(cmd, CURRENT_USER)}
                />
              </>
            )}
          </div>

          {/* Members Sidebar */}
          {showMembersSidebar && (
            <SidebarMembers
              members={DISCORD_MEMBERS}
              onSelectUser={(user) => setSelectedUser(user)}
            />
          )}
        </div>
      </div>

      {/* Modals */}
      {showPinsModal && (
        <PinsModal
          messages={pinnedMessages}
          onClose={() => setShowPinsModal(false)}
        />
      )}

      {selectedUser && (
        <MemberProfileModal
          user={selectedUser}
          onClose={() => setSelectedUser(null)}
          onMentionUser={(name) => {
            setSelectedUser(null);
          }}
        />
      )}
    </div>
  );
}

export default App;
