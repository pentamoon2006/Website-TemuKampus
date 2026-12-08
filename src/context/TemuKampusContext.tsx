import React, { createContext, useContext, useEffect, useState } from 'react';
import { DEMO_USER, INITIAL_CHATS, INITIAL_ITEMS, INITIAL_USERS } from '../data/seedData';
import { getZoneByLocationName } from '../data/unjLocations';
import {
  AppTab,
  ChatMessage,
  ChatThread,
  ItemCategory,
  ItemStatus,
  LostFoundItem,
  StudentUser,
  ViewMode,
} from '../types/temuKampus';
import {
  authenticateStudent,
  buildStarterMessage,
  normalizeInstagramHandle,
  syncUserInstagramToChats,
  syncUserInstagramToItems,
} from '../utils/temuKampusLogic';

const STORAGE_KEYS = {
  users: 'temukampus_v1_users',
  currentUser: 'temukampus_v1_current_user',
  items: 'temukampus_v1_items',
  chats: 'temukampus_v1_chats',
};

export interface IslandNotification {
  id: string;
  title: string;
  subtitle: string;
  tone: 'sky' | 'mint' | 'amber';
  chatId?: string;
}

interface RegisterPayload {
  fullName: string;
  nim: string;
  phone: string;
  email: string;
  password: string;
  instagram: string;
}

interface CreateReportPayload {
  reportType: 'Hilang' | 'Temuan';
  title: string;
  category: ItemCategory;
  location: string;
  eventTime: string;
  description: string;
  imageUrl?: string;
}

interface TemuKampusContextValue {
  viewMode: ViewMode;
  setViewMode: (mode: ViewMode) => void;
  activeTab: AppTab;
  setActiveTab: (tab: AppTab) => void;
  users: StudentUser[];
  currentUser: StudentUser | null;
  items: LostFoundItem[];
  chats: ChatThread[];
  activeChatId: string | null;
  setActiveChatId: (id: string | null) => void;
  typingChatId: string | null;
  selectedItem: LostFoundItem | null;
  setSelectedItem: (item: LostFoundItem | null) => void;
  islandNotification: IslandNotification | null;
  dismissIslandNotification: () => void;
  authModalOpen: boolean;
  authModalInitialTab: 'login' | 'register';
  openAuthModal: (tab?: 'login' | 'register') => void;
  closeAuthModal: () => void;
  login: (identifier: string, password: string) => { ok: boolean; error?: string };
  loginDemo: () => void;
  register: (payload: RegisterPayload) => { ok: boolean; error?: string };
  logout: () => void;
  createReport: (payload: CreateReportPayload) => LostFoundItem;
  updateItemStatus: (itemId: string, status: ItemStatus) => void;
  deleteItem: (itemId: string) => void;
  updateInstagram: (newInstagram: string) => void;
  startOrOpenChatForItem: (item: LostFoundItem, sendStarterNow?: boolean) => string;
  openChatThread: (chatId: string) => void;
  sendMessage: (
    chatId: string,
    text: string,
    attachment?: { url: string; label: string }
  ) => void;
}

const TemuKampusContext = createContext<TemuKampusContextValue | null>(null);

function loadFromStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function formatCurrentTimeWIB(): string {
  const now = new Date();
  const hh = String(now.getHours()).padStart(2, '0');
  const mm = String(now.getMinutes()).padStart(2, '0');
  return `${hh}:${mm} WIB`;
}

