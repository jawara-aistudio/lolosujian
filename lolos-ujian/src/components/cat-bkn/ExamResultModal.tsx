'use client';

import React from 'react';
import { ExamScoreResult } from '@/types/exam';
import { PASSING_GRADE } from '@/lib/scoring';
import { Award, CheckCircle, XCircle, BarChart2, BookOpen, RotateCcw, ShieldCheck, Trophy } from 'lucide-react';

interface ExamResultModalProps {
  scoreResult: ExamScoreResult;
  onOpenDiagnostic: () => void;
  onOpenRadar: () => void;
  onOpenReview: () => void;
  onResetExam: () => void;
  onOpenLeaderboard?: () => void;
}

export const ExamResultModal: React.FC<ExamResultModalProps> = ({
  scoreResult,
  onOpenDiagnostic,
  onOpenRadar,
  onOpenReview,
  onResetExam,
  onOpenLeaderboard,
}) => {
  const formatMinutesSeconds = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m} Menit ${s} Detik`;
  };

  return (
    <div className="fixed inset-0 bg-black/75 backdrop-blur-md z-50 flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-2xl max-w-2xl w-full p-6 md:p-8 shadow-2xl border border-slate-300 animate-in fade-in zoom-in-95 duration-200 flex flex-col text-center">
        {/* Top Icon & Result Status */}
        <div className="mx-auto mb-3">
          {scoreResult.isPassedAll ? (
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center shadow-lg border-2 border-emerald-300 animate-bounce">
              <Award className="w-10 h-10" />
            </div>
          ) : (
            <div className="w-16 h-16 rounded-full bg-amber-100 text-amber-600 flex items-center justify-center shadow-lg border-2 border-amber-300">
              <ShieldCheck className="w-10 h-10" />
            </div>
          )}
        </div>

        <h2 className="text-xl md:text-2xl font-black text-slate-900">
          {scoreResult.isPassedAll ? 'SELAMAT! ANDA LOLOS PASSING GRADE SKD' : 'BELUM MEMENUHI AMBANG BATAS SKD'}
        </h2>
        <p className="text-xs md:text-sm text-slate-500 mt-1">
          {scoreResult.isPassedAll
            ? 'Nilai Anda melampaui seluruh ambang batas BKN (TWK, TIU, TKP) secara simultan.'
            : 'Untuk melaju ke tahap SKB, peserta wajib lolos ketiga ambang batas subtes sekaligus.'}
        </p>

        {/* Total Score Badge */}
        <div className="my-5 p-4 rounded-xl bg-gradient-to-r from-slate-900 to-[#003366] text-white flex items-center justify-around shadow-inner">
          <div>
            <span className="text-xs text-blue-200 uppercase font-bold tracking-wider block">Total Skor Kumulatif</span>
            <span className="text-4xl md:text-5xl font-black text-amber-300">
              {scoreResult.totalScore}
            </span>
            <span className="text-xs text-blue-200 font-semibold block">/ Skor Maksimal 550</span>
          </div>
          <div className="text-left text-xs text-blue-100 space-y-1 pl-4 border-l border-blue-800">
            <div>Terjawab: <span className="font-bold text-white">{scoreResult.totalAnswered} Soal</span></div>
            <div>Ragu-Ragu: <span className="font-bold text-amber-300">{scoreResult.totalDoubtful} Soal</span></div>
            <div>Durasi: <span className="font-bold text-white">{formatMinutesSeconds(scoreResult.timeSpentTotalSeconds)}</span></div>
          </div>
        </div>

        {/* 3 Categories Comparison (TWK, TIU, TKP) */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6 text-left">
          {/* TWK */}
          <div className={`p-3.5 rounded-xl border-2 transition ${
            scoreResult.passedTWK ? 'bg-emerald-50/70 border-emerald-300' : 'bg-rose-50/70 border-rose-300'
          }`}>
            <div className="flex items-center justify-between text-xs font-bold text-slate-700 mb-1">
              <span>TWK (Pilar Negara)</span>
              {scoreResult.passedTWK ? (
                <CheckCircle className="w-4 h-4 text-emerald-600" />
              ) : (
                <XCircle className="w-4 h-4 text-rose-600" />
              )}
            </div>
            <div className="text-2xl font-black text-slate-900">
              {scoreResult.scoreTWK} <span className="text-xs font-semibold text-slate-500">/ 150</span>
            </div>
            <div className="text-[11px] font-semibold mt-1">
              Ambang Batas: <span className="font-bold text-slate-800">{PASSING_GRADE.TWK}</span>
            </div>
          </div>

          {/* TIU */}
          <div className={`p-3.5 rounded-xl border-2 transition ${
            scoreResult.passedTIU ? 'bg-emerald-50/70 border-emerald-300' : 'bg-rose-50/70 border-rose-300'
          }`}>
            <div className="flex items-center justify-between text-xs font-bold text-slate-700 mb-1">
              <span>TIU (Numerik & Logika)</span>
              {scoreResult.passedTIU ? (
                <CheckCircle className="w-4 h-4 text-emerald-600" />
              ) : (
                <XCircle className="w-4 h-4 text-rose-600" />
              )}
            </div>
            <div className="text-2xl font-black text-slate-900">
              {scoreResult.scoreTIU} <span className="text-xs font-semibold text-slate-500">/ 175</span>
            </div>
            <div className="text-[11px] font-semibold mt-1">
              Ambang Batas: <span className="font-bold text-slate-800">{PASSING_GRADE.TIU}</span>
            </div>
          </div>

          {/* TKP */}
          <div className={`p-3.5 rounded-xl border-2 transition ${
            scoreResult.passedTKP ? 'bg-emerald-50/70 border-emerald-300' : 'bg-rose-50/70 border-rose-300'
          }`}>
            <div className="flex items-center justify-between text-xs font-bold text-slate-700 mb-1">
              <span>TKP (BerAKHLAK)</span>
              {scoreResult.passedTKP ? (
                <CheckCircle className="w-4 h-4 text-emerald-600" />
              ) : (
                <XCircle className="w-4 h-4 text-rose-600" />
              )}
            </div>
            <div className="text-2xl font-black text-slate-900">
              {scoreResult.scoreTKP} <span className="text-xs font-semibold text-slate-500">/ 225</span>
            </div>
            <div className="text-[11px] font-semibold mt-1">
              Ambang Batas: <span className="font-bold text-slate-800">{PASSING_GRADE.TKP}</span>
            </div>
          </div>
        </div>

        {/* USP Action Buttons */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-4">
          {onOpenLeaderboard && (
            <button
              onClick={onOpenLeaderboard}
              className="sm:col-span-2 py-3 px-4 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white font-black text-xs flex items-center justify-center gap-2 shadow transition active:scale-95"
            >
              <Trophy className="w-4 h-4" />
              <span>🏆 Lihat Leaderboard & Peringkat Nasional</span>
            </button>
          )}

          <button
            onClick={onOpenDiagnostic}
            className="py-3 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs flex items-center justify-center gap-2 shadow transition active:scale-95"
          >
            <BarChart2 className="w-4 h-4" />
            <span>AI Time-Management Heatmap</span>
          </button>

          <button
            onClick={onOpenRadar}
            className="py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs flex items-center justify-center gap-2 shadow transition active:scale-95"
          >
            <Award className="w-4 h-4" />
            <span>Radar Persaingan Formasi 3x Kuota</span>
          </button>

          <button
            onClick={onOpenReview}
            className="py-3 px-4 rounded-xl bg-slate-800 hover:bg-slate-900 text-white font-bold text-xs flex items-center justify-center gap-2 shadow transition active:scale-95"
          >
            <BookOpen className="w-4 h-4" />
            <span>Review Pola Pikir TKP & Pembahasan</span>
          </button>

          <button
            onClick={onResetExam}
            className="py-3 px-4 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs flex items-center justify-center gap-2 border border-slate-300 transition active:scale-95"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Mulai Ujian Baru / Reset</span>
          </button>
        </div>
      </div>
    </div>
  );
};
