import React, { useEffect, useRef, useState } from 'react';
import { Heart, Sparkles, UserCheck } from 'lucide-react';
import { TEAM_MEMBERS } from '../data/seedData';
import { TemuKampusLogo } from './TemuKampusLogo';

interface AnimatedFooterProps {
  onNavigateSection?: (sectionId: string) => void;
}

const PARTICLES = [
  { top: '18%', left: '8%', size: 4, delay: '0s' },
  { top: '34%', left: '22%', size: 3, delay: '1.1s' },
  { top: '65%', left: '14%', size: 5, delay: '2.2s' },
  { top: '22%', left: '54%', size: 3, delay: '0.6s' },
  { top: '72%', left: '44%', size: 4, delay: '1.7s' },
  { top: '28%', left: '82%', size: 5, delay: '0.9s' },
  { top: '60%', left: '91%', size: 3, delay: '2.4s' },
];

export const AnimatedFooter: React.FC<AnimatedFooterProps> = ({
  onNavigateSection,
}) => {
  const footerRef = useRef<HTMLElement | null>(null);
  const [inView, setInView] = useState(false);
  const [activeMember, setActiveMember] = useState<string | null>(null);

  useEffect(() => {
    const el = footerRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setInView(true);
        }
      },
      { threshold: 0.12 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const handleLinkClick = (e: React.MouseEvent, sectionId: string) => {
    if (onNavigateSection) {
      e.preventDefault();
      onNavigateSection(sectionId);
    }
  };

  return (
    <footer
      ref={footerRef}
      className="relative bg-[#0A1628] text-slate-100 overflow-hidden mt-auto"
    >
      {/* Animated SVG Wave Divider */}
      <div className="w-full overflow-hidden leading-none bg-[#FFFDF7]">
        <svg
          viewBox="0 0 1440 90"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-14 md:h-20 block"
          preserveAspectRatio="none"
        >
          <path
            d="M0,45 C240,95 480,5 720,48 C960,92 1200,12 1440,52 L1440,90 L0,90 Z"
            fill="#0A1628"
          />
          <path
            d="M0,45 C240,95 480,5 720,48 C960,92 1200,12 1440,52"
            stroke="url(#waveTeal)"
            strokeWidth="2.5"
            fill="none"
            className={`wave-path-draw ${inView ? 'in-view' : ''}`}
          />
          <defs>
            <linearGradient id="waveTeal" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="rgba(169,199,232,0)" />
              <stop offset="50%" stopColor="#B9DCC5" />
              <stop offset="100%" stopColor="rgba(255,227,163,0)" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* Subtle Glass Top Hairline */}
      <div className="h-px w-full bg-gradient-to-r from-transparent via-[#B9DCC5]/50 to-transparent" />

      {/* Floating Ambient Dot Particles */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        {PARTICLES.map((p, idx) => (
          <span
            key={idx}
            style={{
              top: p.top,
              left: p.left,
              width: p.size,
              height: p.size,
              animationDelay: p.delay,
            }}
            className="absolute rounded-full bg-[#A9C7E8]/40 animate-particle"
          />
        ))}
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-12 items-start">
          {/* Column 1: Animated Logo + Split Wordmark + Tagline */}
          <div className="space-y-4">
            <div className="flex items-center gap-4 group">
              <div className="animate-footer-float transition-transform duration-300 group-hover:scale-105 group-hover:drop-shadow-[0_0_18px_rgba(185,220,197,0.45)]">
                <TemuKampusLogo size={54} />
              </div>
              <div>
                <div className="font-display text-2xl font-extrabold tracking-tight flex items-center overflow-hidden">
                  <span
                    className={`inline-block transition-all duration-700 ${
                      inView ? 'translate-x-0 opacity-100' : '-translate-x-6 opacity-0'
                    } text-[#FFFDF7]`}
                  >
                    Temu
                  </span>
                  <span
                    className={`inline-block transition-all duration-700 delay-150 ${
                      inView ? 'translate-x-0 opacity-100' : 'translate-x-6 opacity-0'
                    } animated-gradient-text-pastel`}
                  >
                    Kampus
                  </span>
                </div>
                <p className="text-sm text-slate-300 mt-1">
                  Hilang Dicari, Ditemukan Kembali
                </p>
              </div>
            </div>
            <p className="text-xs leading-relaxed text-slate-400 max-w-xs">
              Ekosistem Lost & Found terintegrasi 16 titik zona kampus Universitas Negeri Jakarta untuk mempertemukan pemilik dan penemu dengan cepat serta aman.
            </p>
          </div>

          {/* Column 2: Navigation Links with Left-to-Right Animated Underline */}
          <div className="space-y-3">
            <h3 className="font-display text-sm font-semibold text-[#FFFDF7] tracking-wide">
              Navigasi
            </h3>
            <nav aria-label="Footer Navigasi" className="flex flex-col items-start gap-2.5">
              {[
                { id: 'hero', label: 'Beranda' },
                { id: 'cara-kerja', label: 'Cara Kerja' },
                { id: 'fitur', label: 'Fitur' },
                { id: 'tentang', label: 'Tentang Kami' },
              ].map((link) => (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={(e) => handleLinkClick(e, link.id)}
                  className="footer-link-underline text-sm text-slate-300 hover:text-[#FFFDF7] transition-colors py-0.5"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Column 3: Tim Pembuat (7 Members with Interactive Icons) */}
          <div className="space-y-3">
            <h3 className="font-display text-sm font-semibold text-[#FFFDF7] tracking-wide">
              Tim Pembuat
            </h3>
            <div className="flex flex-wrap gap-2">
              {TEAM_MEMBERS.map((member) => {
                const isSelected = activeMember === member.name;
                return (
                  <button
                    key={member.name}
                    type="button"
                    onClick={() =>
                      setActiveMember(isSelected ? null : member.name)
                    }
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium transition-all duration-200 border ${
                      isSelected
                        ? 'bg-[#B9DCC5]/20 border-[#B9DCC5]/60 text-[#FFFDF7] -translate-y-0.5'
                        : 'bg-white/5 border-white/10 text-slate-300 hover:bg-white/10 hover:border-[#A9C7E8]/40 hover:text-[#FFFDF7]'
                    }`}
                  >
                    {isSelected ? (
                      <UserCheck className="w-3.5 h-3.5 text-[#B9DCC5]" />
                    ) : (
                      <Sparkles className="w-3 h-3 text-[#A9C7E8]" />
                    )}
                    <span>{member.name}</span>
                  </button>
                );
              })}
            </div>
            <p className="text-xs text-slate-400 min-h-[18px]">
              {activeMember
                ? `${activeMember} · ${
                    TEAM_MEMBERS.find((m) => m.name === activeMember)?.role
                  } — Tim TemuKampus UNJ`
                : 'Klik nama anggota untuk melihat peran pengembangan di UNJ.'}
            </p>
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
          <p className="flex items-center gap-1.5">
            <span>© 2026 Temu Kampus. All rights reserved.</span>
            <Heart
              className="w-3.5 h-3.5 text-[#FFE3A3] fill-[#FFE3A3] animate-pulse"
              aria-hidden="true"
            />
          </p>
          <p className="text-slate-400">
            Dibuat untuk Civitas Akademika Universitas Negeri Jakarta
          </p>
        </div>
      </div>
    </footer>
  );
};
