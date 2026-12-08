import React, { useState } from 'react';

interface TemuKampusLogoProps {
  size?: number;
  className?: string;
  preferImageFallback?: boolean;
}

export const TemuKampusLogo: React.FC<TemuKampusLogoProps> = ({
  size = 48,
  className = '',
  preferImageFallback = false,
}) => {
  const [imageError, setImageError] = useState(false);

  if (preferImageFallback && !imageError) {
    return (
      <div
        style={{ width: size, height: size }}
        className={`relative rounded-[28%] overflow-hidden shadow-md shrink-0 ${className}`}
      >
        <img
          src="/logo.png"
          alt="Logo TemuKampus"
          referrerPolicy="no-referrer"
          onError={() => setImageError(true)}
          className="w-full h-full object-cover"
        />
      </div>
    );
  }

  return (
    <div
      style={{ width: size, height: size }}
      className={`relative rounded-[28%] overflow-hidden shadow-md shrink-0 select-none ${className}`}
      aria-label="Logo TemuKampus"
    >
      <svg
        viewBox="0 0 200 200"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full block"
      >
        {/* Deep Forest Green Squircle Canvas */}
        <rect width="200" height="200" rx="56" fill="#163A2C" />

        {/* Campus Buildings Silhouette (Muted Sage) */}
        <g fill="#4A6B5C" opacity="0.88">
          {/* Left Building Wing */}
          <rect x="16" y="108" width="24" height="46" rx="2" />
          <rect x="44" y="88" width="32" height="66" rx="2" />
          <polygon points="40,88 60,74 80,88" />
          {/* Right Building Wing */}
          <rect x="124" y="86" width="32" height="68" rx="2" />
          <polygon points="120,86 140,72 160,86" />
          <rect x="160" y="106" width="24" height="48" rx="2" />
        </g>

        {/* Building Windows Cutouts */}
        <g fill="#163A2C" opacity="0.85">
          <rect x="22" y="116" width="5" height="7" rx="1" />
          <rect x="30" y="116" width="5" height="7" rx="1" />
          <rect x="22" y="128" width="5" height="7" rx="1" />
          <rect x="30" y="128" width="5" height="7" rx="1" />

          <rect x="52" y="97" width="6" height="9" rx="1" />
          <rect x="63" y="97" width="6" height="9" rx="1" />
          <rect x="52" y="112" width="6" height="9" rx="1" />
          <rect x="63" y="112" width="6" height="9" rx="1" />

          <rect x="131" y="95" width="6" height="9" rx="1" />
          <rect x="142" y="95" width="6" height="9" rx="1" />
          <rect x="131" y="110" width="6" height="9" rx="1" />
          <rect x="142" y="110" width="6" height="9" rx="1" />

          <rect x="166" y="114" width="5" height="7" rx="1" />
          <rect x="174" y="114" width="5" height="7" rx="1" />
          <rect x="166" y="126" width="5" height="7" rx="1" />
          <rect x="174" y="126" width="5" height="7" rx="1" />
        </g>

        {/* Curved Campus Road at Bottom */}
        <path
          d="M 8 164 Q 100 132 192 164 L 192 178 Q 100 144 8 178 Z"
          fill="#4A6B5C"
        />

        {/* Large Warm Cream Location Pin */}
        <path
          d="M100 40C71.8 40 49 62.8 49 91C49 124.2 87.6 154.6 96.4 161.2C98.5 162.8 101.5 162.8 103.6 161.2C112.4 154.6 151 124.2 151 91C151 62.8 128.2 40 100 40Z"
          fill="#FFFDF7"
        />

        {/* Inner Deep Forest Circle inside Pin */}
        <circle cx="100" cy="89" r="32" fill="#163A2C" />

        {/* 3D Isometric Package Box inside Pin */}
        <g>
          {/* Top Face */}
          <polygon points="100,67 119,77 100,87 81,77" fill="#FFFDF7" />
          {/* Left Face */}
          <polygon points="80,79 98.5,89 98.5,110 80,100" fill="#FFFDF7" />
          {/* Right Face */}
          <polygon points="101.5,89 120,79 120,100 101.5,110" fill="#FFFDF7" />
          {/* Tape / Seam accent on top & right */}
          <line
            x1="91"
            y1="72"
            x2="109"
            y2="82"
            stroke="#163A2C"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <polygon points="107,86 113,83 113,92 107,95" fill="#163A2C" />
        </g>

        {/* Magnifying Glass at Bottom Right of Pin */}
        <g>
          {/* Outer Dark Halo for Clean Separation */}
          <circle cx="129" cy="127" r="22" fill="#163A2C" />
          <path
            d="M142 140 L157 155"
            stroke="#163A2C"
            strokeWidth="14"
            strokeLinecap="round"
          />
          {/* Cream Ring */}
          <circle
            cx="129"
            cy="127"
            r="15.5"
            stroke="#FFFDF7"
            strokeWidth="6.5"
            fill="#163A2C"
          />
          {/* Handle */}
          <path
            d="M141 139 L155 153"
            stroke="#FFFDF7"
            strokeWidth="8"
            strokeLinecap="round"
          />
        </g>

        {/* 3 Sparkle / Shine Rays at Top Right */}
        <g stroke="#FFFDF7" strokeWidth="6.5" strokeLinecap="round">
          <line x1="142" y1="36" x2="147" y2="23" />
          <line x1="154" y1="45" x2="165" y2="35" />
          <line x1="160" y1="58" x2="174" y2="54" />
        </g>
      </svg>
    </div>
  );
};
