'use client';

import React from 'react';
import { CPNS_PASSING_GRADES, CPNS_KISI_KISI_SUMMARY } from '@/data/cpnsData';
import { BookOpen, Award, Clock, CheckCircle2, ShieldCheck, Flame, ChevronRight, AlertCircle, Sparkles } from 'lucide-react';

export function CpnsKisiKisiView() {
  return (
    <div className="space-y-8 animate-fade-in">
      {/* 1. Official Decree Banner */}
      <div className="relative rounded-3xl bg-gradient-to-r from-blue-900 via-indigo-900 to-slate-900 text-white p-6 sm:p-8 md:p-10 shadow-xl overflow-hidden border border-blue-800">
        <div className="absolute top-0 right-0 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/20 text-blue-300 text-xs font-bold border border-blue-400/30 mb-3">
            <ShieldCheck className="w-4 h-4 text-amber-400" />
            KEPUTUSAN RESMI MENPAN-RB & BKN RI NO. 321
          </div>

          <h2 className="text-2xl sm:text-3xl md:text-4xl font-black tracking-tight leading-tight">
            Blueprint & Nilai Ambang Batas (Passing Grade) SKD CPNS 2026
          </h2>
          <p className="mt-2 text-xs sm:text-sm text-blue-100 max-w-3xl leading-relaxed">
            Seleksi Kompetensi Dasar (SKD) menggunakan sistem Computer Assisted Test (CAT) resmi dengan total <strong>110 butir soal</strong> dalam durasi <strong>100 menit</strong>. Nilai kumulatif tertinggi adalah <strong>550</strong>.
          </p>

          {/* Quick Metrics Bar */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 mt-8 pt-6 border-t border-blue-800/80">
            <div className="bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/10">
              <span className="text-[11px] font-bold text-blue-200 uppercase tracking-wider block">Total Soal</span>
              <span className="text-2xl sm:text-3xl font-black text-white">{CPNS_KISI_KISI_SUMMARY.totalQuestions} Butir</span>
              <span className="text-[10px] text-blue-300 block mt-0.5">TWK + TIU + TKP</span>
            </div>

            <div className="bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/10">
              <span className="text-[11px] font-bold text-blue-200 uppercase tracking-wider block">Alokasi Waktu</span>
              <span className="text-2xl sm:text-3xl font-black text-white">{CPNS_KISI_KISI_SUMMARY.durationMinutes} Menit</span>
              <span className="text-[10px] text-blue-300 block mt-0.5">~54 Detik / Soal</span>
            </div>

            <div className="bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/10">
              <span className="text-[11px] font-bold text-blue-200 uppercase tracking-wider block">Skor Maksimal</span>
              <span className="text-2xl sm:text-3xl font-black text-amber-300">{CPNS_KISI_KISI_SUMMARY.maxCumulativeScore}</span>
              <span className="text-[10px] text-amber-200/80 block mt-0.5">Nilai Sempurna</span>
            </div>

            <div className="bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/10">
              <span className="text-[11px] font-bold text-blue-200 uppercase tracking-wider block">Ambang Batas Total</span>
              <span className="text-2xl sm:text-3xl font-black text-emerald-400">Min. {CPNS_KISI_KISI_SUMMARY.passingGradeTotalMinimum}</span>
              <span className="text-[10px] text-emerald-300/80 block mt-0.5">Wajib Lolos Ketiganya</span>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Visual Passing Grade Gauge Cards */}
      <div>
        <div className="mb-5">
          <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2">
            <Award className="w-5 h-5 text-blue-600" />
            Ambang Batas Subtes Jalur Umum (Wajib Lolos Bersamaan)
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">
            Peserta wajib memenuhi nilai minimal di setiap subtes untuk bisa diranking dalam kuota 3x SKB.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {CPNS_PASSING_GRADES.map((subtest) => {
            const percentage = Math.round((subtest.passingGradeGeneral / subtest.maxScore) * 100);

            let accentColor = 'blue';
            if (subtest.code === 'TIU') accentColor = 'indigo';
            if (subtest.code === 'TKP') accentColor = 'amber';

            return (
              <div
                key={subtest.code}
                className="card-elevated rounded-3xl p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="px-3 py-1 rounded-xl bg-blue-50 text-blue-800 text-xs font-black tracking-wider border border-blue-100">
                      {subtest.code}
                    </span>
                    <span className="text-xs font-bold text-slate-400">
                      {subtest.questionCount} Butir Soal
                    </span>
                  </div>

                  <h4 className="text-lg font-bold text-slate-900">{subtest.name}</h4>
                  <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                    {subtest.description}
                  </p>

                  {/* Visual Progress Bar */}
                  <div className="mt-5 p-4 rounded-2xl bg-slate-50 border border-slate-100 space-y-2">
                    <div className="flex justify-between items-baseline">
                      <span className="text-xs font-bold text-slate-500">Ambang Batas (PG):</span>
                      <div>
                        <strong className="text-xl font-black text-blue-700">
                          {subtest.passingGradeGeneral}
                        </strong>
                        <span className="text-xs text-slate-400 font-semibold"> / {subtest.maxScore}</span>
                      </div>
                    </div>

                    {/* Progress track */}
                    <div className="w-full h-2.5 rounded-full bg-slate-200 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 transition-all duration-500"
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                    <div className="flex justify-between text-[10px] text-slate-400 font-medium">
                      <span>0 Poin</span>
                      <span>Target: {percentage}% benar</span>
                      <span>{subtest.maxScore} Poin</span>
                    </div>

                    <div className="pt-2 border-t border-slate-200/60 flex justify-between text-[11px]">
                      <span className="text-slate-500 font-medium">Sistem Penilaian:</span>
                      <span className="font-bold text-emerald-700">{subtest.scoringRule}</span>
                    </div>
                  </div>

                  {/* Subtopics bullet list */}
                  <div className="mt-5 space-y-2">
                    <span className="text-[11px] font-extrabold text-slate-400 uppercase tracking-wider block">
                      Ruang Lingkup Materi:
                    </span>
                    <ul className="space-y-1.5">
                      {subtest.subtopics.map((st, i) => (
                        <li key={i} className="text-xs text-slate-700 flex items-start gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-blue-600 shrink-0 mt-0.5" />
                          <span>{st}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 3. Special Track Requirements */}
      <div className="card-elevated rounded-3xl p-6 sm:p-8">
        <div className="mb-4">
          <h3 className="text-lg font-bold text-slate-900 tracking-tight flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-indigo-600" />
            Ambang Batas Kategori Formasi Khusus
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">
            Berdasarkan KepmenPAN-RB, pelamar jalur khusus memiliki ambang batas yang dititikberatkan pada skor TIU kumulatif.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {CPNS_KISI_KISI_SUMMARY.specialCategories.map((row, idx) => (
            <div
              key={idx}
              className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-2"
            >
              <div className="font-extrabold text-xs text-slate-900 border-b border-slate-200 pb-2">
                {row.category}
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-slate-500">Syarat TIU:</span>
                <strong className="text-blue-700 font-bold">Min. {row.tiu}</strong>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-slate-500">Total Nilai:</span>
                <strong className="text-emerald-700 font-black">Min. {row.total}</strong>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 4. 100-Minute Tactical Battle Plan */}
      <div className="rounded-3xl bg-amber-500/10 border border-amber-300/60 p-6 sm:p-8 text-amber-950">
        <div className="flex flex-col md:flex-row items-start gap-4">
          <div className="p-3 bg-amber-400 rounded-2xl text-amber-950 shrink-0 shadow-sm">
            <Clock className="w-6 h-6" />
          </div>

          <div className="flex-1 space-y-3">
            <div>
              <h4 className="text-lg font-black text-amber-950">
                Formula Alokasi Waktu Tempur 100 Menit
              </h4>
              <p className="text-xs sm:text-sm text-amber-900/90 mt-1 leading-relaxed">
                90% kegagalan peserta bukan karena kurang pintar, tetapi karena kehabisan waktu di soal perhitungan panjang TIU. Terapkan urutan pengerjaan taktis ini saat simulasi:
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-2">
              {CPNS_KISI_KISI_SUMMARY.strategicTimeManagement.map((phase, idx) => (
                <div
                  key={idx}
                  className="bg-white/90 p-4 rounded-2xl border border-amber-200/80 shadow-2xs space-y-1.5"
                >
                  <span className="inline-block px-2 py-0.5 rounded-md bg-amber-100 text-amber-800 text-[10px] font-black uppercase">
                    Tahap {idx + 1}
                  </span>
                  <div className="text-xs font-black text-slate-900">{phase.phase}</div>
                  <div className="text-xs font-bold text-blue-700">{phase.task}</div>
                  <p className="text-[11px] text-slate-600 leading-normal">{phase.note}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
