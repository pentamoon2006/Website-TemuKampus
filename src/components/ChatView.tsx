import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  Check,
  CheckCheck,
  ExternalLink,
  ImagePlus,
  Instagram,
  MapPin,
  Send,
  ShieldCheck,
  Sparkles,
  User,
  X,
} from 'lucide-react';
import { useTemuKampus } from '../context/TemuKampusContext';
import { getInstagramProfileUrl } from '../utils/temuKampusLogic';

const QUICK_REPLIES = [
  'Masih ada kak?',
  'Bisa ketemuan di Pos SFD?',
  'Saya kirim foto bukti',
  'Terima kasih banyak!',
];

export const ChatView: React.FC = () => {
  const {
    chats,
    activeChatId,
    setActiveChatId,
    openChatThread,
    sendMessage,
    typingChatId,
    currentUser,
  } = useTemuKampus();

  const [channelTab, setChannelTab] = useState<'user' | 'admin'>('user');
  const [draft, setDraft] = useState('');
  const [pendingAttachment, setPendingAttachment] = useState<{
    url: string;
    label: string;
  } | null>(null);
  const messagesContainerRef = useRef<HTMLDivElement | null>(null);

  const activeThread = chats.find((c) => c.id === activeChatId) ?? null;

  useEffect(() => {
    const el = messagesContainerRef.current;
    if (el) {
      el.scrollTop = el.scrollHeight;
    }
  }, [activeThread?.messages.length, typingChatId]);

  const handleAttachmentUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setPendingAttachment({ url: reader.result, label: file.name });
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSend = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!activeThread) return;
    if (!draft.trim() && !pendingAttachment) return;
    sendMessage(activeThread.id, draft, pendingAttachment ?? undefined);
    setDraft('');
    setPendingAttachment(null);
  };

  // CHAT ROOM VIEW
  if (activeThread) {
    const igUrl = activeThread.participantInstagram
      ? getInstagramProfileUrl(activeThread.participantInstagram)
      : null;

    const autoStarter = activeThread.itemTitle
      ? `Halo ${activeThread.participantName.split(' ')[0]}, apakah benar kamu menemukan ${activeThread.itemTitle} di ${activeThread.itemLocation || 'kampus UNJ'}?`
      : null;

    return (
      <div className="flex flex-col h-full pb-[82px]">
        {/* Chat Room Header */}
        <div className="px-4 py-3 border-b border-slate-900/10 bg-[#FFFDF7]/85 backdrop-blur-xl flex items-center justify-between gap-2 shrink-0">
          <div className="flex items-center gap-2.5 min-w-0">
            <button
              type="button"
              onClick={() => setActiveChatId(null)}
              aria-label="Kembali ke daftar chat"
              className="w-9 h-9 rounded-2xl liquid-glass-button flex items-center justify-center text-[#0F172A] shrink-0"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <div className="w-9 h-9 rounded-2xl bg-[#163A2C] text-[#FFFDF7] flex items-center justify-center shrink-0">
              {activeThread.channelType === 'admin' ? (
                <ShieldCheck className="w-4 h-4 text-[#B9DCC5]" />
              ) : (
                <User className="w-4 h-4" />
              )}
            </div>
            <div className="min-w-0">
              <h2 className="font-display text-xs font-bold text-[#0F172A] truncate">
                {activeThread.participantName}
              </h2>
              <p className="text-[11px] text-slate-600 truncate">
                {typingChatId === activeThread.id
                  ? 'Sedang mengetik...'
                  : activeThread.participantSubtitle}
              </p>
            </div>
          </div>

          {igUrl && (
            <a
              href={igUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-white/85 border border-slate-200 text-[11px] font-semibold text-[#163A2C] shrink-0 hover:bg-white"
            >
              <Instagram className="w-3 h-3 text-pink-600" />
              <span>IG</span>
              <ExternalLink className="w-2.5 h-2.5" />
            </a>
          )}
        </div>

        {/* Sticky Item Context Banner */}
        {activeThread.itemTitle && (
          <div className="px-4 py-2.5 bg-[#A9C7E8]/35 border-b border-white/75 flex items-center justify-between gap-2 shrink-0">
            <div className="min-w-0">
              <p className="text-[11px] font-bold text-[#0F2942] truncate">
                Topik: {activeThread.itemTitle}
              </p>
              <p className="text-[10px] text-slate-700 flex items-center gap-1 truncate">
                <MapPin className="w-3 h-3 shrink-0" />
                <span>{activeThread.itemLocation}</span>
              </p>
            </div>
            {activeThread.itemStatus && (
              <span className="px-2 py-0.5 rounded-lg bg-white/80 text-[10px] font-semibold text-[#0F172A] shrink-0">
                {activeThread.itemStatus}
              </span>
            )}
          </div>
        )}

        {/* Messages Scroll Area */}
        <div
          ref={messagesContainerRef}
          className="flex-1 overflow-y-auto ios-scroll p-4 space-y-3"
        >
          {activeThread.messages.length === 0 && autoStarter && (
            <div className="rounded-2xl liquid-glass p-3.5 text-center space-y-2.5">
              <p className="text-xs text-slate-600">
                Mulai percakapan dengan pesan pembuka otomatis:
              </p>
              <button
                type="button"
                onClick={() => sendMessage(activeThread.id, autoStarter)}
                className="w-full p-2.5 rounded-xl bg-[#163A2C] text-[#FFFDF7] text-xs font-medium text-left flex items-start gap-2 hover:bg-[#1e4b39] transition-colors"
              >
                <Sparkles className="w-4 h-4 text-[#FFE3A3] shrink-0 mt-0.5" />
                <span>“{autoStarter}”</span>
              </button>
            </div>
          )}

          {activeThread.messages.map((msg) => {
            const isMine = msg.senderId === currentUser?.id;
            return (
              <div
                key={msg.id}
                className={`flex flex-col ${isMine ? 'items-end' : 'items-start'}`}
              >
                <div
                  className={`max-w-[82%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed shadow-sm ${
                    isMine
                      ? 'bg-[#163A2C] text-[#FFFDF7] rounded-br-sm'
                      : 'bg-white/90 text-[#0F172A] border border-white rounded-bl-sm'
                  }`}
                >
                  {msg.attachmentUrl && (
                    <div className="mb-2 rounded-xl overflow-hidden border border-white/25">
                      <img
                        src={msg.attachmentUrl}
                        alt={msg.attachmentLabel || 'Foto bukti kepemilikan'}
                        referrerPolicy="no-referrer"
                        className="w-full max-h-36 object-cover"
                      />
                    </div>
                  )}
                  {msg.text && <p>{msg.text}</p>}
                </div>
                <div className="flex items-center gap-1 mt-1 px-1 text-[10px] text-slate-500">
                  <span>{msg.timestamp}</span>
                  {isMine &&
                    (msg.read ? (
                      <CheckCheck className="w-3.5 h-3.5 text-[#0EA5E9]" aria-label="Dibaca" />
                    ) : (
                      <Check className="w-3.5 h-3.5 text-slate-400" aria-label="Terkirim" />
                    ))}
                </div>
              </div>
            );
          })}

          {typingChatId === activeThread.id && (
            <div className="flex items-start">
              <div className="rounded-2xl rounded-bl-sm bg-white/90 border border-white px-3.5 py-2 text-xs text-slate-600 italic">
                Sedang mengetik...
              </div>
            </div>
          )}
        </div>

        {/* Quick Replies Horizontal Scroll */}
        <div className="px-3 pt-2 pb-1.5 flex items-center gap-1.5 overflow-x-auto ios-scroll shrink-0">
          {QUICK_REPLIES.map((qr) => (
            <button
              key={qr}
              type="button"
              onClick={() => sendMessage(activeThread.id, qr)}
              className="px-3 py-1.5 rounded-xl bg-white/80 hover:bg-white border border-slate-200/80 text-[11px] font-medium text-[#0F172A] whitespace-nowrap shrink-0 transition-colors"
            >
              {qr}
            </button>
          ))}
        </div>

        {/* Pending Attachment Preview */}
        {pendingAttachment && (
          <div className="mx-3 mb-1.5 p-2 rounded-2xl bg-white/90 border border-slate-200 flex items-center justify-between gap-2 shrink-0">
            <div className="flex items-center gap-2 min-w-0">
              <img
                src={pendingAttachment.url}
                alt="Lampiran bukti"
                className="w-10 h-10 rounded-xl object-cover shrink-0"
              />
              <span className="text-[11px] font-medium text-slate-700 truncate">
                {pendingAttachment.label}
              </span>
            </div>
            <button
              type="button"
              onClick={() => setPendingAttachment(null)}
              aria-label="Hapus lampiran"
              className="w-7 h-7 rounded-xl bg-slate-100 flex items-center justify-center text-slate-600"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        )}

        {/* Composer Bar */}
        <form
          onSubmit={handleSend}
          className="px-3 py-2 flex items-center gap-2 bg-[#FFFDF7]/85 border-t border-slate-900/10 shrink-0"
        >
          <label
            aria-label="Lampirkan foto bukti kepemilikan"
            className="w-10 h-10 rounded-2xl liquid-glass-button flex items-center justify-center text-[#163A2C] cursor-pointer shrink-0"
          >
            <ImagePlus className="w-4 h-4" />
            <input
              type="file"
              accept="image/*"
              onChange={handleAttachmentUpload}
              className="sr-only"
            />
          </label>

          <button
            type="button"
            onClick={() =>
              setPendingAttachment({
                url: '/src/assets/images/item_card_holder_wallet_1796772842797.jpg',
                label: 'Foto_Bukti_Kepemilikan.jpg',
              })
            }
            className="px-2.5 h-10 rounded-2xl bg-[#FFE3A3]/65 text-[10px] font-semibold text-[#5C3D00] shrink-0"
          >
            +Bukti
          </button>

          <input
            type="text"
            aria-label="Tulis pesan chat"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder="Tulis pesan..."
            className="flex-1 min-w-0 px-3.5 py-2.5 rounded-2xl bg-white/90 border border-slate-200 text-xs text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#A9C7E8]"
          />

          <button
            type="submit"
            aria-label="Kirim pesan"
            className="w-10 h-10 rounded-2xl bg-[#163A2C] text-[#FFFDF7] flex items-center justify-center shrink-0 hover:bg-[#1e4b39] active:scale-95 transition-all"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    );
  }

  // INBOX LIST VIEW
  const filteredChats = chats.filter((c) => c.channelType === channelTab);
  const userUnread = chats
    .filter((c) => c.channelType === 'user')
    .reduce((acc, c) => acc + c.unreadCount, 0);
  const adminUnread = chats
    .filter((c) => c.channelType === 'admin')
    .reduce((acc, c) => acc + c.unreadCount, 0);

  return (
    <div className="p-4 space-y-4 pb-24">
      <div>
        <h1 className="font-display text-lg font-extrabold text-[#0F172A]">
          Kotak Masuk Chat
        </h1>
        <p className="text-xs text-slate-600">
          Komunikasi aman antar mahasiswa & Pos Layanan UNJ
        </p>
      </div>

      {/* Sliding Channel Tabs */}
      <div className="relative grid grid-cols-2 p-1 rounded-2xl bg-slate-900/5 border border-white/75">
        <div
          className={`absolute top-1 bottom-1 left-1 w-[calc(50%-4px)] rounded-xl bg-white shadow-sm transition-transform duration-300 ease-out ${
            channelTab === 'admin' ? 'translate-x-full' : 'translate-x-0'
          }`}
        />
        <button
          type="button"
          onClick={() => setChannelTab('user')}
          className={`relative z-10 py-2.5 text-xs font-semibold rounded-xl flex items-center justify-center gap-1.5 ${
            channelTab === 'user' ? 'text-[#0F172A]' : 'text-slate-600'
          }`}
        >
          <span>Chat Pengguna</span>
          {userUnread > 0 && (
            <span className="px-1.5 py-0.5 rounded-full bg-[#FFE3A3] text-[#5C3D00] text-[10px] font-bold tabular-nums">
              {userUnread}
            </span>
          )}
        </button>
        <button
          type="button"
          onClick={() => setChannelTab('admin')}
          className={`relative z-10 py-2.5 text-xs font-semibold rounded-xl flex items-center justify-center gap-1.5 ${
            channelTab === 'admin' ? 'text-[#0F172A]' : 'text-slate-600'
          }`}
        >
          <span>Chat Admin/CS</span>
          {adminUnread > 0 && (
            <span className="px-1.5 py-0.5 rounded-full bg-[#A9C7E8] text-[#0F2942] text-[10px] font-bold tabular-nums">
              {adminUnread}
            </span>
          )}
        </button>
      </div>

      {/* Thread List */}
      <div className="space-y-2.5">
        {filteredChats.length === 0 ? (
          <div className="rounded-3xl liquid-glass p-6 text-center space-y-1.5">
            <p className="font-display text-sm font-bold text-[#0F172A]">
              Belum ada obrolan aktif
            </p>
            <p className="text-xs text-slate-600">
              Pilih barang di Beranda lalu tekan Chat dengan Penemu untuk memulai.
            </p>
          </div>
        ) : (
          filteredChats.map((thread) => {
            const lastMsg = thread.messages[thread.messages.length - 1];
            return (
              <button
                key={thread.id}
                type="button"
                onClick={() => openChatThread(thread.id)}
                className="w-full text-left rounded-3xl liquid-glass p-3.5 hover:-translate-y-0.5 active:scale-[0.98] transition-all flex items-start gap-3"
              >
                <div className="w-11 h-11 rounded-2xl bg-[#163A2C] text-[#FFFDF7] flex items-center justify-center shrink-0">
                  {thread.channelType === 'admin' ? (
                    <ShieldCheck className="w-5 h-5 text-[#B9DCC5]" />
                  ) : (
                    <User className="w-5 h-5" />
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display text-xs font-bold text-[#0F172A] truncate">
                      {thread.participantName}
                    </h3>
                    <span className="text-[10px] text-slate-500 shrink-0">
                      {thread.updatedAt}
                    </span>
                  </div>
                  {thread.itemTitle && (
                    <p className="text-[11px] font-semibold text-[#163A2C] truncate mt-0.5">
                      {thread.itemTitle}
                    </p>
                  )}
                  <div className="flex items-center justify-between gap-2 mt-1">
                    <p className="text-xs text-slate-600 truncate">
                      {lastMsg ? lastMsg.text || 'Mengirim lampiran foto' : 'Ketuk untuk mengirim pesan pembuka'}
                    </p>
                    {thread.unreadCount > 0 && (
                      <span className="w-5 h-5 rounded-full bg-[#163A2C] text-[#FFFDF7] text-[10px] font-bold flex items-center justify-center shrink-0 tabular-nums">
                        {thread.unreadCount}
                      </span>
                    )}
                  </div>
                </div>
              </button>
            );
          })
        )}
      </div>
    </div>
  );
};
