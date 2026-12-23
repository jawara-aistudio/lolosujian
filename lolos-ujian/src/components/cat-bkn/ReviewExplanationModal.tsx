'use client';

import React, { useState, useMemo } from 'react';
import { Question, UserAnswer, TieredExplanation } from '@/types/exam';
import { KaTeXRenderer } from '@/components/ui/KaTeXRenderer';
import {
  BookOpen,
  X,
  ChevronLeft,
  ChevronRight,
  Lightbulb,
  ShieldAlert,
  Zap,
  Sparkles,
  Award,
} from 'lucide-react';

interface ReviewExplanationModalProps {
  questions: Question[];
  answers: Record<number, UserAnswer>;
  userScore?: number;
  onClose: () => void;
}

export const ReviewExplanationModal: React.FC<ReviewExplanationModalProps> = ({
  questions,
  answers,
  userScore,
  onClose,
}) => {
  const [currentIndex, setCurrentIndex] = useState<number>(0);

  // Hitung total skor pengguna jika belum di-passing
  const calculatedTotalScore = useMemo(() => {
    if (typeof userScore === 'number') return userScore;
    let sum = 0;
    questions.forEach(q => {
      const ans = answers[q.number];
      if (ans?.selectedOption) {
        const opt = q.options.find(o => o.key === ans.selectedOption);
        if (opt) sum += opt.score;
      }
    });
    return sum;
  }, [userScore, questions, answers]);

  // Rekomendasi tingkatan berdasarkan skor:
  // < 311: Nilai Rendah / Belum lulus Passing Grade Total -> basic
  // 311 s.d. 409: Nilai Sedang -> medium
  // >= 410: Nilai Tinggi / Mahir -> advanced
  const recommendedTier = useMemo<'basic' | 'medium' | 'advanced'>(() => {
    if (calculatedTotalScore < 311) return 'basic';
    if (calculatedTotalScore < 410) return 'medium';
    return 'advanced';
  }, [calculatedTotalScore]);

  const [activeTier, setActiveTier] = useState<'basic' | 'medium' | 'advanced'>(recommendedTier);

  const activeQuestion = questions[currentIndex];
  const activeAnswer = activeQuestion ? answers[activeQuestion.number] : null;

  // Ekstrak 3 versi pembahasan secara aman
  const currentTiered: TieredExplanation = useMemo(() => {
    if (!activeQuestion) {
      return { basic: '', medium: '', advanced: '' };
    }
    if (activeQuestion.tieredExplanation) {
      return activeQuestion.tieredExplanation;
    }
    try {
      const parsed = JSON.parse(activeQuestion.generalExplanation);
      if (parsed && typeof parsed === 'object' && (parsed.basic || parsed.medium || parsed.advanced)) {
        return {
          basic: parsed.basic || activeQuestion.generalExplanation,
          medium: parsed.medium || activeQuestion.generalExplanation,
          advanced: parsed.advanced || activeQuestion.generalExplanation,
        };
      }
    } catch {
      // not JSON string
    }
    return {
      basic: activeQuestion.generalExplanation,
      medium: activeQuestion.generalExplanation,
      advanced: activeQuestion.generalExplanation,
    };
  }, [activeQuestion]);

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-2.5 md:p-6 overflow-y-auto">
      <div className="bg-white rounded-2xl max-w-4xl w-full p-4 md:p-7 shadow-2xl border border-slate-200 max-h-[92vh] flex flex-col animate-in fade-in zoom-in-95 duration-200">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-slate-200">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#003366] to-[#005599] flex items-center justify-center text-white shadow">
              <BookOpen className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base md:text-lg font-black text-slate-900">
                  Review Pembahasan Adaptif
                </h3>
                <span className="text-[10px] md:text-xs font-extrabold px-2 py-0.5 rounded-full bg-blue-100 text-blue-900 flex items-center gap-1">
                  <Award className="w-3 h-3 text-amber-500" />
                  Skor Anda: {calculatedTotalScore}
                </span>
              </div>
              <p className="text-xs text-slate-500">
                Sistem otomatis mempersonalisasi pembahasan sesuai level penguasaan materi Anda
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-800 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        {activeQuestion && (
          <div className="flex-1 overflow-y-auto py-3 space-y-4 pr-1">
            
            {/* Question Info Bar */}
            <div className="flex items-center justify-between bg-slate-50 p-2.5 rounded-xl border border-slate-200">
              <span className="font-extrabold text-sm text-[#003366]">
                Soal No. {activeQuestion.number} dari {questions.length}
              </span>
              <span className="text-xs font-bold px-3 py-1 rounded-md bg-blue-100 text-blue-950">
                {activeQuestion.category} • {activeQuestion.subCategory}
              </span>
            </div>

            {/* Question Text */}
            <div className="text-sm md:text-base text-slate-900 leading-relaxed font-medium bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
              <KaTeXRenderer content={activeQuestion.questionText} />
            </div>

            {/* Options with Score & Explanation */}
            <div className="space-y-2">
              <h4 className="text-xs font-extrabold text-slate-600 uppercase tracking-wider">
                Pilihan Jawaban & Analisis Poin:
              </h4>
              {activeQuestion.options.map(opt => {
                const isUserChosen = activeAnswer?.selectedOption === opt.key;
                const isMaxScore = opt.score === 5;

                return (
                  <div
                    key={opt.key}
                    className={`p-3 rounded-xl border-2 text-xs md:text-sm transition ${
                      isMaxScore
                        ? 'border-emerald-500 bg-emerald-50/70'
                        : isUserChosen
                        ? 'border-amber-400 bg-amber-50/70'
                        : 'border-slate-200 bg-white'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-start gap-2.5 flex-1">
                        <span className={`w-6 h-6 rounded-full flex items-center justify-center font-black text-xs shrink-0 mt-0.5 ${
                          isMaxScore ? 'bg-emerald-600 text-white shadow-sm' : 'bg-slate-200 text-slate-700'
                        }`}>
                          {opt.key}
                        </span>
                        <div className="flex-1 text-slate-900 font-medium">
                          <KaTeXRenderer content={opt.text} />
                        </div>
                      </div>

                      <div className="flex items-center gap-1.5 shrink-0">
                        {isUserChosen && (
                          <span className="text-[10px] font-black bg-blue-600 text-white px-2 py-0.5 rounded shadow-xs">
                            Jawaban Anda
                          </span>
                        )}
                        <span className={`font-black text-xs px-2.5 py-0.5 rounded-full ${
                          isMaxScore ? 'bg-emerald-600 text-white' : 'bg-slate-100 text-slate-700'
                        }`}>
                          {opt.score} Poin
                        </span>
                      </div>
                    </div>

                    {/* Rationale Pola Pikir TKP per Opsi */}
                    {opt.explanationPolaPikir && (
                      <div className="mt-2 pl-8 text-[11px] text-slate-600 font-normal border-t border-slate-200/80 pt-1.5">
                        <span className="font-bold text-slate-700">Sudut Pandang ASN: </span>
                        <span>{opt.explanationPolaPikir}</span>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* ADAPTIVE TIER SELECTOR */}
            <div className="bg-slate-50 p-3 rounded-2xl border border-slate-200 space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-black text-slate-800 uppercase tracking-wider flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                  Tingkat Pembahasan Adaptif:
                </span>
                <span className="text-[11px] text-slate-500 font-medium hidden sm:inline">
                  Klik tab untuk melihat variasi kedalaman materi
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {/* Tab 1: Basic */}
                <button
                  type="button"
                  onClick={() => setActiveTier('basic')}
                  className={`flex flex-col items-start p-2.5 rounded-xl border text-left transition-all relative ${
                    activeTier === 'basic'
                      ? 'bg-amber-500 text-white border-amber-600 shadow-md ring-2 ring-amber-300'
                      : 'bg-white text-slate-700 border-slate-200 hover:border-amber-300 hover:bg-amber-50/30'
                  }`}
                >
                  <div className="flex items-center justify-between w-full">
                    <span className="font-extrabold text-xs flex items-center gap-1">
                      <ShieldAlert className="w-3.5 h-3.5" />
                      1. Fondasi Dasar
                    </span>
                    {recommendedTier === 'basic' && (
                      <span className={`text-[9px] font-black px-1.5 py-0.5 rounded uppercase ${
                        activeTier === 'basic' ? 'bg-white text-amber-600' : 'bg-amber-100 text-amber-800'
                      }`}>
                        Saran Anda
                      </span>
                    )}
                  </div>
                  <span className={`text-[10px] mt-0.5 ${activeTier === 'basic' ? 'text-amber-100' : 'text-slate-500'}`}>
                    Konsep dari nol & penjabaran detail
                  </span>
                </button>

                {/* Tab 2: Medium */}
                <button
                  type="button"
                  onClick={() => setActiveTier('medium')}
                  className={`flex flex-col items-start p-2.5 rounded-xl border text-left transition-all relative ${
                    activeTier === 'medium'
                      ? 'bg-[#005599] text-white border-[#003366] shadow-md ring-2 ring-blue-300'
                      : 'bg-white text-slate-700 border-slate-200 hover:border-blue-300 hover:bg-blue-50/30'
                  }`}
                >
                  <div className="flex items-center justify-between w-full">
                    <span className="font-extrabold text-xs flex items-center gap-1">
                      <Lightbulb className="w-3.5 h-3.5" />
                      2. Menengah & Eliminasi
                    </span>
                    {recommendedTier === 'medium' && (
                      <span className={`text-[9px] font-black px-1.5 py-0.5 rounded uppercase ${
                        activeTier === 'medium' ? 'bg-white text-blue-800' : 'bg-blue-100 text-blue-800'
                      }`}>
                        Saran Anda
                      </span>
                    )}
                  </div>
                  <span className={`text-[10px] mt-0.5 ${activeTier === 'medium' ? 'text-blue-100' : 'text-slate-500'}`}>
                    Bedah jebakan & penguatan logika
                  </span>
                </button>

                {/* Tab 3: Advanced */}
                <button
                  type="button"
                  onClick={() => setActiveTier('advanced')}
                  className={`flex flex-col items-start p-2.5 rounded-xl border text-left transition-all relative ${
                    activeTier === 'advanced'
                      ? 'bg-emerald-600 text-white border-emerald-700 shadow-md ring-2 ring-emerald-300'
                      : 'bg-white text-slate-700 border-slate-200 hover:border-emerald-300 hover:bg-emerald-50/30'
                  }`}
                >
                  <div className="flex items-center justify-between w-full">
                    <span className="font-extrabold text-xs flex items-center gap-1">
                      <Zap className="w-3.5 h-3.5" />
                      3. Trik Kilat Master
                    </span>
                    {recommendedTier === 'advanced' && (
                      <span className={`text-[9px] font-black px-1.5 py-0.5 rounded uppercase ${
                        activeTier === 'advanced' ? 'bg-white text-emerald-700' : 'bg-emerald-100 text-emerald-800'
                      }`}>
                        Saran Anda
                      </span>
                    )}
                  </div>
                  <span className={`text-[10px] mt-0.5 ${activeTier === 'advanced' ? 'text-emerald-100' : 'text-slate-500'}`}>
                    Shortcut kilat & heuristik &lt; 20 dtk
                  </span>
                </button>
              </div>

              {/* RENDER KOTAK PEMBAHASAN AKTIF */}
              <div className={`p-4 rounded-xl border text-xs md:text-sm leading-relaxed transition-all ${
                activeTier === 'basic'
                  ? 'bg-amber-50/80 border-amber-200 text-amber-950'
                  : activeTier === 'medium'
                  ? 'bg-blue-50/80 border-blue-200 text-blue-950'
                  : 'bg-emerald-50/80 border-emerald-200 text-emerald-950'
              }`}>
                <div className="flex items-center gap-2 font-black mb-2 pb-2 border-b border-current/15">
                  {activeTier === 'basic' && <ShieldAlert className="w-4 h-4 text-amber-600" />}
                  {activeTier === 'medium' && <Lightbulb className="w-4 h-4 text-blue-600" />}
                  {activeTier === 'advanced' && <Zap className="w-4 h-4 text-emerald-600" />}
                  <span>
                    {activeTier === 'basic' && 'Pembahasan Fondasi Pemula (Memperkuat Dasar Pemahaman)'}
                    {activeTier === 'medium' && 'Pembahasan Tingkat Menengah (Teknik Eliminasi & Jebakan Soal)'}
                    {activeTier === 'advanced' && 'Pembahasan Tingkat Mahir (Pola Pikir Master & Shortcut Kilat)'}
                  </span>
                </div>

                <div className="whitespace-pre-line font-medium">
                  <KaTeXRenderer content={currentTiered[activeTier] || activeQuestion.generalExplanation} />
                </div>
              </div>
            </div>

          </div>
        )}

        {/* Footer Navigation */}
        <div className="pt-3 border-t border-slate-200 flex items-center justify-between">
          <button
            onClick={() => setCurrentIndex(prev => Math.max(0, prev - 1))}
            disabled={currentIndex === 0}
            className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 disabled:opacity-40 font-bold text-xs text-slate-700 flex items-center gap-1 transition"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Sebelumnya</span>
          </button>

          <span className="text-xs text-slate-500 font-extrabold">
            Butir {currentIndex + 1} dari {questions.length}
          </span>

          <button
            onClick={() => setCurrentIndex(prev => Math.min(questions.length - 1, prev + 1))}
            disabled={currentIndex === questions.length - 1}
            className="px-4 py-2 rounded-xl bg-[#003366] hover:bg-[#002244] text-white disabled:opacity-40 font-bold text-xs flex items-center gap-1 transition shadow-sm"
          >
            <span>Berikutnya</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
