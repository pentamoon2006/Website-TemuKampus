import React, { useEffect, useState } from 'react';
import { ArrowRight, CheckCircle2, Lock, Mail, Phone, Sparkles, User, X } from 'lucide-react';
import { useTemuKampus } from '../context/TemuKampusContext';
import { DEMO_USER } from '../data/seedData';
import { validateRegistrationInput } from '../utils/temuKampusLogic';
import { TemuKampusLogo } from './TemuKampusLogo';

export const AuthModal: React.FC = () => {
  const {
    authModalOpen,
    authModalInitialTab,
    closeAuthModal,
    login,
    loginDemo,
    register,
  } = useTemuKampus();

  const [tab, setTab] = useState<'login' | 'register'>(authModalInitialTab);
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');

  const [fullName, setFullName] = useState('');
  const [nim, setNim] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [instagram, setInstagram] = useState('');
  const [regErrors, setRegErrors] = useState<Record<string, string>>({});
  const [regServerError, setRegServerError] = useState('');

  useEffect(() => {
    if (authModalOpen) {
      setTab(authModalInitialTab);
      setLoginError('');
      setRegErrors({});
      setRegServerError('');
    }
  }, [authModalOpen, authModalInitialTab]);

  if (!authModalOpen) return null;

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!identifier.trim() || !password) {
      setLoginError('Isi NIM atau email kampus serta kata sandi.');
      return;
    }
    const res = login(identifier, password);
    if (!res.ok) {
      setLoginError(res.error || 'Gagal masuk.');
    }
  };

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setRegServerError('');
    const check = validateRegistrationInput({
      fullName,
      nim,
      phone,
      email,
      password: regPassword,
    });
    if (!check.valid) {
      setRegErrors(check.errors);
      return;
    }
    setRegErrors({});
    const res = register({
      fullName,
      nim,
      phone,
      email,
      password: regPassword,
      instagram,
    });
    if (!res.ok) {
      setRegServerError(res.error || 'Gagal mendaftar.');
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/45 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="auth-modal-title"
    >
      <div className="relative w-full max-w-md rounded-3xl liquid-glass p-6 sm:p-7 max-h-[92vh] overflow-y-auto ios-scroll">
        <button
          type="button"
          onClick={closeAuthModal}
          aria-label="Tutup jendela masuk"
          className="absolute top-4 right-4 w-10 h-10 rounded-2xl liquid-glass-button flex items-center justify-center text-slate-700"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="flex items-center gap-3.5 mb-5">
          <TemuKampusLogo size={46} />
          <div>
            <h2
              id="auth-modal-title"
              className="font-display text-xl font-bold text-[#0F172A]"
            >
              Portal Mahasiswa UNJ
            </h2>
            <p className="text-xs text-slate-600">
              TemuKampus · Hilang Dicari, Ditemukan Kembali
            </p>
          </div>
        </div>

        {/* Sliding Pill Tab Switcher */}
        <div className="relative grid grid-cols-2 p-1 rounded-2xl bg-slate-900/5 border border-white/70 mb-5">
          <div
            className={`absolute top-1 bottom-1 left-1 w-[calc(50%-4px)] rounded-xl bg-white shadow-sm transition-transform duration-300 ease-out ${
              tab === 'register' ? 'translate-x-full' : 'translate-x-0'
            }`}
          />
          <button
            type="button"
            onClick={() => setTab('login')}
            className={`relative z-10 py-2.5 text-sm font-semibold rounded-xl transition-colors ${
              tab === 'login' ? 'text-[#0F172A]' : 'text-slate-600'
            }`}
          >
            Masuk
          </button>
          <button
            type="button"
            onClick={() => setTab('register')}
            className={`relative z-10 py-2.5 text-sm font-semibold rounded-xl transition-colors ${
              tab === 'register' ? 'text-[#0F172A]' : 'text-slate-600'
            }`}
          >
            Daftar Akun
          </button>
        </div>

        {/* 1-Click Demo Account Banner */}
        <button
          type="button"
          onClick={loginDemo}
          className="w-full mb-5 p-3.5 rounded-2xl bg-gradient-to-r from-[#A9C7E8]/55 via-[#B9DCC5]/45 to-[#FFE3A3]/55 border-t border-l border-white/90 shadow-sm hover:-translate-y-0.5 active:scale-95 transition-all text-left flex items-center justify-between gap-3"
        >
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-2xl bg-[#163A2C] text-[#FFFDF7] flex items-center justify-center shrink-0">
              <Sparkles className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <p className="text-xs font-semibold text-[#163A2C]">
                Masuk Cepat: {DEMO_USER.fullName} (Demo)
              </p>
              <p className="text-[11px] text-slate-700 truncate">
                NIM {DEMO_USER.nim} · {DEMO_USER.instagram}
              </p>
            </div>
          </div>
          <ArrowRight className="w-4 h-4 text-[#163A2C] shrink-0" />
        </button>

        {tab === 'login' ? (
          <form onSubmit={handleLoginSubmit} className="space-y-3.5">
            <div>
              <label
                htmlFor="login-identifier"
                className="block text-xs font-semibold text-slate-700 mb-1.5"
              >
                NIM atau Email Kampus UNJ
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  id="login-identifier"
                  type="text"
                  value={identifier}
                  onChange={(e) => setIdentifier(e.target.value)}
                  placeholder="1414425024 atau nama@mhs.unj.ac.id"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white/85 border border-slate-200 text-sm text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#A9C7E8]"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="login-password"
                className="block text-xs font-semibold text-slate-700 mb-1.5"
              >
                Kata Sandi
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  id="login-password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Masukkan kata sandi"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white/85 border border-slate-200 text-sm text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#A9C7E8]"
                />
              </div>
              <p className="mt-1 text-[11px] text-slate-500">
                Akun demo menggunakan sandi <span className="font-mono font-medium">unj2026</span> atau klik tombol Masuk Cepat di atas.
              </p>
            </div>

            {loginError && (
              <p role="alert" className="text-xs font-medium text-red-700 bg-red-50 border border-red-200 rounded-xl px-3 py-2">
                {loginError}
              </p>
            )}

            <button
              type="submit"
              className="w-full py-3 rounded-2xl bg-[#163A2C] text-[#FFFDF7] font-semibold text-sm hover:bg-[#1f4d3b] active:scale-95 transition-all shadow-md"
            >
              Masuk ke TemuKampus
            </button>
          </form>
        ) : (
          <form onSubmit={handleRegisterSubmit} className="space-y-3">
            <div>
              <label htmlFor="reg-fullname" className="block text-xs font-semibold text-slate-700 mb-1">
                Nama Lengkap
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  id="reg-fullname"
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Nama lengkap mahasiswa"
                  className="w-full pl-10 pr-3.5 py-2.5 rounded-xl bg-white/85 border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#A9C7E8]"
                />
              </div>
              {regErrors.fullName && <p className="text-[11px] text-red-600 mt-1">{regErrors.fullName}</p>}
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="reg-nim" className="block text-xs font-semibold text-slate-700 mb-1">
                  NIM
                </label>
                <input
                  id="reg-nim"
                  type="text"
                  value={nim}
                  onChange={(e) => setNim(e.target.value)}
                  placeholder="1414425024"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white/85 border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#A9C7E8]"
                />
                {regErrors.nim && <p className="text-[11px] text-red-600 mt-1">{regErrors.nim}</p>}
              </div>
              <div>
                <label htmlFor="reg-phone" className="block text-xs font-semibold text-slate-700 mb-1">
                  No. WhatsApp
                </label>
                <div className="relative">
                  <Phone className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    id="reg-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="0858..."
                    className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-white/85 border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#A9C7E8]"
                  />
                </div>
                {regErrors.phone && <p className="text-[11px] text-red-600 mt-1">{regErrors.phone}</p>}
              </div>
            </div>

            <div>
              <label htmlFor="reg-email" className="block text-xs font-semibold text-slate-700 mb-1">
                Email Kampus UNJ
              </label>
              <input
                id="reg-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="nama@mhs.unj.ac.id"
                className="w-full px-3.5 py-2.5 rounded-xl bg-white/85 border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#A9C7E8]"
              />
              {regErrors.email && <p className="text-[11px] text-red-600 mt-1">{regErrors.email}</p>}
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="reg-instagram" className="block text-xs font-semibold text-slate-700 mb-1">
                  Instagram (Opsional)
                </label>
                <input
                  id="reg-instagram"
                  type="text"
                  value={instagram}
                  onChange={(e) => setInstagram(e.target.value)}
                  placeholder="@username"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white/85 border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#A9C7E8]"
                />
              </div>
              <div>
                <label htmlFor="reg-password" className="block text-xs font-semibold text-slate-700 mb-1">
                  Kata Sandi
                </label>
                <input
                  id="reg-password"
                  type="password"
                  value={regPassword}
                  onChange={(e) => setRegPassword(e.target.value)}
                  placeholder="Min. 5 karakter"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white/85 border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#A9C7E8]"
                />
                {regErrors.password && <p className="text-[11px] text-red-600 mt-1">{regErrors.password}</p>}
              </div>
            </div>

            {regServerError && (
              <p role="alert" className="text-xs font-medium text-red-700 bg-red-50 border border-red-200 rounded-xl px-3 py-2">
                {regServerError}
              </p>
            )}

            <button
              type="submit"
              className="w-full py-3 rounded-2xl bg-[#163A2C] text-[#FFFDF7] font-semibold text-sm hover:bg-[#1f4d3b] active:scale-95 transition-all flex items-center justify-center gap-2 shadow-md"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>Daftar & Masuk Sekarang</span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
