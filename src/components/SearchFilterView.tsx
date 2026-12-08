import React, { useMemo, useState } from 'react';
import { Filter, MapPin, RotateCcw, Search } from 'lucide-react';
import { useTemuKampus } from '../context/TemuKampusContext';
import { ITEM_CATEGORIES, UNJ_LOCATIONS, UNJ_ZONES } from '../data/unjLocations';
import { ItemCategory, ItemStatus, UnjZoneName } from '../types/temuKampus';
import { filterItems } from '../utils/temuKampusLogic';
import { ItemCard } from './ItemVisualCard';

export const SearchFilterView: React.FC = () => {
  const { items, setSelectedItem } = useTemuKampus();
  const [query, setQuery] = useState('');
  const [status, setStatus] = useState<ItemStatus | 'Semua'>('Semua');
  const [category, setCategory] = useState<ItemCategory | 'Semua'>('Semua');
  const [zone, setZone] = useState<UnjZoneName | 'Semua'>('Semua');
  const [location, setLocation] = useState<string | 'Semua'>('Semua');

  const locationsInSelectedZone = useMemo(() => {
    if (zone === 'Semua') return UNJ_LOCATIONS;
    return UNJ_LOCATIONS.filter((l) => l.zone === zone);
  }, [zone]);

  const results = useMemo(
    () =>
      filterItems(items, {
        query,
        status,
        category,
        zone,
        location,
      }),
    [items, query, status, category, zone, location]
  );

  const resetFilters = () => {
    setQuery('');
    setStatus('Semua');
    setCategory('Semua');
    setZone('Semua');
    setLocation('Semua');
  };

  return (
    <div className="p-4 space-y-4 pb-24">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-lg font-extrabold text-[#0F172A]">
            Cari & Filter Lokasi
          </h1>
          <p className="text-xs text-slate-600">
            16 titik resmi di 4 zona kampus UNJ
          </p>
        </div>
        <button
          type="button"
          onClick={resetFilters}
          className="h-9 px-3 rounded-2xl liquid-glass-button text-xs font-semibold text-slate-700 flex items-center gap-1.5"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Reset</span>
        </button>
      </div>

      {/* Keyword Search Input */}
      <div className="relative">
        <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
        <input
          type="search"
          aria-label="Cari nama barang atau lokasi"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Ketik nama barang, cth: Earbuds, KTM, Kunci..."
          className="w-full pl-10 pr-4 py-3 rounded-2xl bg-white/85 border border-white text-xs text-[#0F172A] shadow-sm focus:outline-none focus:ring-2 focus:ring-[#A9C7E8]"
        />
      </div>

      {/* Filters Panel */}
      <div className="rounded-3xl liquid-glass p-3.5 space-y-3">
        <div className="flex items-center gap-1.5 text-xs font-semibold text-[#163A2C]">
          <Filter className="w-3.5 h-3.5" />
          <span>Saring Kategori & Zona Kampus</span>
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          <div>
            <label htmlFor="filter-status" className="block text-[11px] font-medium text-slate-600 mb-1">
              Status
            </label>
            <select
              id="filter-status"
              value={status}
              onChange={(e) => setStatus(e.target.value as ItemStatus | 'Semua')}
              className="w-full px-2.5 py-2 rounded-xl bg-white/90 border border-slate-200 text-xs text-[#0F172A]"
            >
              <option value="Semua">Semua Status</option>
              <option value="Dicari">Dicari</option>
              <option value="Ditemukan">Ditemukan</option>
              <option value="Selesai">Selesai</option>
            </select>
          </div>

          <div>
            <label htmlFor="filter-category" className="block text-[11px] font-medium text-slate-600 mb-1">
              Kategori
            </label>
            <select
              id="filter-category"
              value={category}
              onChange={(e) => setCategory(e.target.value as ItemCategory | 'Semua')}
              className="w-full px-2.5 py-2 rounded-xl bg-white/90 border border-slate-200 text-xs text-[#0F172A]"
            >
              <option value="Semua">Semua Kategori</option>
              {ITEM_CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* 4 Zona Selector */}
        <div>
          <label htmlFor="filter-zone" className="block text-[11px] font-medium text-slate-600 mb-1">
            Zona Kampus UNJ
          </label>
          <select
            id="filter-zone"
            value={zone}
            onChange={(e) => {
              setZone(e.target.value as UnjZoneName | 'Semua');
              setLocation('Semua');
            }}
            className="w-full px-2.5 py-2 rounded-xl bg-white/90 border border-slate-200 text-xs text-[#0F172A]"
          >
            <option value="Semua">Semua Zona (16 Titik)</option>
            {UNJ_ZONES.map((z) => (
              <option key={z} value={z}>
                {z}
              </option>
            ))}
          </select>
        </div>

        {/* Specific 16 Locations Dropdown */}
        <div>
          <label htmlFor="filter-location" className="block text-[11px] font-medium text-slate-600 mb-1">
            Titik Lokasi Spesifik
          </label>
          <div className="relative">
            <MapPin className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <select
              id="filter-location"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="w-full pl-8 pr-2.5 py-2 rounded-xl bg-white/90 border border-slate-200 text-xs text-[#0F172A]"
            >
              <option value="Semua">Semua Titik Lokasi</option>
              {UNJ_ZONES.filter((z) => zone === 'Semua' || z === zone).map((z) => (
                <optgroup key={z} label={z}>
                  {locationsInSelectedZone
                    .filter((l) => l.zone === z)
                    .map((loc) => (
                      <option key={loc.id} value={loc.name}>
                        {loc.name}
                      </option>
                    ))}
                </optgroup>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Results Header & List */}
      <div className="flex items-center justify-between text-xs text-slate-600 px-1">
        <span className="font-semibold text-[#0F172A] tabular-nums">
          {results.length} barang ditemukan
        </span>
        {location !== 'Semua' && <span className="truncate max-w-[180px]">{location}</span>}
      </div>

      <div className="space-y-3">
        {results.length === 0 ? (
          <div className="rounded-3xl liquid-glass p-6 text-center space-y-2">
            <p className="font-display text-sm font-bold text-[#0F172A]">
              Tidak ada barang yang cocok
            </p>
            <p className="text-xs text-slate-600">
              Coba hapus kata kunci atau ubah filter zona lokasi UNJ.
            </p>
          </div>
        ) : (
          results.map((item) => (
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
