import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  FilePlus2,
  Instagram,
  MapPin,
  MessageCircle,
  Search,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { useTemuKampus } from '../context/TemuKampusContext';
import { TESTIMONIALS } from '../data/seedData';
import { AnimatedFooter } from './AnimatedFooter';
import { TemuKampusLogo } from './TemuKampusLogo';

const NAV_ITEMS = [
  { id: 'hero', label: 'Beranda' },
  { id: 'cara-kerja', label: 'Cara Kerja' },
  { id: 'fitur', label: 'Fitur' },
  { id: 'tentang', label: 'Tentang Kami' },
];

function useAnimatedCounter(target: number, active: boolean, duration = 1200) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!active) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setValue(target);
      return;
    }
    let frameId = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(eased * target));
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };
    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [target, active, duration]);

  return value;
}

export const LandingPage: React.FC = () => {
  const { openAuthModal, loginDemo, items } = useTemuKampus();
  const [activeNav, setActiveNav] = useState('hero');
  const [scrolled, setScrolled] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const [mouseOffset, setMouseOffset] = useState({ x: 0, y: 0 });
  const [statsVisible, setStatsVisible] = useState(false);
  const [testimonialIdx, setTestimonialIdx] = useState(0);

  const statsRef = useRef<HTMLDivElement | null>(null);
  const rafRef = useRef<number | null>(null);
  const latestScrollRef = useRef(0);

  // 60fps requestAnimationFrame scroll parallax & navbar shrink
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const updateOnScroll = () => {
      rafRef.current = null;
      const y = latestScrollRef.current;
      setScrolled(y > 28);
      if (!prefersReduced) {
        setScrollY(y);
      }
    };

    const onScroll = () => {
      latestScrollRef.current = window.scrollY;
      if (rafRef.current === null) {
        rafRef.current = requestAnimationFrame(updateOnScroll);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  // Intersection Observer for reveal-up elements & stats counter
  useEffect(() => {
    const revealEls = document.querySelectorAll('.reveal-up');
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
          }
        });
      },
      { threshold: 0.14 }
    );
    revealEls.forEach((el) => io.observe(el));

    const statsEl = statsRef.current;
    let statsIo: IntersectionObserver | null = null;
    if (statsEl) {
      statsIo = new IntersectionObserver(
        (entries) => {
          if (entries[0]?.isIntersecting) {
            setStatsVisible(true);
          }
        },
        { threshold: 0.25 }
      );
      statsIo.observe(statsEl);
    }

    return () => {
      io.disconnect();
      statsIo?.disconnect();
    };
  }, []);

  const handleHeroMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setMouseOffset({ x: nx * 18, y: ny * 14 });
  };

  const scrollToSection = (sectionId: string) => {
    setActiveNav(sectionId);
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const countZones = useAnimatedCounter(16, statsVisible);
  const countReturnRate = useAnimatedCounter(94, statsVisible);
  const countReports = useAnimatedCounter(128 + items.length, statsVisible);

  const activeNavIndex = Math.max(
    0,
    NAV_ITEMS.findIndex((item) => item.id === activeNav)
  );

  return (
    <div className="min-h-screen flex flex-col aurora-mesh text-[#0F172A] overflow-x-clip">
      {/* Desktop Sticky Liquid Glass Top Navigation (Strict 3-Zone Contract) */}
      <header
        className={`sticky top-0 z-40 transition-all duration-300 ${
          scrolled ? 'py-2.5 px-4 sm:px-6' : 'py-4 px-4 sm:px-8'
        }`}
      >
        <div
          className={`max-w-6xl mx-auto flex items-center justify-between gap-8 rounded-2xl transition-all duration-300 ${
            scrolled
              ? 'liquid-glass px-5 py-2.5 shadow-lg'
              : 'bg-[#FFFDF7]/55 backdrop-blur-xl border border-white/75 px-5 py-3'
          }`}
        >
          {/* Zone 1: Single-line Brand Wordmark */}
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('hero');
            }}
            className="flex items-center gap-2.5 whitespace-nowrap shrink-0"
          >
            <TemuKampusLogo size={34} />
            <span className="font-display text-lg font-extrabold tracking-tight text-[#163A2C]">
              TemuKampus
            </span>
          </a>

          {/* Zone 2: Sliding Pill Desktop Navigation */}
          <nav
            aria-label="Navigasi Utama"
            className="hidden md:flex items-center relative p-1 rounded-2xl bg-slate-900/5 border border-white/60"
          >
            <div
              style={{
                width: '108px',
                transform: `translateX(${activeNavIndex * 108}px)`,
              }}
              className="absolute top-1 bottom-1 left-1 rounded-xl bg-white/90 shadow-sm border border-white transition-transform duration-300 ease-out pointer-events-none"
            />
            {NAV_ITEMS.map((item) => {
              const isActive = activeNav === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(item.id);
                  }}
                  className={`relative z-10 w-[108px] text-center py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors ${
                    isActive ? 'text-[#163A2C] font-semibold' : 'text-slate-600 hover:text-[#0F172A]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Single Primary Action */}
          <div className="shrink-0">
            <button
              type="button"
              onClick={() => openAuthModal('login')}
              className="liquid-glass-button px-5 py-2.5 rounded-2xl text-sm font-semibold text-[#163A2C] whitespace-nowrap shrink-0"
            >
              Masuk Aplikasi
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* HERO SECTION WITH MULTI-LAYERED PARALLAX */}
        <section
          id="hero"
          onMouseMove={handleHeroMouseMove}
          className="relative pt-10 pb-20 md:pt-16 md:pb-28 px-5 sm:px-8 overflow-hidden"
        >
          {/* Parallax Layer 0.2x: Soft Pastel Blobs */}
          <div
            aria-hidden="true"
            style={{
              transform: `translate3d(0, ${scrollY * 0.2}px, 0)`,
              background:
                'radial-gradient(circle, rgba(169,199,232,0.5) 0%, rgba(169,199,232,0) 70%)',
            }}
            className="pointer-events-none absolute -top-20 -left-24 w-[420px] h-[420px] rounded-full will-change-transform"
          />
          <div
            aria-hidden="true"
            style={{
              transform: `translate3d(0, ${scrollY * 0.35}px, 0)`,
              background:
                'radial-gradient(circle, rgba(255,227,163,0.52) 0%, rgba(255,227,163,0) 70%)',
            }}
            className="pointer-events-none absolute top-6 -right-20 w-[460px] h-[460px] rounded-full will-change-transform"
          />
          {/* Parallax Layer 0.5x: Subtle Dot Matrix */}
          <div
            aria-hidden="true"
            style={{
              transform: `translate3d(0, ${scrollY * 0.14}px, 0)`,
              backgroundImage:
                'radial-gradient(rgba(22, 58, 44, 0.14) 1.25px, transparent 1.25px)',
              backgroundSize: '26px 26px',
            }}
            className="pointer-events-none absolute inset-0 opacity-45 will-change-transform"
          />
          {/* Parallax Layer 0.8x: Mint Sage Accent Blob */}
          <div
            aria-hidden="true"
            style={{
              transform: `translate3d(0, ${scrollY * -0.18}px, 0)`,
              background:
                'radial-gradient(circle, rgba(185,220,197,0.5) 0%, rgba(185,220,197,0) 70%)',
            }}
            className="pointer-events-none absolute bottom-0 left-1/3 w-[380px] h-[380px] rounded-full will-change-transform"
          />

          <div className="relative z-10 max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Hero Left Copy */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-4">
                <div className="relative animate-logo-pop sheen-overlay rounded-[28%]">
                  <TemuKampusLogo size={72} />
                </div>
                <div>
                  <p className="text-xs font-semibold text-[#163A2C] tracking-wide">
                    Universitas Negeri Jakarta · 16 Titik Zona
                  </p>
                  <p className="text-sm text-slate-600 mt-0.5">
                    Platform Lost & Found Mahasiswa UNJ
                  </p>
                </div>
              </div>

              <h1
                className="font-display font-extrabold tracking-tight text-[#0F172A] leading-[1.12] text-balance"
                style={{ fontSize: 'clamp(2.25rem, 4.2vw, 3.65rem)' }}
              >
                <span className="animated-gradient-text">TemuKampus</span> — Hilang Dicari,{' '}
                <span className="animated-gradient-text">Ditemukan Kembali</span>
              </h1>

              <p className="text-base sm:text-lg text-slate-700 leading-relaxed max-w-xl">
                Laporkan barang hilang atau temuan di lingkungan kampus UNJ dalam hitungan detik. Terhubung langsung lewat chat real-time dan profil Instagram penemu tanpa repot.
              </p>

              {/* Glass CTAs */}
              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <button
                  type="button"
                  onClick={loginDemo}
                  className="px-6 py-3.5 rounded-2xl bg-[#163A2C] text-[#FFFDF7] font-semibold text-sm shadow-lg shadow-[#163A2C]/20 hover:-translate-y-0.5 hover:bg-[#1e4b39] active:scale-95 transition-all inline-flex items-center gap-2 whitespace-nowrap shrink-0"
                >
                  <Sparkles className="w-4 h-4 text-[#FFE3A3]" />
                  <span>Masuk Demo Cepat</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={() => openAuthModal('login')}
                  className="liquid-glass-button px-5 py-3.5 rounded-2xl text-sm font-semibold text-[#0F172A] whitespace-nowrap shrink-0"
                >
                  Masuk / Login
                </button>

                <button
                  type="button"
                  onClick={() => openAuthModal('register')}
                  className="liquid-glass-button px-5 py-3.5 rounded-2xl text-sm font-semibold text-[#163A2C] whitespace-nowrap shrink-0"
                >
                  Daftar Akun
                </button>
              </div>

              {/* Scroll Indicator */}
              <div className="pt-4">
                <button
                  type="button"
                  onClick={() => scrollToSection('cara-kerja')}
                  className="inline-flex items-center gap-2 text-xs font-medium text-slate-600 hover:text-[#163A2C] transition-colors"
                >
                  <span className="w-7 h-7 rounded-xl liquid-glass flex items-center justify-center animate-bounce">
                    <ArrowDown className="w-3.5 h-3.5" />
                  </span>
                  <span>Gulir untuk lihat cara kerja</span>
                </button>
              </div>
            </div>

            {/* Hero Right Floating UI Mockup Card with Mouse Parallax */}
            <div className="lg:col-span-5 flex justify-center">
              <div
                style={{
                  transform: `translate3d(${mouseOffset.x}px, ${mouseOffset.y}px, 0)`,
                }}
                className="w-full max-w-sm rounded-[2rem] liquid-glass p-5 space-y-4 transition-transform duration-150 ease-out"
              >
                <div className="flex items-center justify-between pb-3 border-b border-slate-900/10">
                  <div className="flex items-center gap-2.5">
                    <TemuKampusLogo size={36} />
                    <div>
                      <p className="font-display text-sm font-bold text-[#0F172A]">
                        Feed Kampus UNJ
                      </p>
                      <p className="text-[11px] text-slate-600">
                        UPT Perpustakaan · Kantin Blok M
                      </p>
                    </div>
                  </div>
                  <span className="text-xs font-semibold px-2.5 py-1 rounded-xl bg-[#A9C7E8]/55 text-[#0F172A]">
                    Ditemukan
                  </span>
                </div>

                {/* Preview Item 1 */}
                <div className="rounded-2xl bg-white/80 p-3 border border-white/90 flex items-center gap-3.5">
                  <img
                    src="/src/assets/images/item_tws_earbuds_1796772841899.jpg"
                    alt="Earbuds TWS Soundwave Putih"
                    referrerPolicy="no-referrer"
                    className="w-16 h-16 rounded-xl object-cover shrink-0"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="font-display text-sm font-bold text-[#0F172A] truncate">
                      Earbuds TWS Soundwave
                    </p>
                    <p className="text-xs text-slate-600 truncate mt-0.5">
                      UPT Perpustakaan UNJ · @nadia.unj
                    </p>
                    <p className="text-[11px] font-medium text-[#163A2C] mt-1">
                      Ditemukan 10:15 WIB
                    </p>
                  </div>
                </div>

                {/* Preview Item 2 */}
                <div className="rounded-2xl bg-white/80 p-3 border border-white/90 flex items-center gap-3.5">
                  <img
                    src="/src/assets/images/item_card_holder_wallet_1796772842797.jpg"
                    alt="Card Holder Kulit Navy"
                    referrerPolicy="no-referrer"
                    className="w-16 h-16 rounded-xl object-cover shrink-0"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="font-display text-sm font-bold text-[#0F172A] truncate">
                      Card Holder & Lanyard KTM
                    </p>
                    <p className="text-xs text-slate-600 truncate mt-0.5">
                      Gedung SFD Tower A · @reyna.auliaa
                    </p>
                    <p className="text-[11px] font-medium text-amber-800 mt-1">
                      Siap diambil pemiliknya
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={loginDemo}
                  className="w-full py-2.5 rounded-2xl bg-[#A9C7E8]/60 hover:bg-[#A9C7E8]/80 text-[#0F172A] font-semibold text-xs transition-colors flex items-center justify-center gap-1.5"
                >
                  <span>Buka Aplikasi Penuh sebagai Naufal</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* CONTINUOUS HORIZONTAL FLOW MARQUEE */}
        <section
          aria-label="Sorotan Platform"
          className="py-4 bg-[#163A2C] text-[#FFFDF7] overflow-hidden border-y border-white/15"
        >
          <div className="animate-marquee font-display text-sm sm:text-base font-semibold tracking-wide">
            <span className="mx-6">
              TemuKampus — Hilang Dicari, Ditemukan Kembali • Terintegrasi Kampus UNJ • Chat Langsung Aman & Cepat •
            </span>
            <span className="mx-6">
              TemuKampus — Hilang Dicari, Ditemukan Kembali • Terintegrasi Kampus UNJ • Chat Langsung Aman & Cepat •
            </span>
            <span className="mx-6">
              TemuKampus — Hilang Dicari, Ditemukan Kembali • Terintegrasi Kampus UNJ • Chat Langsung Aman & Cepat •
            </span>
          </div>
        </section>

        {/* CARA KERJA (HOW IT WORKS) - 3 STAGGERED GLASS CARDS */}
        <section id="cara-kerja" className="py-20 px-5 sm:px-8 max-w-6xl mx-auto">
          <div className="max-w-2xl mb-12 reveal-up">
            <p className="text-xs font-semibold text-[#163A2C] mb-2">
              01. Alur Pelaporan
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0F172A] tracking-tight text-balance">
              Tiga langkah sederhana mengembalikan barang di kampus
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                step: '01',
                title: 'Buat Laporan Terstruktur',
                desc: 'Pilih status Hilang atau Temuan, tentukan titik lokasi dari 16 zona resmi UNJ, lalu unggah foto ciri barang.',
                icon: FilePlus2,
                tint: 'bg-[#FFE3A3]/65',
              },
              {
                step: '02',
                title: 'Cari & Cocokkan Lokasi',
                desc: 'Saring laporan berdasarkan Zona Fakultas, Gedung, Kantin, atau Area Parkir agar pencocokan lebih cepat.',
                icon: Search,
                tint: 'bg-[#A9C7E8]/65',
              },
              {
                step: '03',
                title: 'Chat & Serah Terima Aman',
                desc: 'Hubungi penemu lewat chat real-time dengan pesan pembuka otomatis atau profil Instagram, lalu tandai Selesai.',
                icon: MessageCircle,
                tint: 'bg-[#B9DCC5]/65',
              },
            ].map((card, i) => {
              const Icon = card.icon;
              return (
                <div
                  key={card.step}
                  style={{ transitionDelay: `${i * 110}ms` }}
                  className="reveal-up rounded-3xl liquid-glass p-7 flex flex-col justify-between gap-6"
                >
                  <div className="flex items-center justify-between">
                    <div
                      className={`w-13 h-13 rounded-2xl ${card.tint} border-t border-l border-white/85 flex items-center justify-center text-[#163A2C]`}
                    >
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="font-display text-2xl font-extrabold text-slate-300 tabular-nums">
                      {card.step}
                    </span>
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-bold text-[#0F172A] mb-2">
                      {card.title}
                    </h3>
                    <p className="text-sm text-slate-700 leading-relaxed">
                      {card.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* FITUR UTAMA (FLOATING LIQUID GLASS SQUIRCLE ICONS) */}
        <section id="fitur" className="py-16 px-5 sm:px-8 max-w-6xl mx-auto">
          <div className="max-w-2xl mb-12 reveal-up">
            <p className="text-xs font-semibold text-[#163A2C] mb-2">
              02. Fitur Utama
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0F172A] tracking-tight text-balance">
              Dirancang khusus untuk mobilitas harian mahasiswa UNJ
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {
                title: '16 Titik Zona Resmi UNJ',
                desc: 'Mencakup 6 Fakultas (FIP hingga FEB), 5 Gedung & UPT Perpustakaan, 3 Kantin utama, serta Parkir Spiral dan Pemuda.',
                icon: MapPin,
                bg: 'bg-[#A9C7E8]/55',
              },
              {
                title: 'Integrasi Instagram Penemu',
                desc: 'Username Instagram di profil pengguna otomatis tersinkronisasi ke setiap laporan aktif sehingga komunikasi lebih luwes.',
                icon: Instagram,
                bg: 'bg-[#FFE3A3]/65',
              },
              {
                title: 'Chat Real-Time & Quick Replies',
                desc: 'Dilengkapi banner konteks barang, kalimat pembuka otomatis, lampiran foto bukti kepemilikan, serta chat Admin Pos Kampus.',
                icon: MessageCircle,
                bg: 'bg-[#B9DCC5]/65',
              },
              {
                title: 'Verifikasi Status Berwarna Jelas',
                desc: 'Setiap laporan menampilkan status Dicari, Ditemukan, atau Selesai secara eksplisit dan dapat dikelola langsung dari Profil.',
                icon: ShieldCheck,
                bg: 'bg-[#A9C7E8]/55',
              },
            ].map((feat, idx) => {
              const Icon = feat.icon;
              return (
                <div
                  key={feat.title}
                  style={{ transitionDelay: `${idx * 90}ms` }}
                  className="reveal-up rounded-3xl liquid-glass p-6 sm:p-7 flex items-start gap-5 hover:-translate-y-1 transition-transform duration-300"
                >
                  <div
                    className={`w-14 h-14 rounded-2xl ${feat.bg} border-t border-l border-white/90 shadow-sm flex items-center justify-center shrink-0 text-[#163A2C]`}
                  >
                    <Icon className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-bold text-[#0F172A]">
                      {feat.title}
                    </h3>
                    <p className="text-sm text-slate-700 leading-relaxed mt-1.5">
                      {feat.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* STATISTIK & TESTIMONI MAHASISWA UNJ */}
        <section id="tentang" className="py-20 px-5 sm:px-8 max-w-6xl mx-auto">
          <div
            ref={statsRef}
            className="rounded-3xl liquid-glass p-7 sm:p-10 mb-10 grid grid-cols-1 sm:grid-cols-3 gap-8"
          >
            <div>
              <p className="font-display text-4xl font-extrabold text-[#163A2C] tabular-nums">
                {countZones} Titik
              </p>
              <p className="text-sm text-slate-700 mt-1">
                Cakupan 4 Zona Kampus UNJ
              </p>
            </div>
            <div>
              <p className="font-display text-4xl font-extrabold text-[#163A2C] tabular-nums">
                {countReturnRate}%
              </p>
              <p className="text-sm text-slate-700 mt-1">
                Tingkat kecocokan barang terverifikasi
              </p>
            </div>
            <div>
              <p className="font-display text-4xl font-extrabold text-[#163A2C] tabular-nums">
                {countReports}+
              </p>
              <p className="text-sm text-slate-700 mt-1">
                Laporan mahasiswa saling membantu
              </p>
            </div>
          </div>

          {/* Testimonial Carousel */}
          <div className="rounded-3xl liquid-glass p-7 sm:p-10">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
              <div>
                <p className="text-xs font-semibold text-[#163A2C]">
                  Cerita Mahasiswa UNJ
                </p>
                <h2 className="font-display text-2xl font-bold text-[#0F172A] mt-1">
                  Pengalaman nyata di lingkungan kampus
                </h2>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  aria-label="Testimoni sebelumnya"
                  onClick={() =>
                    setTestimonialIdx((prev) =>
                      prev === 0 ? TESTIMONIALS.length - 1 : prev - 1
                    )
                  }
                  className="w-11 h-11 rounded-2xl liquid-glass-button flex items-center justify-center text-[#0F172A]"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  aria-label="Testimoni berikutnya"
                  onClick={() =>
                    setTestimonialIdx((prev) => (prev + 1) % TESTIMONIALS.length)
                  }
                  className="w-11 h-11 rounded-2xl liquid-glass-button flex items-center justify-center text-[#0F172A]"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>

            <blockquote className="text-base sm:text-lg text-[#0F172A] leading-relaxed font-medium">
              “{TESTIMONIALS[testimonialIdx].quote}”
            </blockquote>
            <div className="mt-5 flex items-center justify-between flex-wrap gap-3">
              <div>
                <p className="font-display text-sm font-bold text-[#163A2C]">
                  {TESTIMONIALS[testimonialIdx].name}
                </p>
                <p className="text-xs text-slate-600">
                  {TESTIMONIALS[testimonialIdx].faculty}
                </p>
              </div>
              <div className="flex items-center gap-2">
                {TESTIMONIALS.map((t, idx) => (
                  <button
                    key={t.name}
                    type="button"
                    aria-label={`Lihat testimoni ${t.name}`}
                    onClick={() => setTestimonialIdx(idx)}
                    className={`h-2.5 rounded-full transition-all ${
                      idx === testimonialIdx
                        ? 'w-7 bg-[#163A2C]'
                        : 'w-2.5 bg-slate-300 hover:bg-slate-400'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Final CTA Banner */}
          <div className="mt-12 rounded-3xl bg-gradient-to-r from-[#A9C7E8]/55 via-[#FFFDF7]/90 to-[#B9DCC5]/55 border-t border-l border-white/90 p-8 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-md">
            <div className="max-w-xl">
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0F172A] text-balance">
                Siap mencari atau melaporkan barang di kampus UNJ?
              </h2>
              <p className="text-sm text-slate-700 mt-2">
                Masuk dengan akun mahasiswa atau langsung uji coba pengalaman lengkap sebagai Naufal Putra Pratama.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <button
                type="button"
                onClick={loginDemo}
                className="px-6 py-3.5 rounded-2xl bg-[#163A2C] text-[#FFFDF7] font-semibold text-sm hover:bg-[#1f4d39] active:scale-95 transition-all inline-flex items-center gap-2 shadow-md"
              >
                <CheckCircle2 className="w-4 h-4 text-[#B9DCC5]" />
                <span>Masuk Demo Sekarang</span>
              </button>
              <button
                type="button"
                onClick={() => openAuthModal('register')}
                className="liquid-glass-button px-5 py-3.5 rounded-2xl text-sm font-semibold text-[#0F172A]"
              >
                Buat Akun Baru
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* Mobile Floating Glass Bottom Bar */}
      <nav
        aria-label="Navigasi Cepat Mobile"
        className="md:hidden fixed bottom-3 left-4 right-4 z-40 rounded-2xl liquid-glass p-1.5 grid grid-cols-4 gap-1 shadow-xl"
      >
        {NAV_ITEMS.map((item) => {
          const active = activeNav === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => scrollToSection(item.id)}
              className={`py-2.5 rounded-xl text-[11px] font-semibold transition-all ${
                active
                  ? 'bg-[#163A2C] text-[#FFFDF7] shadow-sm'
                  : 'text-slate-700 hover:bg-white/60'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </nav>

      {/* Consistent Animated Footer */}
      <AnimatedFooter onNavigateSection={scrollToSection} />
    </div>
  );
};
