import React, { useState } from 'react';
import { Camera, CheckCircle2, ImagePlus, MapPin, Trash2 } from 'lucide-react';
import { useTemuKampus } from '../context/TemuKampusContext';
import { ITEM_CATEGORIES, UNJ_LOCATIONS, UNJ_ZONES } from '../data/unjLocations';
import { ItemCategory } from '../types/temuKampus';
import { validateReportInput } from '../utils/temuKampusLogic';

export const ReportFormView: React.FC = () => {
  const { createReport } = useTemuKampus();
  const [reportType, setReportType] = useState<'Temuan' | 'Hilang'>('Temuan');
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<ItemCategory | ''>('');
  const [location, setLocation] = useState('');
  const [eventTime, setEventTime] = useState('');
  const [description, setDescription] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setImageUrl(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const check = validateReportInput({
      reportType,
      title,
      category,
      location,
      eventTime,
      description,
    });
    if (!check.valid) {
      setErrors(check.errors);
      return;
    }
    setErrors({});
    createReport({
      reportType,
      title,
      category: category as ItemCategory,
      location,
      eventTime,
      description,
      imageUrl: imageUrl || undefined,
    });
    setTitle('');
    setCategory('');
    setLocation('');
    setEventTime('');
    setDescription('');
    setImageUrl('');
  };

  return (
    <div className="p-4 space-y-4 pb-24">
      <div>
        <h1 className="font-display text-lg font-extrabold text-[#0F172A]">
          Buat Laporan Kampus
        </h1>
        <p className="text-xs text-slate-600">
          Lengkapi detail agar pemilik atau penemu mudah mengenali barang
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-3.5" noValidate>
        {/* Sliding Pill Type Toggle */}
        <div className="relative grid grid-cols-2 p-1 rounded-2xl bg-slate-900/5 border border-white/75">
          <div
            className={`absolute top-1 bottom-1 left-1 w-[calc(50%-4px)] rounded-xl bg-white shadow-sm transition-transform duration-300 ease-out ${
              reportType === 'Hilang' ? 'translate-x-full' : 'translate-x-0'
            }`}
          />
          <button
            type="button"
            onClick={() => setReportType('Temuan')}
            className={`relative z-10 py-2.5 text-xs font-semibold rounded-xl transition-colors ${
              reportType === 'Temuan' ? 'text-[#0F2942]' : 'text-slate-600'
            }`}
          >
            Barang Temuan
          </button>
          <button
            type="button"
            onClick={() => setReportType('Hilang')}
            className={`relative z-10 py-2.5 text-xs font-semibold rounded-xl transition-colors ${
              reportType === 'Hilang' ? 'text-[#5C3D00]' : 'text-slate-600'
            }`}
          >
            Barang Hilang
          </button>
        </div>

        {/* Nama Barang */}
        <div className="rounded-2xl liquid-glass p-3.5 space-y-3">
          <div>
            <label htmlFor="report-title" className="block text-xs font-semibold text-slate-700 mb-1">
              Nama Barang
            </label>
            <input
              id="report-title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Contoh: Payung Lipat Biru / KTM UNJ"
              className="w-full px-3 py-2.5 rounded-xl bg-white/90 border border-slate-200 text-xs text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#A9C7E8]"
            />
            {errors.title && (
              <p role="alert" className="text-[11px] text-red-600 mt-1">
                {errors.title}
              </p>
            )}
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <div>
              <label htmlFor="report-category" className="block text-xs font-semibold text-slate-700 mb-1">
                Kategori
              </label>
              <select
                id="report-category"
                value={category}
                onChange={(e) => setCategory(e.target.value as ItemCategory)}
                className="w-full px-2.5 py-2.5 rounded-xl bg-white/90 border border-slate-200 text-xs text-[#0F172A]"
              >
                <option value="">Pilih kategori</option>
                {ITEM_CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
              {errors.category && (
                <p role="alert" className="text-[11px] text-red-600 mt-1">
                  {errors.category}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="report-time" className="block text-xs font-semibold text-slate-700 mb-1">
                Waktu Kejadian
              </label>
              <input
                id="report-time"
                type="text"
                value={eventTime}
                onChange={(e) => setEventTime(e.target.value)}
                placeholder="Hari ini, 13:30 WIB"
                className="w-full px-2.5 py-2.5 rounded-xl bg-white/90 border border-slate-200 text-xs text-[#0F172A]"
              />
              {errors.eventTime && (
                <p role="alert" className="text-[11px] text-red-600 mt-1">
                  {errors.eventTime}
                </p>
              )}
            </div>
          </div>

          {/* 16 Lokasi UNJ Grouped by 4 Zona */}
          <div>
            <label htmlFor="report-location" className="block text-xs font-semibold text-slate-700 mb-1">
              Lokasi Kampus UNJ (16 Titik)
            </label>
            <div className="relative">
              <MapPin className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <select
                id="report-location"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full pl-8 pr-3 py-2.5 rounded-xl bg-white/90 border border-slate-200 text-xs text-[#0F172A]"
              >
                <option value="">Pilih titik lokasi UNJ</option>
                {UNJ_ZONES.map((zone) => (
                  <optgroup key={zone} label={zone}>
                    {UNJ_LOCATIONS.filter((loc) => loc.zone === zone).map((loc) => (
                      <option key={loc.id} value={loc.name}>
                        {loc.name}
                      </option>
                    ))}
                  </optgroup>
                ))}
              </select>
            </div>
            {errors.location && (
              <p role="alert" className="text-[11px] text-red-600 mt-1">
                {errors.location}
              </p>
            )}
          </div>

          {/* Deskripsi */}
          <div>
            <label htmlFor="report-description" className="block text-xs font-semibold text-slate-700 mb-1">
              Deskripsi & Ciri Barang
            </label>
            <textarea
              id="report-description"
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Jelaskan warna, merek, stiker, atau titik spesifik ditemukannya barang..."
              className="w-full px-3 py-2.5 rounded-xl bg-white/90 border border-slate-200 text-xs text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#A9C7E8]"
            />
            {errors.description && (
              <p role="alert" className="text-[11px] text-red-600 mt-1">
                {errors.description}
              </p>
            )}
          </div>

          {/* Preview Foto */}
          <div>
            <span className="block text-xs font-semibold text-slate-700 mb-1.5">
              Foto Barang (Opsional)
            </span>
            {imageUrl ? (
              <div className="relative rounded-2xl overflow-hidden border border-white">
                <img
                  src={imageUrl}
                  alt="Preview foto barang"
                  referrerPolicy="no-referrer"
                  className="w-full h-36 object-cover"
                />
                <button
                  type="button"
                  onClick={() => setImageUrl('')}
                  aria-label="Hapus preview foto"
                  className="absolute top-2 right-2 w-8 h-8 rounded-xl bg-slate-900/70 text-white flex items-center justify-center"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <label className="flex-1 py-2.5 px-3 rounded-xl bg-white/85 border border-dashed border-slate-300 text-xs font-medium text-slate-700 flex items-center justify-center gap-1.5 cursor-pointer hover:bg-white transition-colors">
                  <ImagePlus className="w-4 h-4 text-[#163A2C]" />
                  <span>Unggah Foto</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handlePhotoUpload}
                    className="sr-only"
                  />
                </label>
                <button
                  type="button"
                  onClick={() =>
                    setImageUrl('/src/assets/images/item_insulated_tumbler_1796772843526.jpg')
                  }
                  className="py-2.5 px-3 rounded-xl bg-[#A9C7E8]/45 text-[11px] font-semibold text-[#0F172A] flex items-center gap-1"
                >
                  <Camera className="w-3.5 h-3.5" />
                  <span>Contoh Foto</span>
                </button>
              </div>
            )}
          </div>
        </div>

        <button
          type="submit"
          className="w-full py-3.5 rounded-2xl bg-[#163A2C] text-[#FFFDF7] font-semibold text-sm flex items-center justify-center gap-2 shadow-lg shadow-[#163A2C]/20 hover:bg-[#1e4b39] active:scale-95 transition-all"
        >
          <CheckCircle2 className="w-4 h-4 text-[#B9DCC5]" />
          <span>Publikasikan Laporan</span>
        </button>
      </form>
    </div>
  );
};
