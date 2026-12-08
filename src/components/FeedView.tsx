import React, { useState } from 'react';
import { Plus, Search } from 'lucide-react';
import { useTemuKampus } from '../context/TemuKampusContext';
import { ItemStatus } from '../types/temuKampus';
import { ItemCard } from './ItemVisualCard';
import { TemuKampusLogo } from './TemuKampusLogo';

const STATUS_TABS: Array<ItemStatus | 'Semua'> = [
  'Semua',
  'Dicari',
  'Ditemukan',
  'Selesai',
];

export const FeedView: React.FC = () => {
  const { currentUser, items, setSelectedItem, setActiveTab } = useTemuKampus();
  const [statusFilter, setStatusFilter] = useState<ItemStatus | 'Semua'>('Semua');

  const filtered =
    statusFilter === 'Semua'
      ? items
      : items.filter((item) => item.status === statusFilter);

  const countDicari = items.filter((i) => i.status === 'Dicari').length;
  const countDitemukan = items.filter((i) => i.status === 'Ditemukan').length;
  const countSelesai = items.filter((i) => i.status === 'Selesai').length;

  const activeIdx = STATUS_TABS.indexOf(statusFilter);

  return (
    <div className="p-4 space-y-4 pb-24">
      {/* Compact Header */}
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 min-w-0">
          <TemuKampusLogo size={38} />
          <div className="min-w-0">
            <p className="text-[11px] font-medium text-slate-500">
              Kampus UNJ · Halo, {currentUser?.fullName.split(' ')[0] ?? 'Mahasiswa'}
            </p>
            <h1 className="font-display text-lg font-extrabold text-[#0F172A] truncate">
              Beranda TemuKampus
            </h1>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setActiveTab('report')}
          aria-label="Buat laporan baru"
          className="h-10 px-3.5 rounded-2xl bg-[#163A2C] text-[#FFFDF7] text-xs font-semibold flex items-center gap-1.5 shadow-sm hover:bg-[#1f4d3b] active:scale-95 transition-all shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>Lapor</span>
        </button>
      </div>

      {/* Quick Search Trigger */}
      <button
        type="button"
        onClick={() => setActiveTab('search')}
        className="w-full px-4 py-3 rounded-2xl liquid-glass text-left flex items-center gap-2.5 text-slate-500 hover:text-slate-800 transition-colors"
      >
        <Search className="w-4 h-4 text-[#163A2C] shrink-0" />
        <span className="text-xs font-medium truncate">
          Cari barang atau filter 16 titik lokasi UNJ...
        </span>
      </button>

      {/* Summary Cards */}
      <div className="grid grid-cols-3 gap-2">
        <div className="rounded-2xl bg-[#FFE3A3]/70 border border-white/80 p-2.5 text-center">
          <p className="font-display text-lg font-extrabold text-[#5C3D00] tabular-nums">
            {countDicari}
          </p>
          <p className="text-[11px] font-semibold text-[#5C3D00]">Dicari</p>
        </div>
        <div className="rounded-2xl bg-[#A9C7E8]/70 border border-white/80 p-2.5 text-center">
          <p className="font-display text-lg font-extrabold text-[#0F2942] tabular-nums">
            {countDitemukan}
          </p>
          <p className="text-[11px] font-semibold text-[#0F2942]">Ditemukan</p>
        </div>
        <div className="rounded-2xl bg-[#B9DCC5]/70 border border-white/80 p-2.5 text-center">
          <p className="font-display text-lg font-extrabold text-[#163A2C] tabular-nums">
            {countSelesai}
          </p>
          <p className="text-[11px] font-semibold text-[#163A2C]">Selesai</p>
        </div>
      </div>

      {/* Sliding Pill Status Filter */}
      <div className="relative grid grid-cols-4 p-1 rounded-2xl bg-slate-900/5 border border-white/75">
        <div
          style={{ transform: `translateX(${activeIdx * 100}%)` }}
          className="absolute top-1 bottom-1 left-1 w-[calc(25%-4px)] rounded-xl bg-white shadow-sm transition-transform duration-300 ease-out pointer-events-none"
        />
        {STATUS_TABS.map((tab) => (
          <button
            key={tab}
            type="button"
            onClick={() => setStatusFilter(tab)}
            className={`relative z-10 py-2 text-[11px] font-semibold rounded-xl transition-colors ${
              statusFilter === tab ? 'text-[#0F172A]' : 'text-slate-600'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Items List */}
      <div className="space-y-3">
        {filtered.length === 0 ? (
          <div className="rounded-3xl liquid-glass p-6 text-center space-y-2">
            <p className="font-display text-sm font-bold text-[#0F172A]">
              Belum ada laporan di status ini
            </p>
            <p className="text-xs text-slate-600">
              Coba pilih filter status lain atau buat laporan baru.
            </p>
          </div>
        ) : (
          filtered.map((item) => (
            <ItemCard
              key={item.id}
              item={item}
              onSelect={(selected) => setSelectedItem(selected)}
            />
          ))
        )}
      </div>
    </div>
  );
};
