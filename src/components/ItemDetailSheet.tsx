import React from 'react';
import {
  CheckCircle2,
  Clock,
  ExternalLink,
  Instagram,
  MapPin,
  MessageCircle,
  Tag,
  Trash2,
  User,
  X,
} from 'lucide-react';
import { useTemuKampus } from '../context/TemuKampusContext';
import { getInstagramProfileUrl } from '../utils/temuKampusLogic';
import { getStatusStyle, ItemThumbnail } from './ItemVisualCard';

export const ItemDetailSheet: React.FC = () => {
  const {
    selectedItem,
    setSelectedItem,
    currentUser,
    startOrOpenChatForItem,
    updateItemStatus,
    deleteItem,
  } = useTemuKampus();

  if (!selectedItem) return null;

  const statusStyle = getStatusStyle(selectedItem.status);
  const StatusIcon = statusStyle.Icon;
  const igUrl = getInstagramProfileUrl(selectedItem.authorInstagram);
  const isOwner = currentUser?.id === selectedItem.authorId;

  return (
    <div
      className="fixed inset-0 md:absolute md:inset-0 z-50 flex flex-col justify-end bg-slate-900/45 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="detail-sheet-title"
    >
      {/* Backdrop Click Area */}
      <div
        className="flex-1"
        onClick={() => setSelectedItem(null)}
        aria-hidden="true"
      />

      {/* iOS Bottom Sheet */}
      <div className="rounded-t-[2rem] bg-[#FFFDF7]/95 backdrop-blur-2xl border-t border-white shadow-2xl max-h-[88%] flex flex-col overflow-hidden">
        {/* Drag Handle & Close */}
        <div className="relative pt-3.5 pb-2.5 px-5 flex items-center justify-center shrink-0">
          <div className="w-10 h-1.5 rounded-full bg-slate-300" />
          <button
            type="button"
            onClick={() => setSelectedItem(null)}
            aria-label="Tutup detail barang"
            className="absolute right-4 top-2.5 w-8 h-8 rounded-xl liquid-glass-button flex items-center justify-center text-slate-700"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="px-5 pb-4 overflow-y-auto ios-scroll space-y-3.5 flex-1">
          <div className="relative">
            <ItemThumbnail
              item={selectedItem}
              className="w-full h-40 rounded-3xl"
            />
            <span
              className={`absolute top-3 left-3 inline-flex items-center gap-1.5 px-3 py-1 rounded-xl text-xs font-semibold border shadow-sm ${statusStyle.bg} ${statusStyle.text} ${statusStyle.border}`}
            >
              <StatusIcon className="w-3.5 h-3.5" />
              <span>{selectedItem.status}</span>
            </span>
          </div>

          <div>
            <p className="text-xs font-semibold text-[#163A2C]">
              Laporan {selectedItem.reportType} · {selectedItem.category}
            </p>
            <h2
              id="detail-sheet-title"
              className="font-display text-lg font-bold text-[#0F172A] mt-0.5"
            >
              {selectedItem.title}
            </h2>
          </div>

          {/* Location & Time Metadata */}
          <div className="rounded-2xl bg-white/80 border border-slate-200/80 p-3 space-y-2 text-xs text-slate-700">
            <div className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-[#163A2C] shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-[#0F172A]">
                  {selectedItem.location}
                </p>
                <p className="text-[11px] text-slate-500">{selectedItem.zone}</p>
              </div>
            </div>
            <div className="flex items-center gap-2.5">
              <Clock className="w-4 h-4 text-[#163A2C] shrink-0" />
              <span>{selectedItem.eventTime}</span>
            </div>
            <div className="flex items-center gap-2.5">
              <Tag className="w-4 h-4 text-[#163A2C] shrink-0" />
              <span>{selectedItem.category}</span>
            </div>
          </div>

          <div>
            <h3 className="font-display text-xs font-bold text-slate-700 mb-1">
              Deskripsi & Ciri Khusus
            </h3>
            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
              {selectedItem.description}
            </p>
          </div>

          {/* Reporter Identity & Instagram Integration */}
          <div className="rounded-2xl liquid-glass p-3 space-y-2">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-9 h-9 rounded-2xl bg-[#163A2C] text-[#FFFDF7] flex items-center justify-center shrink-0">
                  <User className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-bold text-[#0F172A] truncate">
                    {selectedItem.authorName}
                  </p>
                  <p className="text-[11px] text-slate-600">
                    NIM {selectedItem.authorNim} · {selectedItem.reportType === 'Temuan' ? 'Penemu' : 'Pelapor'}
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-2 border-t border-slate-900/10 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs text-slate-700">
                <Instagram className="w-4 h-4 text-pink-600 shrink-0" />
                {igUrl ? (
                  <a
                    href={igUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-[#163A2C] hover:underline inline-flex items-center gap-1"
                  >
                    <span>{selectedItem.authorInstagram}</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                ) : (
                  <span className="text-slate-500 italic">
                    Instagram belum ditambahkan
                  </span>
                )}
              </div>
              {igUrl && (
                <a
                  href={igUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[11px] font-semibold text-[#0F172A] bg-[#A9C7E8]/45 hover:bg-[#A9C7E8]/70 px-2.5 py-1 rounded-xl transition-colors"
                >
                  Buka IG
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Pinned Bottom Action Bar */}
        <div className="px-5 py-3.5 bg-[#FFFDF7]/95 border-t border-slate-900/10 shrink-0">
          {isOwner ? (
            <div className="grid grid-cols-2 gap-2.5">
              {selectedItem.status !== 'Selesai' ? (
                <button
                  type="button"
                  onClick={() => updateItemStatus(selectedItem.id, 'Selesai')}
                  className="py-3 rounded-2xl bg-[#B9DCC5] text-[#163A2C] font-semibold text-xs flex items-center justify-center gap-1.5 hover:brightness-95 active:scale-95 transition-all"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Tandai Selesai</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() =>
                    updateItemStatus(
                      selectedItem.id,
                      selectedItem.reportType === 'Temuan' ? 'Ditemukan' : 'Dicari'
                    )
                  }
                  className="py-3 rounded-2xl bg-[#A9C7E8]/70 text-[#0F172A] font-semibold text-xs active:scale-95 transition-all"
                >
                  Buka Kembali
                </button>
              )}
              <button
                type="button"
                onClick={() => deleteItem(selectedItem.id)}
                className="py-3 rounded-2xl bg-red-50 text-red-700 border border-red-200 font-semibold text-xs flex items-center justify-center gap-1.5 hover:bg-red-100 active:scale-95 transition-all"
              >
                <Trash2 className="w-4 h-4" />
                <span>Hapus Laporan</span>
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => startOrOpenChatForItem(selectedItem, true)}
              className="w-full py-3.5 rounded-2xl bg-[#163A2C] text-[#FFFDF7] font-semibold text-sm flex items-center justify-center gap-2 shadow-lg shadow-[#163A2C]/20 hover:bg-[#1e4b39] active:scale-95 transition-all"
            >
              <MessageCircle className="w-4 h-4 text-[#FFE3A3]" />
              <span>
                Chat dengan {selectedItem.reportType === 'Temuan' ? 'Penemu' : 'Pelapor'}
              </span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
