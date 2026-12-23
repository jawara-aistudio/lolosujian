'use client';

import React from 'react';

export type ExamCategory = 'cpns' | 'utbk' | 'bumn' | 'tka' | 'pppk' | 'portal';

interface BrandIconProps {
  className?: string;
  size?: number;
}

/**
 * 1. Master Square Logo: LOLOS UJIAN (1:1 Ratio, Hero LU Monogram)
 */
export function BrandLogoSquare({ size = 120, className = '', ...props }: BrandIconProps & React.ImgHTMLAttributes<HTMLImageElement>) {
  return (
    <img
      src="/brand/logo-square-master.svg"
      alt="Lolos Ujian Master Square Logo"
      style={{ width: size, height: size }}
      className={`rounded-2xl shadow-lg transition-transform hover:scale-105 ${className}`}
      {...props}
    />
  );
}

/**
 * Master App Icon (512x512 squircle)
 */
export function BrandAppIcon({ size = 48, className = '' }: BrandIconProps) {
  return (
    <img
      src="/brand/app-icon.svg"
      alt="Lolos Ujian App Icon"
      style={{ width: size, height: size }}
      className={`rounded-2xl shadow-md ${className}`}
    />
  );
}

/**
 * 2. Square Category Icons with Unmistakable LU Architecture
 */
export const SQUARE_LU_MAP: Record<ExamCategory, { name: string; tag: string; iconSrc: string; color: string; badgeBorder: string }> = {
  portal: {
    name: 'Lolos Ujian',
    tag: 'Platform Seleksi',
    iconSrc: '/brand/logo-square-master.svg',
    color: '#38bdf8',
    badgeBorder: 'border-blue-500/30 bg-blue-950/40 text-blue-200',
  },
  cpns: {
    name: 'LU CPNS',
    tag: 'SKD & Kedinasan BKN',
    iconSrc: '/brand/icon-square-lu-cpns.svg',
    color: '#f59e0b',
    badgeBorder: 'border-amber-500/30 bg-amber-950/40 text-amber-200',
  },
  utbk: {
    name: 'LU UTBK',
    tag: 'SNBT & Masuk PTN',
    iconSrc: '/brand/icon-square-lu-utbk.svg',
    color: '#38bdf8',
    badgeBorder: 'border-sky-500/30 bg-sky-950/40 text-sky-200',
  },
  bumn: {
    name: 'LU BUMN',
    tag: 'RBB & AKHLAK',
    iconSrc: '/brand/icon-square-lu-bumn.svg',
    color: '#2dd4bf',
    badgeBorder: 'border-teal-500/30 bg-teal-950/40 text-teal-200',
  },
  tka: {
    name: 'LU TKA',
    tag: 'Asesmen & Sekolah',
    iconSrc: '/brand/icon-square-lu-tka.svg',
    color: '#c084fc',
    badgeBorder: 'border-purple-500/30 bg-purple-950/40 text-purple-200',
  },
  pppk: {
    name: 'LU PPPK',
    tag: 'Guru & Teknis',
    iconSrc: '/brand/icon-square-lu-pppk.svg',
    color: '#ea580c',
    badgeBorder: 'border-orange-500/30 bg-orange-950/40 text-orange-200',
  },
};

export function ExamSquareIcon({
  category,
  size = 72,
  className = '',
  onClick,
}: {
  category: ExamCategory;
  size?: number;
  className?: string;
  onClick?: () => void;
}) {
  const item = SQUARE_LU_MAP[category] || SQUARE_LU_MAP.portal;
  return (
    <div
      onClick={onClick}
      className={`relative inline-block cursor-pointer transition-all duration-200 hover:scale-105 active:scale-95 ${className}`}
      title={item.name}
    >
      <img
        src={item.iconSrc}
        alt={item.name}
        style={{ width: size, height: size }}
        className="rounded-2xl shadow-md"
      />
    </div>
  );
}

/**
 * Interactive Showcase Component for Brand Logos & Icons
 */
export function BrandGalleryShowcase() {
  const categories: ExamCategory[] = ['portal', 'cpns', 'utbk', 'bumn', 'tka', 'pppk'];

  return (
    <div className="bg-slate-900 text-white rounded-3xl p-6 sm:p-8 border border-slate-800 shadow-2xl my-6">
      <div className="text-center max-w-xl mx-auto mb-8">
        <span className="text-[11px] font-black tracking-widest text-blue-400 uppercase bg-blue-500/10 px-3 py-1 rounded-full border border-blue-500/20">
          Design System &amp; Brand Assets
        </span>
        <h3 className="text-2xl font-black text-white mt-2">Koleksi Logo &amp; Ikon Ikonik "LU"</h3>
        <p className="text-xs text-slate-400 mt-1">
          Bentuk persegi 1:1 konsisten dengan identitas visual terpadu agar langsung dikenali sebagai ekosistem Lolos Ujian.
        </p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
        {categories.map((cat) => {
          const item = SQUARE_LU_MAP[cat];
          return (
            <div
              key={cat}
              className="flex flex-col items-center bg-slate-800/60 p-4 rounded-2xl border border-slate-700/60 text-center hover:border-slate-500 transition-all"
            >
              <img
                src={item.iconSrc}
                alt={item.name}
                className="w-20 h-20 rounded-2xl shadow-md hover:scale-105 transition-transform"
              />
              <span className="text-sm font-black text-white mt-3">{item.name}</span>
              <span className="text-[10px] text-slate-400 font-semibold">{item.tag}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/**
 * Feature Icons
 */
export function FeatureIcon({
  type,
  size = 48,
  className = '',
}: {
  type: 'cbt' | 'ai-diagnostic' | 'radar' | 'flashcards';
  size?: number;
  className?: string;
}) {
  const src = `/brand/feature-${type}.svg`;
  return (
    <img
      src={src}
      alt={`Feature ${type}`}
      style={{ width: size, height: size }}
      className={`shrink-0 rounded-xl shadow-xs ${className}`}
    />
  );
}
