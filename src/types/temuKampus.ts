export type ItemStatus = 'Dicari' | 'Ditemukan' | 'Selesai';

export type ItemCategory =
  | 'Elektronik'
  | 'Dokumen & KTM'
  | 'Kunci & Dompet'
  | 'Aksesoris'
  | 'Perlengkapan Kuliah'
  | 'Lainnya';

export type UnjZoneName =
  | 'Zona Fakultas'
  | 'Zona Gedung & Perpustakaan'
  | 'Zona Kantin'
  | 'Zona Area Parkir';

export interface UnjLocation {
  id: string;
  name: string;
  shortName: string;
  zone: UnjZoneName;
}

export interface StudentUser {
  id: string;
  fullName: string;
  nim: string;
  phone: string;
  email: string;
  password: string;
  instagram: string;
  faculty?: string;
}

export interface LostFoundItem {
  id: string;
  title: string;
  reportType: 'Hilang' | 'Temuan';
  status: ItemStatus;
  category: ItemCategory;
  location: string;
  zone: UnjZoneName;
  eventTime: string;
  description: string;
  imageUrl?: string;
  authorId: string;
  authorName: string;
  authorNim: string;
  authorInstagram: string;
  createdAt: string;
}

export interface ChatMessage {
  id: string;
  senderId: string;
  senderName: string;
  text: string;
  attachmentUrl?: string;
  attachmentLabel?: string;
  timestamp: string;
  read: boolean;
}

export interface ChatThread {
  id: string;
  channelType: 'user' | 'admin';
  itemId?: string;
  itemTitle?: string;
  itemLocation?: string;
  itemStatus?: ItemStatus;
  participantId: string;
  participantName: string;
  participantSubtitle: string;
  participantInstagram?: string;
  unreadCount: number;
  messages: ChatMessage[];
  updatedAt: string;
}

export type AppTab = 'feed' | 'search' | 'report' | 'chat' | 'profile';
export type ViewMode = 'landing' | 'app';
