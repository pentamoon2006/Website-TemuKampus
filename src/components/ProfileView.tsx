import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Instagram,
  LogOut,
  Mail,
  Phone,
  Save,
  Trash2,
  UserCheck,
} from 'lucide-react';
import { useTemuKampus } from '../context/TemuKampusContext';
import { getStatusStyle, ItemThumbnail } from './ItemVisualCard';

export const ProfileView: React.FC = () => {
  const {
    currentUser,
    items,
    updateInstagram,
    updateItemStatus,
    deleteItem,
    setSelectedItem,
    logout,
  } = useTemuKampus();

  const [igInput, setIgInput] = useState(currentUser?.instagram || '');
  const [savedFeedback, setSavedFeedback] = useState(false);

  useEffect(() => {
    setIgInput(currentUser?.instagram || '');
  }, [currentUser?.instagram]);

  if (!currentUser) return null;

  const myItems = items.filter((item) => item.authorId === currentUser.id);

  const handleSaveInstagram = (e: React.FormEvent) => {
    e.preventDefault();
    updateInstagram(igInput);
    setSavedFeedback(true);
    window.setTimeout(() => setSavedFeedback(false), 2500);
  };

  return (
    <div className="p-4 space-y-4 pb-24">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-lg font-extrabold text-[#0F172A]">
            Profil Mahasiswa
          </h1>
          <p className="text-xs text-slate-600">
            Identitas & riwayat laporan kampus UNJ
          </p>
        </div>
        <button
          type="button"
          onClick={logout}
          className="h-9 px-3 rounded-2xl bg-red-50 border border-red-200 text-red-700 text-xs font-semibold flex items-center gap-1.5 hover:bg-red-100 active:scale-95 transition-all"
        >
          <LogOut className="w-3.5 h-3.5" />
          <span>Logout</span>
        </button>
      </div>

      {/* Student ID Card */}
      <div className="rounded-3xl bg-[#163A2C] text-[#FFFDF7] p-5 shadow-lg space-y-3">
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-2xl bg-[#FFFDF7]/15 border border-white/25 flex items-center justify-center shrink-0">
            <UserCheck className="w-6 h-6 text-[#FFE3A3]" />
          </div>
          <div className="min-w-0">
            <p className="text-[11px] text-[#B9DCC5] font-medium">
              Kartu Identitas Kampus UNJ
            </p>
            <h2 className="font-display text-base font-bold truncate">
              {currentUser.fullName}
            </h2>
            <p className="text-xs text-slate-300 font-mono tabular-nums">
              NIM {currentUser.nim}
            </p>
          </div>
        </div>

        <div className="pt-3 border-t border-white/15 grid grid-cols-1 gap-1.5 text-xs text-slate-200">
          <p className="flex items-center gap-2">
            <Phone className="w-3.5 h-3.5 text-[#A9C7E8] shrink-0" />
            <span className="tabular-nums">{currentUser.phone}</span>
          </p>
          <p className="flex items-center gap-2 truncate">
            <Mail className="w-3.5 h-3.5 text-[#FFE3A3] shrink-0" />
            <span className="truncate">{currentUser.email}</span>
          </p>
        </div>
      </div>

      {/* Edit Instagram Username Form */}
      <form
        onSubmit={handleSaveInstagram}
        className="rounded-3xl liquid-glass p-4 space-y-2.5"
      >
        <div className="flex items-center justify-between">
          <label
            htmlFor="profile-instagram"
            className="text-xs font-bold text-[#0F172A] flex items-center gap-1.5"
          >
            <Instagram className="w-4 h-4 text-pink-600" />
            <span>Username Instagram</span>
          </label>
          {savedFeedback && (
            <span className="text-[11px] font-semibold text-[#163A2C]">
              Tersimpan & tersinkron!
            </span>
          )}
        </div>
        <p className="text-[11px] text-slate-600">
          Perubahan otomatis tersinkronisasi ke seluruh laporan yang kamu buat.
        </p>
        <div className="flex items-center gap-2">
          <input
            id="profile-instagram"
            type="text"
            value={igInput}
            onChange={(e) => setIgInput(e.target.value)}
            placeholder="@username_instagram"
            className="flex-1 min-w-0 px-3 py-2.5 rounded-xl bg-white/90 border border-slate-200 text-xs text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#A9C7E8]"
          />
          <button
            type="submit"
            className="px-4 py-2.5 rounded-xl bg-[#163A2C] text-[#FFFDF7] text-xs font-semibold flex items-center gap-1.5 hover:bg-[#1e4b39] active:scale-95 transition-all shrink-0"
          >
            <Save className="w-3.5 h-3.5" />
            <span>Simpan</span>
          </button>
        </div>
      </form>

      {/* My Reports History */}
      <div className="space-y-2.5">
        <div className="flex items-center justify-between px-1">
          <h3 className="font-display text-sm font-bold text-[#0F172A]">
            Riwayat Laporan Saya
          </h3>
          <span className="text-xs font-semibold text-slate-600 tabular-nums">
            {myItems.length} laporan
          </span>
        </div>

        {myItems.length === 0 ? (
          <div className="rounded-3xl liquid-glass p-5 text-center text-xs text-slate-600">
            Kamu belum membuat laporan barang.
          </div>
        ) : (
          myItems.map((item) => {
            const st = getStatusStyle(item.status);
            return (
              <div
                key={item.id}
                className="rounded-3xl liquid-glass p-3.5 space-y-3"
              >
                <button
                  type="button"
                  onClick={() => setSelectedItem(item)}
                  className="w-full text-left flex items-center gap-3"
                >
                  <ItemThumbnail item={item} className="w-14 h-14" />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <h4 className="font-display text-xs font-bold text-[#0F172A] truncate">
                        {item.title}
                      </h4>
                      <span
                        className={`px-2 py-0.5 rounded-lg text-[10px] font-semibold border shrink-0 ${st.bg} ${st.text} ${st.border}`}
                      >
                        {item.status}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-600 truncate mt-0.5">
                      {item.location}
                    </p>
                    <p className="text-[10px] text-slate-500 mt-0.5">
                      IG tampil: {item.authorInstagram || 'Instagram belum ditambahkan'}
                    </p>
                  </div>
                </button>

                <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-900/10">
                  {item.status !== 'Selesai' ? (
                    <button
                      type="button"
                      onClick={() => updateItemStatus(item.id, 'Selesai')}
                      className="py-2 rounded-xl bg-[#B9DCC5]/80 text-[#163A2C] text-[11px] font-semibold flex items-center justify-center gap-1 hover:brightness-95 transition-all"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>Ubah ke Selesai</span>
                    </button>
                  ) : (
                    <div className="py-2 rounded-xl bg-[#B9DCC5]/40 text-[#163A2C] text-[11px] font-semibold text-center">
                      Dikembalikan
                    </div>
                  )}
                  <button
                    type="button"
                    onClick={() => deleteItem(item.id)}
                    aria-label={`Hapus laporan ${item.title}`}
                    className="py-2 rounded-xl bg-red-50 text-red-700 border border-red-200 text-[11px] font-semibold flex items-center justify-center gap-1 hover:bg-red-100 transition-all"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Hapus</span>
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};
