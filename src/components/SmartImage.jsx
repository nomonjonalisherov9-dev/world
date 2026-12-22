import React, { useState } from 'react';

const PALETTES = {
  tropical: { sky: '#102A2E', mid: '#1E4D42', fg: '#47B897', accent: '#D9A44E' },
  baobab: { sky: '#1C2229', mid: '#3A322A', fg: '#D9A44E', accent: '#47B897' },
  tsingy: { sky: '#11222C', mid: '#263B47', fg: '#7A96A3', accent: '#58A6C2' },
  rainforest: { sky: '#0B221D', mid: '#173E34', fg: '#47B897', accent: '#58A6C2' },
  volcanic: { sky: '#16181D', mid: '#262930', fg: '#D9A44E', accent: '#E06C75' },
  volcano: { sky: '#181519', mid: '#2C2426', fg: '#E06C75', accent: '#D9A44E' },
  glacier: { sky: '#0D212F', mid: '#1F4459', fg: '#9AD1EA', accent: '#58A6C2' },
  geyser: { sky: '#12222C', mid: '#243C4A', fg: '#8FC2D6', accent: '#58A6C2' },
  cliffs: { sky: '#121B22', mid: '#25313B', fg: '#6E818B', accent: '#58A6C2' },
  atoll: { sky: '#0D2A38', mid: '#1A5E73', fg: '#58C4D4', accent: '#D9A44E' },
  lagoon: { sky: '#0C2D3A', mid: '#166B82', fg: '#6BD4E0', accent: '#E6EBEA' },
  peak: { sky: '#0E2430', mid: '#1E4654', fg: '#47B897', accent: '#58A6C2' },
  reef: { sky: '#092433', mid: '#134D66', fg: '#58A6C2', accent: '#47B897' },
  motu: { sky: '#0F2E3D', mid: '#1D5E72', fg: '#D9C28E', accent: '#47B897' },
  arid: { sky: '#241B16', mid: '#453328', fg: '#D9A44E', accent: '#47B897' },
  dragon: { sky: '#221C18', mid: '#3F3128', fg: '#47B897', accent: '#E06C75' },
  dunes: { sky: '#1F1D1B', mid: '#474038', fg: '#D6C7B2', accent: '#58A6C2' },
  canyon: { sky: '#241A16', mid: '#4D362B', fg: '#C48B5A', accent: '#58A6C2' },
  arctic: { sky: '#0B1D2B', mid: '#1D3E54', fg: '#C5E4F2', accent: '#58A6C2' },
  icefjord: { sky: '#0A1C2A', mid: '#1B3D54', fg: '#B9DFF0', accent: '#58A6C2' },
  icesheet: { sky: '#0F2433', mid: '#284C63', fg: '#DCEFF7', accent: '#58A6C2' },
  aurora: { sky: '#091521', mid: '#142E38', fg: '#47B897', accent: '#58A6C2' },
  tundra: { sky: '#101F28', mid: '#233A42', fg: '#7B9E8E', accent: '#D9A44E' },
  mammal: { sky: '#14222B', mid: '#243A47', fg: '#D9A44E', accent: '#58A6C2' },
  bird: { sky: '#0F2230', mid: '#1E3F54', fg: '#58A6C2', accent: '#E6EBEA' },
  reptile: { sky: '#0F231E', mid: '#1E453B', fg: '#47B897', accent: '#D9A44E' },
  marine: { sky: '#081D2B', mid: '#124059', fg: '#58A6C2', accent: '#47B897' },
  plant: { sky: '#0D211B', mid: '#1B4236', fg: '#47B897', accent: '#D9A44E' }
};