export function TemuKampusProvider({ children }: { children: React.ReactNode }) {
  const [users, setUsers] = useState<StudentUser[]>(() =>
    loadFromStorage(STORAGE_KEYS.users, INITIAL_USERS)
  );
  const [currentUser, setCurrentUser] = useState<StudentUser | null>(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      if (params.get('autostart') === '1') {
        return DEMO_USER;
      }
    }
    return loadFromStorage<StudentUser | null>(STORAGE_KEYS.currentUser, null);
  });
  const [viewMode, setViewMode] = useState<ViewMode>(() =>
    currentUser ? 'app' : 'landing'
  );
  const [activeTab, setActiveTab] = useState<AppTab>('feed');
  const [items, setItems] = useState<LostFoundItem[]>(() =>
    loadFromStorage(STORAGE_KEYS.items, INITIAL_ITEMS)
  );
  const [chats, setChats] = useState<ChatThread[]>(() =>
    loadFromStorage(STORAGE_KEYS.chats, INITIAL_CHATS)
  );
  const [activeChatId, setActiveChatId] = useState<string | null>(null);
  const [typingChatId, setTypingChatId] = useState<string | null>(null);
  const [selectedItem, setSelectedItem] = useState<LostFoundItem | null>(null);
  const [islandNotification, setIslandNotification] = useState<IslandNotification | null>(null);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authModalInitialTab, setAuthModalInitialTab] = useState<'login' | 'register'>('login');

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.users, JSON.stringify(users));
    } catch {
      // ignore storage quota errors
    }
  }, [users]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.currentUser, JSON.stringify(currentUser));
    } catch {
      // ignore
    }
  }, [currentUser]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.items, JSON.stringify(items));
    } catch {
      // ignore
    }
  }, [items]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.chats, JSON.stringify(chats));
    } catch {
      // ignore
    }
  }, [chats]);

  const showIslandNotice = (notice: Omit<IslandNotification, 'id'>) => {
    const id = `notice-${Date.now()}`;
    setIslandNotification({ ...notice, id });
    window.setTimeout(() => {
      setIslandNotification((prev) => (prev?.id === id ? null : prev));
    }, 4200);
  };

  const dismissIslandNotification = () => setIslandNotification(null);

  const openAuthModal = (tab: 'login' | 'register' = 'login') => {
    setAuthModalInitialTab(tab);
    setAuthModalOpen(true);
  };

  const closeAuthModal = () => setAuthModalOpen(false);

  const login = (identifier: string, password: string) => {
    const matched = authenticateStudent(users, identifier, password);
    if (!matched) {
      return {
        ok: false,
        error: 'NIM/Email atau kata sandi tidak cocok. Coba akun demo Naufal.',
      };
    }
    setCurrentUser(matched);
    setViewMode('app');
    setActiveTab('feed');
    setAuthModalOpen(false);
    showIslandNotice({
      title: `Selamat datang, ${matched.fullName.split(' ')[0]}`,
      subtitle: 'Terhubung ke jaringan Lost & Found UNJ',
      tone: 'mint',
    });
    return { ok: true };
  };

  const loginDemo = () => {
    const existingDemo = users.find((u) => u.id === DEMO_USER.id) ?? DEMO_USER;
    setCurrentUser(existingDemo);
    setViewMode('app');
    setActiveTab('feed');
    setAuthModalOpen(false);
    showIslandNotice({
      title: 'Masuk Demo Aktif',
      subtitle: `${existingDemo.fullName} · ${existingDemo.nim}`,
      tone: 'sky',
    });
  };

  const register = (payload: RegisterPayload) => {
    const exists = users.some(
      (u) =>
        u.nim.trim() === payload.nim.trim() ||
        u.email.trim().toLowerCase() === payload.email.trim().toLowerCase()
    );
    if (exists) {
      return { ok: false, error: 'NIM atau email kampus sudah terdaftar.' };
    }
    const newUser: StudentUser = {
      id: `usr-${Date.now()}`,
      fullName: payload.fullName.trim(),
      nim: payload.nim.trim(),
      phone: payload.phone.trim(),
      email: payload.email.trim().toLowerCase(),
      password: payload.password,
      instagram: normalizeInstagramHandle(payload.instagram),
      faculty: 'Mahasiswa UNJ',
    };
    setUsers((prev) => [...prev, newUser]);
    setCurrentUser(newUser);
    setViewMode('app');
    setActiveTab('feed');
    setAuthModalOpen(false);
    showIslandNotice({
      title: 'Akun Kampus Terdaftar',
      subtitle: `Halo ${newUser.fullName.split(' ')[0]}, mulai lapor atau cari barang.`,
      tone: 'mint',
    });
    return { ok: true };
  };

  const logout = () => {
    setCurrentUser(null);
    setViewMode('landing');
    setSelectedItem(null);
    setActiveChatId(null);
    setActiveTab('feed');
  };

  const createReport = (payload: CreateReportPayload): LostFoundItem => {
    const author = currentUser ?? DEMO_USER;
    const status: ItemStatus = payload.reportType === 'Temuan' ? 'Ditemukan' : 'Dicari';
    const newItem: LostFoundItem = {
      id: `item-${Date.now()}`,
      title: payload.title.trim(),
      reportType: payload.reportType,
      status,
      category: payload.category,
      location: payload.location,
      zone: getZoneByLocationName(payload.location),
      eventTime: payload.eventTime.trim(),
      description: payload.description.trim(),
      imageUrl: payload.imageUrl || undefined,
      authorId: author.id,
      authorName: author.fullName,
      authorNim: author.nim,
      authorInstagram: author.instagram,
      createdAt: new Date().toISOString(),
    };
    setItems((prev) => [newItem, ...prev]);
    setActiveTab('feed');
    showIslandNotice({
      title: 'Laporan Dipublikasikan',
      subtitle: `${newItem.title} · ${newItem.location}`,
      tone: status === 'Ditemukan' ? 'sky' : 'amber',
    });
    return newItem;
  };

  const updateItemStatus = (itemId: string, status: ItemStatus) => {
    setItems((prev) =>
      prev.map((item) => (item.id === itemId ? { ...item, status } : item))
    );
    setSelectedItem((prev) => (prev?.id === itemId ? { ...prev, status } : prev));
    showIslandNotice({
      title: 'Status Diperbarui',
      subtitle: `Barang ditandai sebagai ${status}`,
      tone: status === 'Selesai' ? 'mint' : status === 'Ditemukan' ? 'sky' : 'amber',
    });
  };

  const deleteItem = (itemId: string) => {
    setItems((prev) => prev.filter((item) => item.id !== itemId));
    setSelectedItem((prev) => (prev?.id === itemId ? null : prev));
    showIslandNotice({
      title: 'Laporan Dihapus',
      subtitle: 'Laporan telah dihapus dari feed kampus.',
      tone: 'amber',
    });
  };

  const updateInstagram = (newInstagram: string) => {
    if (!currentUser) return;
    const normalized = normalizeInstagramHandle(newInstagram);
    const updatedUser: StudentUser = { ...currentUser, instagram: normalized };
    setCurrentUser(updatedUser);
    setUsers((prev) => prev.map((u) => (u.id === currentUser.id ? updatedUser : u)));
    setItems((prev) => syncUserInstagramToItems(prev, currentUser.id, normalized));
    setChats((prev) => syncUserInstagramToChats(prev, currentUser.id, normalized));
    setSelectedItem((prev) =>
      prev && prev.authorId === currentUser.id
        ? { ...prev, authorInstagram: normalized }
        : prev
    );
    showIslandNotice({
      title: 'Instagram Tersinkronisasi',
      subtitle: normalized
        ? `${normalized} diperbarui di semua laporanmu`
        : 'Username Instagram dikosongkan',
      tone: 'mint',
    });
  };

  const triggerSimulatedReply = (chatId: string, itemTitle?: string) => {
    setTypingChatId(chatId);
    window.setTimeout(() => {
      setTypingChatId((prev) => (prev === chatId ? null : prev));
      setChats((prevChats) =>
        prevChats.map((thread) => {
          if (thread.id !== chatId) return thread;
          const time = formatCurrentTimeWIB();
          const replyText =
            thread.channelType === 'admin'
              ? 'Terima kasih sudah menghubungi Admin Layanan Kampus UNJ. Tim pos keamanan Gedung SFD siap membantu verifikasi barang kamu setiap hari kerja pukul 07.30–17.00 WIB.'
              : `Halo! Iya benar, ${itemTitle || 'barang tersebut'} masih saya simpan aman. Bisa kirimkan foto bukti atau ciri khususnya biar bisa ketemuan di kampus hari ini.`;

          const replyMsg: ChatMessage = {
            id: `msg-${Date.now()}-reply`,
            senderId: thread.participantId,
            senderName: thread.participantName,
            text: replyText,
            timestamp: time,
            read: activeChatId === chatId,
          };

          const markedUserMsgs = thread.messages.map((m) => ({ ...m, read: true }));

          showIslandNotice({
            title: thread.participantName,
            subtitle: replyText,
            tone: 'sky',
            chatId: thread.id,
          });

          return {
            ...thread,
            messages: [...markedUserMsgs, replyMsg],
            updatedAt: time,
            unreadCount: activeChatId === chatId ? 0 : thread.unreadCount + 1,
          };
        })
      );
    }, 1150);
  };

  const openChatThread = (chatId: string) => {
    setActiveChatId(chatId);
    setActiveTab('chat');
    setChats((prev) =>
      prev.map((thread) =>
        thread.id === chatId
          ? {
              ...thread,
              unreadCount: 0,
              messages: thread.messages.map((m) => ({ ...m, read: true })),
            }
          : thread
      )
    );
  };

  const sendMessage = (
    chatId: string,
    text: string,
    attachment?: { url: string; label: string }
  ) => {
    const trimmed = text.trim();
    if (!trimmed && !attachment) return;
    const sender = currentUser ?? DEMO_USER;
    const time = formatCurrentTimeWIB();

    const newMsg: ChatMessage = {
      id: `msg-${Date.now()}`,
      senderId: sender.id,
      senderName: sender.fullName,
      text: trimmed,
      attachmentUrl: attachment?.url,
      attachmentLabel: attachment?.label,
      timestamp: time,
      read: false,
    };

    let targetItemTitle: string | undefined;
    setChats((prev) =>
      prev.map((thread) => {
        if (thread.id !== chatId) return thread;
        targetItemTitle = thread.itemTitle;
        return {
          ...thread,
          messages: [...thread.messages, newMsg],
          updatedAt: time,
          unreadCount: 0,
        };
      })
    );

    triggerSimulatedReply(chatId, targetItemTitle);
  };

  const startOrOpenChatForItem = (item: LostFoundItem, sendStarterNow = false): string => {
    const existing = chats.find(
      (c) => c.channelType === 'user' && c.itemId === item.id
    );
    let targetId: string;

    if (existing) {
      targetId = existing.id;
      setChats((prev) =>
        prev.map((c) =>
          c.id === targetId
            ? {
                ...c,
                unreadCount: 0,
                messages: c.messages.map((m) => ({ ...m, read: true })),
              }
            : c
        )
      );
    } else {
      targetId = `chat-${item.id}-${Date.now()}`;
      const newThread: ChatThread = {
        id: targetId,
        channelType: 'user',
        itemId: item.id,
        itemTitle: item.title,
        itemLocation: item.location,
        itemStatus: item.status,
        participantId: item.authorId,
        participantName: item.authorName,
        participantSubtitle: `${item.reportType === 'Temuan' ? 'Penemu' : 'Pelapor'} · NIM ${item.authorNim}`,
        participantInstagram: item.authorInstagram,
        unreadCount: 0,
        updatedAt: formatCurrentTimeWIB(),
        messages: [],
      };
      setChats((prev) => [newThread, ...prev]);
    }

    setSelectedItem(null);
    setActiveChatId(targetId);
    setActiveTab('chat');

    if (sendStarterNow) {
      const starter = buildStarterMessage(item);
      window.setTimeout(() => {
        sendMessage(targetId, starter);
      }, 60);
    }

    return targetId;
  };

  return (
    <TemuKampusContext.Provider
      value={{
        viewMode,
        setViewMode,
        activeTab,
        setActiveTab,
        users,
        currentUser,
        items,
        chats,
        activeChatId,
        setActiveChatId,
        typingChatId,
        selectedItem,
        setSelectedItem,
        islandNotification,
        dismissIslandNotification,
        authModalOpen,
        authModalInitialTab,
        openAuthModal,
        closeAuthModal,
        login,
        loginDemo,
        register,
        logout,
        createReport,
        updateItemStatus,
        deleteItem,
        updateInstagram,
        startOrOpenChatForItem,
        openChatThread,
        sendMessage,
      }}
    >
      {children}
    </TemuKampusContext.Provider>
  );
}

export function useTemuKampus() {
  const ctx = useContext(TemuKampusContext);
  if (!ctx) {
    throw new Error('useTemuKampus must be used within TemuKampusProvider');
  }
  return ctx;
}
