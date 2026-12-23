'use client';

import React, { useState } from 'react';
import { useSubscription } from '@/context/SubscriptionContext';
import { useAuth } from '@/context/AuthContext';
import { CURRENT_APP_CONFIG } from '@/config/apps';
import { CpnsKisiKisiView } from './CpnsKisiKisiView';
import { CpnsMateriView } from './CpnsMateriView';
import { CpnsLatihanView } from './CpnsLatihanView';
import { CpnsSimulasiView } from './CpnsSimulasiView';
import { UpgradeModal } from '@/components/subscription/UpgradeModal';
import { AuthModal } from '@/components/auth/AuthModal';
import { NationalLeaderboardModal } from '@/components/analytics/NationalLeaderboardModal';
import {
  FileText,
  BookOpen,
  CheckSquare,
  Monitor,
  Crown,
  Sparkles,
  Trophy,
  User as UserIcon,
  LogOut,
  LogIn,
  Flame,
  Target,
  Clock,
  ShieldCheck,
  ChevronRight,
  TrendingUp,
  Zap,
} from 'lucide-react';

export type CpnsTabType = 'simulasi' | 'kisi-kisi' | 'materi' | 'latihan';

interface CpnsDashboardProps {
  onStartExam: (packageId: string) => void;
  onOpenFlashcards: () => void;
  onOpenMicroLearning: () => void;
  onBackToLanding?: () => void;
}

