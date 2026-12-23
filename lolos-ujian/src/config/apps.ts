export interface AppConfig {
  id: 'cpns' | 'utbk' | 'bumn' | 'tka' | 'pppk' | 'stan' | 'portal';
  appId: string;
  appName: string;
  shortName: string;
  subtitle: string;
  themeColor: string;
  primaryBg: string;
  accentColor: string;
  defaultModule: string;
  targetExamYear: number;
}

export const APPS_CONFIG: Record<string, AppConfig> = {
  portal: {
    id: 'portal',
    appId: 'com.lolosujian.app',
    appName: 'Lolos Ujian - Platform Seleksi & Kelulusan Nasional',
    shortName: 'Lolos Ujian',
    subtitle: 'Simulasi Terlengkap UTBK, CPNS, BUMN, TKA & Kedinasan',
    themeColor: '#1e293b',
    primaryBg: 'bg-slate-900',
    accentColor: '#3b82f6',
    defaultModule: 'all',
    targetExamYear: 2026,
  },
  cpns: {
    id: 'cpns',
    appId: 'com.lolosujian.cpns',
    appName: 'Lolos CPNS - Simulasi CAT BKN',
    shortName: 'Lolos CPNS',
    subtitle: 'Persiapan Lengkap SKD CPNS & Kedinasan Standar Resmi BKN',
    themeColor: '#003366',
    primaryBg: 'bg-slate-900',
    accentColor: '#f59e0b',
    defaultModule: 'cpns',
    targetExamYear: 2026,
  },
  utbk: {
    id: 'utbk',
    appId: 'com.lolosujian.utbk',
    appName: 'Lolos UTBK - Sukses SNBT & Mandiri',
    shortName: 'Lolos UTBK',
    subtitle: 'Bank Soal TPS, Literasi & Skoring IRT Masuk PTN Favorit',
    themeColor: '#1d4ed8',
    primaryBg: 'bg-blue-950',
    accentColor: '#38bdf8',
    defaultModule: 'utbk',
    targetExamYear: 2026,
  },
  bumn: {
    id: 'bumn',
    appId: 'com.lolosujian.bumn',
    appName: 'Lolos BUMN - RBB & Core Values',
    shortName: 'Lolos BUMN',
    subtitle: 'Tryout Rekrutmen Bersama BUMN, TKD & AKHLAK',
    themeColor: '#0f766e',
    primaryBg: 'bg-teal-950',
    accentColor: '#2dd4bf',
    defaultModule: 'bumn',
    targetExamYear: 2026,
  },
  tka: {
    id: 'tka',
    appId: 'com.lolosujian.tka',
    appName: 'Lolos TKA & Sekolah - Asesmen & Ujian Kelulusan',
    shortName: 'Lolos TKA',
    subtitle: 'Tes Kemampuan Akademik, Literasi Numerasi & Masuk Sekolah Favorit',
    themeColor: '#581c87',
    primaryBg: 'bg-purple-950',
    accentColor: '#c084fc',
    defaultModule: 'tka',
    targetExamYear: 2026,
  },
  pppk: {
    id: 'pppk',
    appId: 'com.lolosujian.pppk',
    appName: 'Lolos PPPK - Sertifikasi Guru & Teknis',
    shortName: 'Lolos PPPK',
    subtitle: 'Kompetensi Manajerial, Sosio-Kultural & Wawancara Standar BKN',
    themeColor: '#9a3412',
    primaryBg: 'bg-stone-900',
    accentColor: '#fb923c',
    defaultModule: 'pppk',
    targetExamYear: 2026,
  },
};

export const CURRENT_TARGET = (process.env.NEXT_PUBLIC_APP_TARGET as keyof typeof APPS_CONFIG) || 'cpns';
export const CURRENT_APP_CONFIG = APPS_CONFIG[CURRENT_TARGET] || APPS_CONFIG.cpns;
