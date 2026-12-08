import React from 'react';
import {
  ArrowLeft,
  Home,
  MessageCircle,
  PlusSquare,
  Search,
  Sparkles,
  User,
} from 'lucide-react';
import { useTemuKampus } from '../context/TemuKampusContext';
import { AppTab } from '../types/temuKampus';
import { getTotalUnreadMessages } from '../utils/temuKampusLogic';
import { AnimatedFooter } from './AnimatedFooter';
import { ChatView } from './ChatView';
import { FeedView } from './FeedView';
import { ItemDetailSheet } from './ItemDetailSheet';
import { ProfileView } from './ProfileView';
import { ReportFormView } from './ReportFormView';
import { SearchFilterView } from './SearchFilterView';
import { TemuKampusLogo } from './TemuKampusLogo';

const APP_TABS: Array<{ id: AppTab; label: string; Icon: React.FC<{ className?: string }> }> = [
  { id: 'feed', label: 'Beranda', Icon: Home },
  { id: 'search', label: 'Cari', Icon: Search },
  { id: 'report', label: 'Lapor', Icon: PlusSquare },
  { id: 'chat', label: 'Chat', Icon: MessageCircle },
  { id: 'profile', label: 'Profil', Icon: User },
];

export const AppShell: React.FC = () => {
  const {
    activeTab,
    setActiveTab,
    setViewMode,
    chats,
    activeChatId,
    islandNotification,
    dismissIslandNotification,
    openChatThread,
  } = useTemuKampus();

  const totalUnread = getTotalUnreadMessages(chats);
  const activeTabIdx = Math.max(
    0,
    APP_TABS.findIndex((t) => t.id === activeTab)
  );

  const handleIslandClick = () => {
    if (islandNotification?.chatId) {
      openChatThread(islandNotification.chatId);
    }
    dismissIslandNotification();
  };

  return (
    <div className="min-h-screen flex flex-col aurora-mesh text-[#0F172A]">
      {/* Desktop Top Utility Bar above iPhone Showcase */}
      <header className="hidden md:flex items-center justify-between max-w-6xl w-full mx-auto px-8 pt-6 pb-2">
        <div className="flex items-center gap-3">
          <TemuKampusLogo size={36} />
          <div>
            <span className="font-display text-base font-extrabold text-[#163A2C]">
              TemuKampus
            </span>
            <p className="text-[11px] text-slate-600">
              Hilang Dicari, Ditemukan Kembali
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setViewMode('landing')}
          className="liquid-glass-button px-4 py-2 rounded-2xl text-xs font-semibold text-[#163A2C] inline-flex items-center gap-1.5"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Kembali ke Landing Page</span>
        </button>
      </header>

      {/* Main App Stage: Centered Modern iPhone Frame on Desktop, Native Fullscreen on Mobile */}
      <main className="flex-1 flex items-center justify-center md:py-6 md:px-4">
        <div
          className="relative w-full min-h-screen md:min-h-0 md:max-w-[430px] md:h-[810px] md:rounded-[3rem] bg-[#FFFDF7]/85 md:border-[8px] md:border-[#0F172A] md:shadow-[0_28px_70px_-18px_rgba(15,23,42,0.35)] overflow-hidden flex flex-col aurora-mesh"
        >
          {/* Dynamic Island (Desktop iPhone Frame + Mobile Floating Pill Notification) */}
          <div className="sticky top-0 z-40 pt-2.5 pb-1.5 px-4 flex justify-center pointer-events-none shrink-0">
            {islandNotification ? (
              <button
                type="button"
                onClick={handleIslandClick}
                className="pointer-events-auto max-w-[360px] w-full rounded-[1.75rem] bg-[#0F172A] text-[#FFFDF7] px-4 py-2.5 shadow-xl flex items-center gap-3 text-left transition-all duration-300"
              >
                <div
                  className={`w-7 h-7 rounded-xl flex items-center justify-center shrink-0 ${
                    islandNotification.tone === 'mint'
                      ? 'bg-[#B9DCC5] text-[#163A2C]'
                      : islandNotification.tone === 'amber'
                      ? 'bg-[#FFE3A3] text-[#5C3D00]'
                      : 'bg-[#A9C7E8] text-[#0F2942]'
                  }`}
                >
                  <Sparkles className="w-3.5 h-3.5" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-[11px] font-bold truncate">
                    {islandNotification.title}
                  </p>
                  <p className="text-[10px] text-slate-300 truncate">
                    {islandNotification.subtitle}
                  </p>
                </div>
              </button>
            ) : (
              <div
                aria-hidden="true"
                className="hidden md:flex items-center justify-between w-28 h-7 rounded-full bg-[#0F172A] px-3 shadow-inner"
              >
                <span className="w-2 h-2 rounded-full bg-slate-700" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#163A2C] ring-1 ring-white/15" />
              </div>
            )}
          </div>

          {/* Scrollable Active Screen */}
          <div
            className={`flex-1 relative ${
              activeTab === 'chat' && activeChatId
                ? 'overflow-hidden'
                : 'overflow-y-auto ios-scroll'
            }`}
          >
            {activeTab === 'feed' && <FeedView />}
            {activeTab === 'search' && <SearchFilterView />}
            {activeTab === 'report' && <ReportFormView />}
            {activeTab === 'chat' && <ChatView />}
            {activeTab === 'profile' && <ProfileView />}
          </div>

          {/* Floating Liquid Glass Bottom Tab Bar with Sliding Pill */}
          <nav
            aria-label="Navigasi Aplikasi"
            className="fixed bottom-3 left-3 right-3 md:absolute md:bottom-4 z-30 rounded-[1.75rem] liquid-glass p-1.5 shadow-xl"
          >
            <div className="relative grid grid-cols-5 items-center">
              <div
                style={{
                  transform: `translateX(${activeTabIdx * 100}%)`,
                }}
                className="absolute top-0 bottom-0 left-0 w-1/5 rounded-2xl bg-[#163A2C] shadow-md transition-transform duration-300 ease-out pointer-events-none"
              />
              {APP_TABS.map(({ id, label, Icon }) => {
                const isActive = activeTab === id;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setActiveTab(id)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`relative z-10 py-2 flex flex-col items-center justify-center gap-0.5 rounded-2xl transition-colors min-h-[46px] ${
                      isActive ? 'text-[#FFFDF7]' : 'text-slate-600 hover:text-[#0F172A]'
                    }`}
                  >
                    <div className="relative">
                      <Icon className="w-4 h-4" />
                      {id === 'chat' && totalUnread > 0 && (
                        <span className="absolute -top-1.5 -right-2.5 min-w-[16px] h-4 px-1 rounded-full bg-[#FFE3A3] text-[#5C3D00] text-[9px] font-extrabold flex items-center justify-center tabular-nums">
                          {totalUnread}
                        </span>
                      )}
                    </div>
                    <span className="text-[10px] font-semibold tracking-tight">
                      {label}
                    </span>
                  </button>
                );
              })}
            </div>
          </nav>

          {/* iPhone Home Indicator Bar (Desktop Frame Only) */}
          <div
            aria-hidden="true"
            className="hidden md:flex justify-center pb-1.5 pt-0.5 shrink-0"
          >
            <div className="w-32 h-1 rounded-full bg-slate-900/25" />
          </div>

          {/* Bottom Sheet Detail Barang inside Frame */}
          <ItemDetailSheet />
        </div>
      </main>

      {/* Consistent Animated Footer across Inside Pages */}
      <div className="hidden md:block mt-8">
        <AnimatedFooter
          onNavigateSection={() => {
            setViewMode('landing');
          }}
        />
      </div>
    </div>
  );
};