export function CpnsDashboard({
  onStartExam,
  onOpenFlashcards,
  onOpenMicroLearning,
  onBackToLanding,
}: CpnsDashboardProps) {
  const { tier, openUpgradeModal } = useSubscription();
  const { user, profile, signOut, openAuthModal } = useAuth();
  const [activeTab, setActiveTab] = useState<CpnsTabType>('simulasi');
  const [isLeaderboardOpen, setIsLeaderboardOpen] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);

  return (
    <div className="min-h-screen bg-slate-50/80 text-slate-900 flex flex-col font-sans selection:bg-blue-100 selection:text-blue-900">
      {/* 1. Glass Navbar */}
      <header className="glass-nav sticky top-0 z-40 transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          {/* Brand Logo & Authority Label */}
          <div className="flex items-center gap-3.5">
            <div className="relative">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-700 via-blue-600 to-indigo-600 flex items-center justify-center font-black text-white text-base shadow-md shadow-blue-500/20">
                LU
              </div>
              <div className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-amber-400 border-2 border-white flex items-center justify-center text-[9px] font-black text-amber-950">
                ✓
              </div>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="font-extrabold text-base tracking-tight text-slate-900 leading-tight">
                  {CURRENT_APP_CONFIG.shortName}
                </h1>
                <span className="px-2 py-0.5 rounded-full bg-blue-50 text-blue-700 text-[10px] font-bold border border-blue-200/60">
                  Resmi BKN {CURRENT_APP_CONFIG.targetExamYear}
                </span>
              </div>
              <p className="text-[11px] text-slate-500 hidden sm:flex items-center gap-1 font-medium">
                <ShieldCheck className="w-3 h-3 text-emerald-600" />
                Standar Kisi-kisi KepmenPAN-RB No. 321
              </p>
            </div>
            {onBackToLanding && (
              <button
                onClick={onBackToLanding}
                className="hidden sm:inline-flex items-center gap-1 text-xs font-bold text-slate-500 hover:text-blue-600 bg-slate-100 hover:bg-slate-200/80 px-2.5 py-1 rounded-lg transition ml-2"
              >
                <span>← Beranda</span>
              </button>
            )}
          </div>

          {/* Right Action Hub */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* National Leaderboard Pill */}
            <button
              onClick={() => setIsLeaderboardOpen(true)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-amber-50 hover:bg-amber-100 text-amber-900 text-xs font-bold border border-amber-200/80 transition shadow-2xs group"
            >
              <Trophy className="w-3.5 h-3.5 text-amber-600 group-hover:scale-110 transition-transform" />
              <span className="hidden sm:inline">Peringkat Nasional</span>
              <span className="sm:hidden">Ranking</span>
            </button>

            {/* User Tier Pill */}
            <div className="hidden lg:flex items-center gap-1.5 text-xs bg-slate-100/80 py-1 px-3 rounded-full border border-slate-200 text-slate-600 font-semibold">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>Paket:</span>
              <strong className="text-slate-900 uppercase font-bold">
                {tier === 'free' ? 'Gratis' : tier === 'pro_cpns' ? 'PRO CPNS' : 'VIP Master'}
              </strong>
            </div>

            {/* Upgrade CTA if not VIP */}
            {tier !== 'vip_all' && (
              <button
                onClick={() => openUpgradeModal(tier === 'free' ? 'pro_cpns' : 'vip_all')}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-gradient-to-r from-amber-500 via-amber-600 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white text-xs font-bold shadow-sm shadow-amber-500/20 transition-all hover:scale-[1.02] active:scale-95"
              >
                <Crown className="w-3.5 h-3.5" />
                <span>{tier === 'free' ? 'Buka PRO' : 'VIP Pass'}</span>
              </button>
            )}

            {/* Profile or Sign In Button */}
            {user ? (
              <div className="relative">
                <button
                  onClick={() => setShowUserMenu(!showUserMenu)}
                  className="flex items-center gap-2 p-1 pl-1.5 pr-2.5 rounded-full bg-slate-100 hover:bg-slate-200/80 border border-slate-200 transition"
                >
                  <div className="w-7 h-7 rounded-full bg-gradient-to-tr from-blue-600 to-indigo-600 text-white flex items-center justify-center font-bold text-xs uppercase shadow-xs">
                    {profile?.fullName?.charAt(0) || 'U'}
                  </div>
                  <span className="text-xs font-bold text-slate-800 max-w-[110px] truncate hidden md:inline">
                    {profile?.fullName || 'Peserta'}
                  </span>
                </button>

                {showUserMenu && (
                  <div className="absolute right-0 mt-2 w-56 bg-white text-slate-800 rounded-2xl shadow-xl border border-slate-200/80 py-2 z-50 animate-fade-in text-xs">
                    <div className="px-4 py-2.5 border-b border-slate-100">
                      <p className="font-extrabold text-slate-900 truncate">{profile?.fullName}</p>
                      <p className="text-[11px] text-slate-500 truncate">{user.email}</p>
                      <span className="mt-1.5 inline-block px-2 py-0.5 rounded-md bg-blue-50 text-blue-700 font-bold text-[10px]">
                        Target: {profile?.targetFormation || 'Formasi Umum BKN'}
                      </span>
                    </div>
                    <button
                      onClick={() => {
                        setShowUserMenu(false);
                        openUpgradeModal();
                      }}
                      className="w-full text-left px-4 py-2.5 hover:bg-slate-50 flex items-center gap-2.5 font-semibold text-slate-700"
                    >
                      <Crown className="w-4 h-4 text-amber-500" />
                      <span>Kelola Paket Langganan</span>
                    </button>
                    <button
                      onClick={() => {
                        setShowUserMenu(false);
                        signOut();
                      }}
                      className="w-full text-left px-4 py-2.5 hover:bg-rose-50 text-rose-600 flex items-center gap-2.5 font-semibold"
                    >
                      <LogOut className="w-4 h-4" />
                      <span>Keluar (Logout)</span>
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <button
                onClick={openAuthModal}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition shadow-xs hover:shadow"
              >
                <LogIn className="w-3.5 h-3.5" />
                <span>Masuk Akun</span>
              </button>
            )}
          </div>
        </div>
      </header>

      {/* 2. Main Content Hub */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
        
        {/* Modern Hero Bento Bar */}
        <div className="mesh-gradient-hero rounded-3xl p-6 sm:p-8 border border-slate-200/80 bg-white/70 backdrop-blur-xs relative overflow-hidden shadow-xs">
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 relative z-10">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gradient-to-r from-blue-500/10 to-indigo-500/10 text-blue-800 text-xs font-extrabold border border-blue-200/60 mb-3">
                <Flame className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                PERSIAPAN SELEKSI KOMPETENSI DASAR (SKD)
              </div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-900 tracking-tight leading-tight">
                Kuasai 110 Soal CAT BKN & Amankan Posisi 3x Kuota Formasi
              </h2>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed max-w-xl">
                Latihan terarah dengan 4 pilar lengkap: silabus resmi, materi intisari, drill soal bertopik, dan simulasi CAT BKN kloning 1:1 ruang ujian asli.
              </p>
            </div>

            {/* Quick Metrics Cards */}
            <div className="grid grid-cols-3 gap-3 w-full lg:w-auto shrink-0">
              <div className="bg-white/90 p-3.5 rounded-2xl border border-slate-200/80 text-center shadow-2xs">
                <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Passing Grade</div>
                <div className="text-xl font-black text-blue-700 mt-0.5">311+</div>
                <div className="text-[10px] text-slate-500 mt-0.5">Ambang Batas</div>
              </div>

              <div className="bg-white/90 p-3.5 rounded-2xl border border-slate-200/80 text-center shadow-2xs">
                <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Durasi CAT</div>
                <div className="text-xl font-black text-slate-900 mt-0.5">100m</div>
                <div className="text-[10px] text-slate-500 mt-0.5">110 Butir Soal</div>
              </div>

              <div className="bg-white/90 p-3.5 rounded-2xl border border-slate-200/80 text-center shadow-2xs">
                <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Target Lolos</div>
                <div className="text-xl font-black text-emerald-600 mt-0.5">3x SKB</div>
                <div className="text-[10px] text-slate-500 mt-0.5">Zona Aman</div>
              </div>
            </div>
            {onBackToLanding && (
              <button
                onClick={onBackToLanding}
                className="hidden sm:inline-flex items-center gap-1 text-xs font-bold text-slate-500 hover:text-blue-600 bg-slate-100 hover:bg-slate-200/80 px-2.5 py-1 rounded-lg transition ml-2"
              >
                <span>← Beranda</span>
              </button>
            )}
          </div>
        </div>

        {/* 3. Modern Segmented Tab Controller */}
        <div className="bg-slate-200/60 p-1.5 rounded-2xl flex flex-wrap sm:flex-nowrap gap-1.5 shadow-inner">
          <button
            onClick={() => setActiveTab('simulasi')}
            className={`flex-1 py-3 px-4 rounded-xl text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition-all ${
              activeTab === 'simulasi'
                ? 'bg-white text-blue-700 shadow-sm border border-slate-200/80 scale-[1.01]'
                : 'text-slate-600 hover:text-slate-900 hover:bg-white/50'
            }`}
          >
            <Monitor className="w-4 h-4 text-blue-600" />
            <span>Simulasi CAT BKN</span>
          </button>

          <button
            onClick={() => setActiveTab('kisi-kisi')}
            className={`flex-1 py-3 px-4 rounded-xl text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition-all ${
              activeTab === 'kisi-kisi'
                ? 'bg-white text-blue-700 shadow-sm border border-slate-200/80 scale-[1.01]'
                : 'text-slate-600 hover:text-slate-900 hover:bg-white/50'
            }`}
          >
            <FileText className="w-4 h-4 text-indigo-600" />
            <span>Kisi-Kisi & PG</span>
          </button>

          <button
            onClick={() => setActiveTab('materi')}
            className={`flex-1 py-3 px-4 rounded-xl text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition-all ${
              activeTab === 'materi'
                ? 'bg-white text-blue-700 shadow-sm border border-slate-200/80 scale-[1.01]'
                : 'text-slate-600 hover:text-slate-900 hover:bg-white/50'
            }`}
          >
            <BookOpen className="w-4 h-4 text-emerald-600" />
            <span>Materi & Flashcard</span>
          </button>

          <button
            onClick={() => setActiveTab('latihan')}
            className={`flex-1 py-3 px-4 rounded-xl text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition-all ${
              activeTab === 'latihan'
                ? 'bg-white text-blue-700 shadow-sm border border-slate-200/80 scale-[1.01]'
                : 'text-slate-600 hover:text-slate-900 hover:bg-white/50'
            }`}
          >
            <CheckSquare className="w-4 h-4 text-amber-600" />
            <span>Contoh Soal Drill</span>
          </button>
        </div>

        {/* 4. Tab Views Display */}
        <div className="pt-1">
          {activeTab === 'simulasi' && (
            <CpnsSimulasiView
              onStartExam={onStartExam}
              onOpenMicroLearning={onOpenMicroLearning}
            />
          )}

          {activeTab === 'kisi-kisi' && <CpnsKisiKisiView />}

          {activeTab === 'materi' && (
            <CpnsMateriView onOpenFlashcards={onOpenFlashcards} />
          )}

          {activeTab === 'latihan' && <CpnsLatihanView />}
        </div>
      </main>

      {/* Global Modals */}
      <UpgradeModal />
      <AuthModal />
      <NationalLeaderboardModal
        isOpen={isLeaderboardOpen}
        onClose={() => setIsLeaderboardOpen(false)}
      />
    </div>
  );
}