function renderEditorialSvg(variant, title) {
  const pal = PALETTES[variant] || PALETTES.tropical;
  const isMarine = variant === 'marine' || variant === 'atoll' || variant === 'lagoon' || variant === 'reef';
  const isVolcano = variant === 'volcanic' || variant === 'volcano';
  const isArctic = variant === 'arctic' || variant === 'glacier' || variant === 'icefjord' || variant === 'icesheet';
  const isDragon = variant === 'dragon' || variant === 'arid' || variant === 'baobab';

  return (
    <svg viewBox="0 0 640 360" className="w-full h-full block" preserveAspectRatio="xMidYMid slice" role="img" aria-label={title || variant}>
      <defs>
        <linearGradient id={`bg-${variant}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={pal.sky} />
          <stop offset="100%" stopColor={pal.mid} />
        </linearGradient>
      </defs>
      <rect width="640" height="360" fill={`url(#bg-${variant})`} />
      <circle cx="510" cy="86" r="42" fill={pal.accent} fillOpacity="0.16" />
      <circle cx="510" cy="86" r="22" fill={pal.accent} fillOpacity="0.32" />

      <g opacity="0.14" stroke={pal.fg} strokeWidth="1">
        <line x1="0" y1="90" x2="640" y2="90" />
        <line x1="0" y1="180" x2="640" y2="180" />
        <line x1="0" y1="270" x2="640" y2="270" />
        <line x1="160" y1="0" x2="160" y2="360" />
        <line x1="320" y1="0" x2="320" y2="360" />
        <line x1="480" y1="0" x2="480" y2="360" />
      </g>

      {isVolcano ? (
        <g>
          <path d="M0 300 L180 220 L290 120 L345 120 L460 225 L640 295 L640 360 L0 360 Z" fill="#14181E" />
          <path d="M292 122 L343 122 L332 146 L305 146 Z" fill={pal.fg} fillOpacity="0.75" />
          <path d="M318 110 C312 85 335 72 325 48" stroke={pal.fg} strokeWidth="3" strokeOpacity="0.45" fill="none" strokeLinecap="round" />
        </g>
      ) : isArctic ? (
        <g>
          <path d="M0 280 L110 190 L220 240 L340 135 L465 225 L560 175 L640 250 L640 360 L0 360 Z" fill={pal.fg} fillOpacity="0.28" />
          <path d="M120 310 L175 235 L235 310 Z" fill={pal.fg} fillOpacity="0.65" />
          <path d="M405 320 L470 215 L535 320 Z" fill={pal.fg} fillOpacity="0.52" />
          <path d="M0 305 Q160 292 320 305 T640 305 L640 360 L0 360 Z" fill="#071824" fillOpacity="0.78" />
        </g>
      ) : isMarine ? (
        <g>
          <path d="M0 230 Q160 205 320 230 T640 225 L640 360 L0 360 Z" fill={pal.fg} fillOpacity="0.24" />
          <path d="M180 225 L265 145 L335 190 L385 155 L460 225 Z" fill="#112A36" />
          <path d="M0 270 Q160 250 320 270 T640 265 L640 360 L0 360 Z" fill="#071D2A" fillOpacity="0.6" />
          <ellipse cx="320" cy="295" rx="95" ry="18" fill={pal.fg} fillOpacity="0.32" />
        </g>
      ) : isDragon ? (
        <g>
          <path d="M0 285 Q180 245 360 272 T640 265 L640 360 L0 360 Z" fill="#1C1814" />
          <g transform="translate(220, 175)">
            <rect x="-8" y="25" width="16" height="82" rx="4" fill="#6E5643" />
            <path d="M-56 30 C-48 -4 48 -4 56 30 Z" fill={pal.fg} fillOpacity="0.75" />
          </g>
          <g transform="translate(425, 195) scale(0.78)">
            <rect x="-8" y="25" width="16" height="82" rx="4" fill="#6E5643" />
            <path d="M-56 30 C-48 -4 48 -4 56 30 Z" fill={pal.fg} fillOpacity="0.6" />
          </g>
        </g>
      ) : (
        <g>
          <path d="M0 275 Q140 190 285 240 T640 230 L640 360 L0 360 Z" fill={pal.fg} fillOpacity="0.22" />
          <path d="M0 305 Q190 230 390 285 T640 270 L640 360 L0 360 Z" fill="#0B1B22" fillOpacity="0.75" />
          <circle cx="190" cy="235" r="24" fill={pal.fg} fillOpacity="0.48" />
          <circle cx="230" cy="245" r="18" fill={pal.fg} fillOpacity="0.38" />
          <circle cx="445" cy="242" r="28" fill={pal.fg} fillOpacity="0.4" />
        </g>
      )}
    </svg>
  );
}

export default function SmartImage({ src, alt, variant = 'tropical', className = '' }) {
  const [failed, setFailed] = useState(false);

  if (src && !failed) {
    return (
      <img
        src={src}
        alt={alt || ''}
        loading="lazy"
        onError={() => setFailed(true)}
        className={`w-full h-full object-cover block ${className}`}
      />
    );
  }

  return (
    <div className={`w-full h-full overflow-hidden ${className}`}>
      {renderEditorialSvg(variant, alt)}
    </div>
  );
}
