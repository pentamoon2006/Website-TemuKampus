import {
  ChatThread,
  ItemCategory,
  ItemStatus,
  LostFoundItem,
  StudentUser,
  UnjZoneName,
} from '../types/temuKampus';

export interface ItemFilterCriteria {
  query: string;
  status: ItemStatus | 'Semua';
  category: ItemCategory | 'Semua';
  zone: UnjZoneName | 'Semua';
  location: string | 'Semua';
}

export function filterItems(
  items: LostFoundItem[],
  criteria: ItemFilterCriteria
): LostFoundItem[] {
  const q = criteria.query.trim().toLowerCase();

  return items.filter((item) => {
    if (criteria.status !== 'Semua' && item.status !== criteria.status) {
      return false;
    }
    if (criteria.category !== 'Semua' && item.category !== criteria.category) {
      return false;
    }
    if (criteria.zone !== 'Semua' && item.zone !== criteria.zone) {
      return false;
    }
    if (criteria.location !== 'Semua' && item.location !== criteria.location) {
      return false;
    }
    if (q.length > 0) {
      const searchable = [
        item.title,
        item.description,
        item.location,
        item.zone,
        item.category,
        item.authorName,
      ]
        .join(' ')
        .toLowerCase();
      if (!searchable.includes(q)) {
        return false;
      }
    }
    return true;
  });
}

export interface ReportFormInput {
  reportType: 'Hilang' | 'Temuan';
  title: string;
  category: ItemCategory | '';
  location: string;
  eventTime: string;
  description: string;
}

export interface ValidationResult {
  valid: boolean;
  errors: Record<string, string>;
}

export function validateReportInput(input: ReportFormInput): ValidationResult {
  const errors: Record<string, string> = {};

  if (!input.title.trim() || input.title.trim().length < 3) {
    errors.title = 'Nama barang minimal 3 karakter.';
  }
  if (!input.category) {
    errors.category = 'Pilih kategori barang.';
  }
  if (!input.location) {
    errors.location = 'Pilih lokasi titik kampus UNJ.';
  }
  if (!input.eventTime.trim()) {
    errors.eventTime = 'Isi perkiraan waktu kejadian.';
  }
  if (!input.description.trim() || input.description.trim().length < 10) {
    errors.description = 'Deskripsi ciri barang minimal 10 karakter.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function validateRegistrationInput(input: {
  fullName: string;
  nim: string;
  phone: string;
  email: string;
  password: string;
}): ValidationResult {
  const errors: Record<string, string> = {};

  if (!input.fullName.trim() || input.fullName.trim().length < 3) {
    errors.fullName = 'Nama lengkap wajib diisi (min. 3 karakter).';
  }
  if (!/^\d{6,14}$/.test(input.nim.trim())) {
    errors.nim = 'NIM harus berupa angka 6–14 digit.';
  }
  if (!/^0\d{8,13}$/.test(input.phone.trim())) {
    errors.phone = 'Nomor WhatsApp harus diawali 0 (9–14 digit).';
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.email.trim())) {
    errors.email = 'Format email kampus tidak valid.';
  }
  if (input.password.length < 5) {
    errors.password = 'Kata sandi minimal 5 karakter.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function normalizeInstagramHandle(raw: string): string {
  const trimmed = raw.trim();
  if (!trimmed) return '';
  const cleaned = trimmed.replace(/^https?:\/\/(www\.)?instagram\.com\//i, '').replace(/\/+$/, '');
  if (!cleaned) return '';
  return cleaned.startsWith('@') ? cleaned : `@${cleaned}`;
}

export function getInstagramProfileUrl(handle: string): string | null {
  const normalized = normalizeInstagramHandle(handle);
  if (!normalized) return null;
  return `https://instagram.com/${normalized.slice(1)}`;
}

export function syncUserInstagramToItems(
  items: LostFoundItem[],
  userId: string,
  newInstagram: string
): LostFoundItem[] {
  const normalized = normalizeInstagramHandle(newInstagram);
  return items.map((item) =>
    item.authorId === userId
      ? { ...item, authorInstagram: normalized }
      : item
  );
}

export function syncUserInstagramToChats(
  chats: ChatThread[],
  userId: string,
  newInstagram: string
): ChatThread[] {
  const normalized = normalizeInstagramHandle(newInstagram);
  return chats.map((chat) =>
    chat.participantId === userId
      ? { ...chat, participantInstagram: normalized }
      : chat
  );
}

export function buildStarterMessage(item: LostFoundItem): string {
  if (item.reportType === 'Temuan') {
    return `Halo ${item.authorName.split(' ')[0]}, apakah benar kamu menemukan ${item.title} di ${item.location}?`;
  }
  return `Halo ${item.authorName.split(' ')[0]}, saya melihat laporan kehilangan ${item.title} di ${item.location}. Apakah barangnya masih dicari?`;
}

export function getTotalUnreadMessages(chats: ChatThread[]): number {
  return chats.reduce((sum, thread) => sum + thread.unreadCount, 0);
}

export function authenticateStudent(
  users: StudentUser[],
  identifier: string,
  password: string
): StudentUser | null {
  const idLower = identifier.trim().toLowerCase();
  if (!idLower || !password) return null;
  const found = users.find(
    (u) =>
      (u.nim.toLowerCase() === idLower || u.email.toLowerCase() === idLower) &&
      u.password === password
  );
  return found ?? null;
}
