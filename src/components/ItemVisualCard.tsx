import React, { useState } from 'react';
import {
  CheckCircle2,
  Clock,
  HelpCircle,
  Instagram,
  KeyRound,
  Laptop,
  MapPin,
  Package,
  SearchCheck,
  Shirt,
  Wallet,
} from 'lucide-react';
import { ItemCategory, ItemStatus, LostFoundItem } from '../types/temuKampus';

export function getStatusStyle(status: ItemStatus) {
  switch (status) {
    case 'Dicari':
      return {
        bg: 'bg-[#FFE3A3]',
        text: 'text-[#5C3D00]',
        border: 'border-[#F5CF7B]',
        Icon: HelpCircle,
      };
    case 'Ditemukan':
      return {
        bg: 'bg-[#A9C7E8]',
        text: 'text-[#0F2942]',
        border: 'border-[#8CB5E0]',
        Icon: SearchCheck,
      };
    case 'Selesai':
      return {
        bg: 'bg-[#B9DCC5]',
        text: 'text-[#163A2C]',
        border: 'border-[#96C7A7]',
        Icon: CheckCircle2,
      };
  }
}

export function getCategoryIcon(category: ItemCategory) {
  switch (category) {
    case 'Elektronik':
      return Laptop;
    case 'Dokumen & KTM':
      return Wallet;
    case 'Kunci & Dompet':
      return KeyRound;
    case 'Perlengkapan Kuliah':
      return Shirt;
    default:
      return Package;
  }
}

export const ItemThumbnail: React.FC<{
  item: LostFoundItem;
  className?: string;
}> = ({ item, className = 'w-20 h-20' }) => {
  const [imgFailed, setImgFailed] = useState(false);
  const CatIcon = getCategoryIcon(item.category);

  if (item.imageUrl && !imgFailed) {
    return (
      <img
        src={item.imageUrl}
        alt={item.title}
        referrerPolicy="no-referrer"
        onError={() => setImgFailed(true)}
        className={`${className} object-cover rounded-2xl border border-white/80 shrink-0`}
      />
    );
  }

  const fallbackGradient =
    item.status === 'Dicari'
      ? 'from-[#FFE3A3]/80 via-[#FFFDF7] to-[#FFE3A3]/45'
      : item.status === 'Ditemukan'
      ? 'from-[#A9C7E8]/80 via-[#FFFDF7] to-[#A9C7E8]/45'
      : 'from-[#B9DCC5]/80 via-[#FFFDF7] to-[#B9DCC5]/45';

  return (
    <div
      className={`${className} rounded-2xl bg-gradient-to-br ${fallbackGradient} border border-white/90 flex flex-col items-center justify-center text-[#163A2C] shrink-0 p-2`}
    >
      <CatIcon className="w-6 h-6 opacity-85" />
      <span className="text-[10px] font-semibold mt-1 text-center leading-tight line-clamp-1">
        {item.category.split(' ')[0]}
      </span>
    </div>
  );
};

interface ItemCardProps {
  item: LostFoundItem;
  onSelect: (item: LostFoundItem) => void;
}

export const ItemCard: React.FC<ItemCardProps> = ({ item, onSelect }) => {
  const statusStyle = getStatusStyle(item.status);
  const StatusIcon = statusStyle.Icon;

  return (
    <button
      type="button"
      onClick={() => onSelect(item)}
      className="w-full text-left rounded-3xl liquid-glass p-3.5 hover:-translate-y-0.5 active:scale-[0.98] transition-all flex items-start gap-3.5"
    >
      <ItemThumbnail item={item} className="w-20 h-20" />

      <div className="min-w-0 flex-1 space-y-1.5">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-display text-sm font-bold text-[#0F172A] leading-snug line-clamp-2">
            {item.title}
          </h3>
          <span
            className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-xl text-[11px] font-semibold border shrink-0 ${statusStyle.bg} ${statusStyle.text} ${statusStyle.border}`}
          >
            <StatusIcon className="w-3 h-3" />
            <span>{item.status}</span>
          </span>
        </div>

        <p className="text-xs text-slate-600 flex items-center gap-1.5 truncate">
          <MapPin className="w-3.5 h-3.5 text-[#163A2C] shrink-0" />
          <span className="truncate font-medium">{item.location}</span>
        </p>

        <div className="flex items-center justify-between gap-2 text-[11px] text-slate-500 pt-0.5">
          <span className="inline-flex items-center gap-1 truncate">
            <Clock className="w-3 h-3 shrink-0" />
            <span className="truncate">{item.eventTime}</span>
          </span>
          <span className="inline-flex items-center gap-1 text-slate-600 font-medium shrink-0">
            <Instagram className="w-3 h-3 text-slate-500" />
            <span>{item.authorInstagram || 'Belum ada IG'}</span>
          </span>
        </div>
      </div>
    </button>
  );
};
