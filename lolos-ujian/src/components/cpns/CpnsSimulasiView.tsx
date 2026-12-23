'use client';

import React from 'react';
import { CPNS_EXAM_PACKAGES, CpnsExamPackage } from '@/data/cpnsData';
import { useSubscription } from '@/context/SubscriptionContext';
import {
  Play,
  Lock,
  Sparkles,
  Users,
  Award,
  Monitor,
  Cpu,
  Target,
  ArrowRight,
  ShieldCheck,
  Zap,
  CheckCircle2,
  Clock,
  Layers,
  Star,
  Crown,
} from 'lucide-react';

interface CpnsSimulasiViewProps {
  onStartExam: (packageId: string) => void;
  onOpenMicroLearning: () => void;
}

export function CpnsSimulasiView({ onStartExam, onOpenMicroLearning }: CpnsSimulasiViewProps) {
  const { canAccess, openUpgradeModal } = useSubscription();

  const handleLaunchPackage = (pkg: CpnsExamPackage) => {
    if (canAccess(pkg.requiredTier)) {
      onStartExam(pkg.id);
    } else {
      openUpgradeModal(pkg.requiredTier === 'vip' ? 'vip_all' : 'pro_cpns');
    }
  };

  return (
    <div className="space-y-8 animate-fade-in">
      {/* 1. Main Simulation Launchpad Banner */}
      <div className="relative rounded-3xl bg-gradient-to-r from-slate-900 via-blue-950 to-indigo-950 text-white p-6 sm:p-8 md:p-10 shadow-xl overflow-hidden border border-slate-800">
        {/* Ambient decorative glow */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-1/3 w-80 h-80 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <div className="max-w-2xl space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/20 text-blue-300 text-xs font-bold border border-blue-400/30">
              <Monitor className="w-3.5 h-3.5 text-blue-400" />
              ENGINE SIMULASI STANDAR RESMI BKN V2.6
            </div>

            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black tracking-tight leading-tight">
              Simulasi CAT BKN: Rasakan Atmosfer Ruang Ujian Asli
            </h2>

            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-xl">
              Antarmuka kloning 1:1 layar tes BKN dengan navigasi keyboard fisik (<kbd className="px-1.5 py-0.5 bg-slate-800 rounded text-amber-300 font-mono text-xs border border-slate-700">A</kbd>–<kbd className="px-1.5 py-0.5 bg-slate-800 rounded text-amber-300 font-mono text-xs border border-slate-700">E</kbd>), tombol ragu-ragu, timer countdown 100 menit, dan analisis diagnostik waktu AI.
            </p>

            <div className="pt-2 flex flex-wrap gap-4 text-xs">
              <div className="flex items-center gap-2 text-slate-300 bg-white/5 py-1.5 px-3 rounded-lg border border-white/10">
                <Cpu className="w-4 h-4 text-emerald-400" />
                <span>AI Time-Management Heatmap</span>
              </div>
              <div className="flex items-center gap-2 text-slate-300 bg-white/5 py-1.5 px-3 rounded-lg border border-white/10">
                <Target className="w-4 h-4 text-amber-400" />
                <span>Prediksi Radar 3x Kuota SKB</span>
              </div>
            </div>
          </div>

          {/* Micro-learning alternative card */}
          <div className="w-full lg:w-72 bg-white/10 backdrop-blur-md rounded-2xl p-5 border border-white/15 text-center shrink-0 flex flex-col justify-between space-y-3 shadow-lg">
            <div>
              <span className="inline-block p-2 rounded-xl bg-amber-400/20 text-amber-300 mb-2">
                <Zap className="w-5 h-5 fill-amber-300" />
              </span>
              <h4 className="font-bold text-sm text-white">Mode Micro-Learning</h4>
              <p className="text-xs text-blue-200 mt-1">
                Lagi di perjalanan? Latihan kuis kilat 5 soal berwaktu dengan umpan balik instan.
              </p>
            </div>

            <button
              onClick={onOpenMicroLearning}
              className="w-full py-2.5 px-4 bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-500 hover:to-amber-600 text-slate-950 font-black text-xs rounded-xl shadow-md transition-all hover:scale-[1.02] active:scale-95"
            >
              Mulai 5 Soal Kilat →
            </button>
          </div>
        </div>
      </div>

      {/* 2. Exam Packages Grid */}
      <div>
        <div className="flex items-center justify-between mb-5">
          <div>
            <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2">
              <Award className="w-5 h-5 text-blue-600" />
              Paket Tryout CAT SKD 2026 Tersedia
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Pilih paket tryout sesuai target tingkat kesulitan dan formasi instansi Anda.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {CPNS_EXAM_PACKAGES.map((pkg, idx) => {
            const isUnlocked = canAccess(pkg.requiredTier);
            const isFree = pkg.requiredTier === 'free';
            const isVip = pkg.requiredTier === 'vip';

            return (
              <div
                key={pkg.id}
                className={`card-elevated rounded-3xl p-6 sm:p-7 flex flex-col justify-between relative overflow-hidden ${
                  isFree
                    ? 'ring-2 ring-blue-500/20 border-blue-200'
                    : isVip
                    ? 'ring-2 ring-amber-500/20 border-amber-200'
                    : ''
                }`}
              >
                {/* Top Badge & Tier indicator */}
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span
                      className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-extrabold ${
                        isFree
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                          : isVip
                          ? 'bg-amber-50 text-amber-800 border border-amber-200'
                          : 'bg-blue-50 text-blue-700 border border-blue-200'
                      }`}
                    >
                      {isFree && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />}
                      {isVip && <Sparkles className="w-3.5 h-3.5 text-amber-600" />}
                      {!isFree && !isVip && <Crown className="w-3.5 h-3.5 text-blue-600" />}
                      {pkg.badge}
                    </span>

                    <div className="flex items-center gap-1 text-xs text-slate-500 font-semibold">
                      <span>Tingkat:</span>
                      <strong className="text-slate-800">{pkg.difficulty}</strong>
                    </div>
                  </div>

                  <h4 className="text-lg font-bold text-slate-900 tracking-tight leading-snug">
                    {pkg.title}
                  </h4>
                  <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                    {pkg.subtitle}
                  </p>

                  {/* Metrics Bento Row */}
                  <div className="mt-5 grid grid-cols-3 gap-2.5 p-3.5 bg-slate-50 rounded-2xl border border-slate-100 text-center">
                    <div>
                      <span className="text-[10px] font-bold text-slate-400 block uppercase">Butir Soal</span>
                      <strong className="text-slate-900 text-sm font-extrabold">{pkg.totalQuestions}</strong>
                      <span className="text-[10px] text-slate-400 block">TWK, TIU, TKP</span>
                    </div>

                    <div className="border-x border-slate-200/60">
                      <span className="text-[10px] font-bold text-slate-400 block uppercase">Waktu</span>
                      <strong className="text-slate-900 text-sm font-extrabold">{pkg.durationMinutes}m</strong>
                      <span className="text-[10px] text-slate-400 block">Hitung Mundur</span>
                    </div>

                    <div>
                      <span className="text-[10px] font-bold text-slate-400 block uppercase">Passing Rate</span>
                      <strong className="text-rose-600 text-sm font-extrabold">{pkg.passingRate}</strong>
                      <span className="text-[10px] text-slate-400 block">Peserta Lolos</span>
                    </div>
                  </div>

                  {/* Social proof / Participants count */}
                  <div className="mt-4 flex items-center justify-between text-xs text-slate-500 pt-2 border-t border-slate-100">
                    <div className="flex items-center gap-1.5">
                      <Users className="w-4 h-4 text-slate-400" />
                      <span><strong>{pkg.totalParticipants.toLocaleString('id-ID')}</strong> peserta telah ikut</span>
                    </div>
                    <span className="text-[11px] text-slate-400 font-medium">BKN Live CAT</span>
                  </div>
                </div>

                {/* Launch / Unlock Action Button */}
                <div className="mt-6 pt-3">
                  {isUnlocked ? (
                    <button
                      onClick={() => handleLaunchPackage(pkg)}
                      className="w-full py-3.5 px-5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white rounded-2xl text-xs font-bold transition-all shadow-md shadow-blue-500/20 flex items-center justify-center gap-2 group hover:scale-[1.01] active:scale-95"
                    >
                      <Play className="w-4 h-4 fill-current group-hover:scale-110 transition-transform" />
                      <span>Mulai Simulasi CAT BKN (110 Soal)</span>
                      <ArrowRight className="w-4 h-4 ml-1 opacity-70 group-hover:translate-x-1 transition-transform" />
                    </button>
                  ) : (
                    <button
                      onClick={() => handleLaunchPackage(pkg)}
                      className="w-full py-3.5 px-5 bg-gradient-to-r from-amber-500 via-amber-600 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white rounded-2xl text-xs font-extrabold transition-all shadow-md shadow-amber-500/20 flex items-center justify-center gap-2 group hover:scale-[1.01] active:scale-95"
                    >
                      <Lock className="w-4 h-4" />
                      <span>Buka Paket Ini ({pkg.requiredTier === 'vip' ? 'VIP All-Access' : 'PRO CPNS'})</span>
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
