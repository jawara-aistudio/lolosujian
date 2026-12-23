'use client';

import React, { useState } from 'react';
import { useSubscription } from '@/context/SubscriptionContext';
import { UserTier } from '@/types/subscription';
import { Check, Crown, Zap, Shield, Sparkles, X, ArrowRight, Flame } from 'lucide-react';
import confetti from 'canvas-confetti';

export function UpgradeModal() {
  const {
    tier,
    isUpgradeModalOpen,
    closeUpgradeModal,
    upgradeTier,
    resetToFree,
    targetTierToHighlight,
  } = useSubscription();

  const [activeTab, setActiveTab] = useState<UserTier>(targetTierToHighlight || 'pro_cpns');

  if (!isUpgradeModalOpen) return null;

  const handleSelectPlan = (selectedTier: UserTier) => {
    upgradeTier(selectedTier);
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 },
    });
    setTimeout(() => {
      closeUpgradeModal();
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-xs animate-fade-in overflow-y-auto">
      <div className="relative w-full max-w-4xl bg-white rounded-3xl shadow-2xl overflow-hidden my-6 border border-slate-200/80">
        {/* Header Banner */}
        <div className="bg-gradient-to-r from-slate-900 via-blue-950 to-indigo-950 p-6 sm:p-8 text-white text-center relative overflow-hidden">
          <div className="absolute top-0 right-0 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />

          <button
            onClick={closeUpgradeModal}
            className="absolute top-4 right-4 p-2 text-slate-400 hover:text-white hover:bg-white/10 rounded-full transition-colors"
            title="Tutup"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-400/20 text-amber-300 text-xs font-black mb-3 border border-amber-400/30">
            <Sparkles className="w-3.5 h-3.5" />
            INVESTASI KARIER ASN NIP RESMI
          </div>

          <h2 className="text-2xl sm:text-3xl font-black tracking-tight">
            Tingkatkan Persiapan Lolos Ujian CPNS 2026
          </h2>
          <p className="mt-2 text-xs sm:text-sm text-slate-300 max-w-xl mx-auto leading-relaxed">
            Buka seluruh paket tryout CAT standar resmi BKN, bank soal pembahasan, ratusan flashcards, dan AI diagnostik waktu untuk mengamankan tiket SKB.
          </p>

          {/* Current Tier Pill */}
          <div className="mt-4 inline-flex items-center gap-1.5 bg-white/10 px-3.5 py-1.5 rounded-full text-xs font-semibold backdrop-blur-xs border border-white/10">
            <span>Status Akun:</span>
            <span className="font-black text-amber-300 uppercase">
              {tier === 'free' ? 'Gratis (Free)' : tier === 'pro_cpns' ? 'Pro CPNS' : 'VIP All-Access'}
            </span>
          </div>
        </div>

        {/* Pricing Cards Grid */}
        <div className="p-6 sm:p-8 grid grid-cols-1 md:grid-cols-2 gap-6 bg-slate-50/80">
          {/* 1. TIER 1: PRO CPNS */}
          <div
            className={`card-elevated rounded-3xl p-6 sm:p-7 bg-white flex flex-col justify-between transition-all cursor-pointer ${
              activeTab === 'pro_cpns'
                ? 'ring-4 ring-blue-500/15 border-blue-600 shadow-xl'
                : 'border-slate-200'
            }`}
            onClick={() => setActiveTab('pro_cpns')}
          >
            <div>
              <div className="flex items-center justify-between">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-extrabold border border-blue-200">
                  <Zap className="w-3.5 h-3.5" />
                  PAKET FOKUS CPNS
                </div>
                <span className="text-xs text-rose-600 font-extrabold bg-rose-50 px-2 py-0.5 rounded-md border border-rose-100">
                  HEMAT 67%
                </span>
              </div>

              <h3 className="mt-4 text-xl font-black text-slate-900 tracking-tight">Pejuang PRO CPNS</h3>
              <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                Akses penuh dan mendalam untuk satu modul: SKD CPNS & Kedinasan BKN.
              </p>

              <div className="mt-4 flex items-baseline gap-2">
                <span className="text-3xl font-black text-slate-900">Rp 49.000</span>
                <span className="text-sm text-slate-400 line-through">Rp 149.000</span>
                <span className="text-xs text-slate-500 font-medium">/ 1 tahun</span>
              </div>

              <ul className="mt-6 space-y-3 text-xs text-slate-700 font-medium">
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                  <span><strong>10 Paket Tryout CAT Resmi BKN</strong> (110 soal per paket)</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                  <span><strong>Seluruh Intisari Materi</strong> TWK, TIU, TKP</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                  <span><strong>Ratusan Flashcards</strong> Leitner Box UUD 1945 & Rumus TIU</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                  <span><strong>AI Time-Diagnostic Heatmap</strong> (Deteksi soal jebakan)</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                  <span><strong>Radar Persaingan Formasi 3x Kuota SKB</strong></span>
                </li>
              </ul>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-100">
              {tier === 'pro_cpns' ? (
                <div className="w-full py-3 px-4 bg-emerald-50 text-emerald-700 rounded-2xl text-center font-bold text-xs border border-emerald-200">
                  ✓ Paket Ini Sedang Aktif
                </div>
              ) : (
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleSelectPlan('pro_cpns');
                  }}
                  className="w-full py-3 px-4 bg-blue-600 hover:bg-blue-700 text-white rounded-2xl text-center font-bold text-xs transition shadow-md shadow-blue-500/20 active:scale-95"
                >
                  Pilih Paket PRO CPNS (Rp 49.000)
                </button>
              )}
            </div>
          </div>

          {/* 2. TIER 2: VIP ALL-ACCESS */}
          <div
            className={`card-elevated rounded-3xl p-6 sm:p-7 bg-white flex flex-col justify-between transition-all cursor-pointer relative ${
              activeTab === 'vip_all'
                ? 'ring-4 ring-amber-500/20 border-amber-500 shadow-xl'
                : 'border-slate-200'
            }`}
            onClick={() => setActiveTab('vip_all')}
          >
            {/* Best Value Ribbon */}
            <div className="absolute -top-3 right-6 bg-gradient-to-r from-amber-500 to-orange-500 text-white text-[10px] font-black uppercase px-3 py-1 rounded-full shadow-sm tracking-wider">
              ⭐ PALING BANYAK DIPILIH
            </div>

            <div>
              <div className="flex items-center justify-between">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-50 text-amber-900 text-xs font-extrabold border border-amber-200">
                  <Crown className="w-3.5 h-3.5 text-amber-600" />
                  ALL-ACCESS PASS
                </div>
                <span className="text-xs text-rose-600 font-extrabold bg-rose-50 px-2 py-0.5 rounded-md border border-rose-100">
                  HEMAT 75%
                </span>
              </div>

              <h3 className="mt-4 text-xl font-black text-slate-900 tracking-tight">VIP Master All-Access</h3>
              <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                Buka SEMUA aplikasi ekosistem Lolos Ujian (CPNS, BUMN RBB, UTBK SNBT, STAN).
              </p>

              <div className="mt-4 flex items-baseline gap-2">
                <span className="text-3xl font-black text-slate-900">Rp 149.000</span>
                <span className="text-sm text-slate-400 line-through">Rp 399.000</span>
                <span className="text-xs text-slate-500 font-medium">/ selamanya (Lifetime)</span>
              </div>

              <ul className="mt-6 space-y-3 text-xs text-slate-700 font-medium">
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                  <span><strong>Semua Fitur Paket PRO CPNS</strong></span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                  <span><strong>Buka Akses SEMUA APK & Modul</strong> (BUMN, UTBK, STAN)</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                  <span><strong>Tryout Akbar Nasional Berkala</strong> dengan sertifikat resmi</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                  <span><strong>Analisis Rekomendasi Instansi AI</strong> (Peluang Lolos)</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                  <span>Akses <strong>Seumur Hidup (Lifetime Pass)</strong></span>
                </li>
              </ul>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-100">
              {tier === 'vip_all' ? (
                <div className="w-full py-3 px-4 bg-amber-50 text-amber-900 rounded-2xl text-center font-bold text-xs border border-amber-200">
                  ✓ Paket VIP Anda Sedang Aktif
                </div>
              ) : (
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleSelectPlan('vip_all');
                  }}
                  className="w-full py-3 px-4 bg-gradient-to-r from-amber-500 via-amber-600 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white rounded-2xl text-center font-extrabold text-xs transition shadow-md shadow-amber-500/20 active:scale-95"
                >
                  Pilih VIP ALL-ACCESS (Rp 149.000)
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Footer Dev Switcher */}
        <div className="p-4 bg-white border-t border-slate-200 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <div className="flex items-center gap-2">
            <Shield className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>Garansi akses instan setelah pembayaran terkonfirmasi (QRIS, VA, E-Wallet).</span>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-[11px] text-slate-400">Pengujian Langsung:</span>
            <button
              onClick={() => resetToFree()}
              className="text-[11px] font-bold underline hover:text-slate-800"
            >
              Reset Free
            </button>
            <span>•</span>
            <button
              onClick={() => upgradeTier('pro_cpns')}
              className="text-[11px] font-bold text-blue-600 underline hover:text-blue-800"
            >
              Set Pro
            </button>
            <span>•</span>
            <button
              onClick={() => upgradeTier('vip_all')}
              className="text-[11px] font-bold text-amber-600 underline hover:text-amber-800"
            >
              Set VIP
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
