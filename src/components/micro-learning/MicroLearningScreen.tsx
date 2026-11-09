'use client';

import React, { useState } from 'react';
import { Question, OptionKey } from '@/types/exam';
import { KaTeXRenderer } from '@/components/ui/KaTeXRenderer';
import { ChevronRight, RotateCcw, CheckCircle2, XCircle, ArrowLeft, Lightbulb, Zap } from 'lucide-react';

interface MicroLearningScreenProps {
  questions: Question[];
  onBackToMain: () => void;
}

export const MicroLearningScreen: React.FC<MicroLearningScreenProps> = ({ questions, onBackToMain }) => {
  // Take a bite-sized drill of 5 questions
  const [drillQuestions] = useState<Question[]>(() => {
    // Pick 2 TWK, 2 TIU, 1 TKP
    const twk = questions.filter(q => q.category === 'TWK').slice(0, 2);
    const tiu = questions.filter(q => q.category === 'TIU').slice(0, 2);
    const tkp = questions.filter(q => q.category === 'TKP').slice(0, 1);
    return [...twk, ...tiu, ...tkp];
  });

  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [selectedOption, setSelectedOption] = useState<OptionKey | null>(null);
  const [showExplanation, setShowExplanation] = useState<boolean>(false);
  const [earnedScore, setEarnedScore] = useState<number>(0);
  const [isCompleted, setIsCompleted] = useState<boolean>(false);

  const activeQuestion = drillQuestions[currentIndex];

  const handleSelectOption = (key: OptionKey) => {
    if (showExplanation) return; // locked once revealed
    setSelectedOption(key);
    setShowExplanation(true);

    const opt = activeQuestion.options.find(o => o.key === key);
    if (opt) {
      setEarnedScore(prev => prev + opt.score);
    }
  };

  const handleNext = () => {
    if (currentIndex < drillQuestions.length - 1) {
      setCurrentIndex(prev => prev + 1);
      setSelectedOption(null);
      setShowExplanation(false);
    } else {
      setIsCompleted(true);
    }
  };

  const handleRestart = () => {
    setCurrentIndex(0);
    setSelectedOption(null);
    setShowExplanation(false);
    setEarnedScore(0);
    setIsCompleted(false);
  };

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col p-3 sm:p-5 select-none max-w-xl mx-auto w-full">
      {/* Top Mobile Bar */}
      <div className="flex items-center justify-between pb-3 border-b border-slate-200 mb-4">
        <button
          onClick={onBackToMain}
          className="flex items-center gap-1 text-xs font-bold text-slate-700 bg-white px-3 py-1.5 rounded-lg border border-slate-200 shadow-sm"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Mode Tempur BKN</span>
        </button>

        <div className="flex items-center gap-2">
          <span className="text-xs bg-amber-100 text-amber-900 font-extrabold px-2 py-0.5 rounded-full flex items-center gap-1">
            <Zap className="w-3 h-3 text-amber-600 fill-amber-600" />
            Kuis Kilat 5 Soal
          </span>
        </div>
      </div>

      {!isCompleted && activeQuestion ? (
        <div className="flex flex-col flex-1 gap-4">
          {/* Progress Bar */}
          <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
            <div
              className="bg-indigo-600 h-full transition-all duration-300"
              style={{ width: `${((currentIndex + 1) / drillQuestions.length) * 100}%` }}
            />
          </div>

          {/* Question Card */}
          <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-200 flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold px-2.5 py-0.5 rounded bg-indigo-50 text-indigo-700 border border-indigo-200">
                {activeQuestion.category} • Soal {currentIndex + 1} / {drillQuestions.length}
              </span>
              <span className="text-xs font-semibold text-slate-500">
                {activeQuestion.subCategory}
              </span>
            </div>

            <div className="text-base font-medium text-slate-900 leading-relaxed pt-1">
              <KaTeXRenderer content={activeQuestion.questionText} />
            </div>

            {/* Options */}
            <div className="flex flex-col gap-2 pt-2">
              {activeQuestion.options.map(opt => {
                const isSelected = selectedOption === opt.key;
                let optionStyle = 'bg-white border-slate-200 hover:border-slate-300 text-slate-800';

                if (showExplanation) {
                  if (activeQuestion.category === 'TKP') {
                    if (opt.score === 5) {
                      optionStyle = 'bg-emerald-50 border-emerald-500 text-emerald-950 font-bold';
                    } else if (isSelected) {
                      optionStyle = 'bg-amber-50 border-amber-400 text-amber-950';
                    }
                  } else {
                    if (opt.score === 5) {
                      optionStyle = 'bg-emerald-50 border-emerald-500 text-emerald-950 font-bold';
                    } else if (isSelected) {
                      optionStyle = 'bg-red-50 border-red-400 text-red-950';
                    }
                  }
                } else if (isSelected) {
                  optionStyle = 'bg-indigo-50 border-indigo-600 text-indigo-950 shadow-sm';
                }

                return (
                  <button
                    key={opt.key}
                    onClick={() => handleSelectOption(opt.key)}
                    disabled={showExplanation}
                    className={`flex items-start gap-3 p-3 rounded-xl border-2 text-left transition-all text-sm ${optionStyle}`}
                  >
                    <span className="w-6 h-6 rounded-full bg-slate-100 border border-slate-300 font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                      {opt.key}
                    </span>
                    <div className="flex-1">
                      <KaTeXRenderer content={opt.text} />
                    </div>
                    {showExplanation && (
                      <span className="text-xs font-extrabold px-1.5 py-0.5 rounded bg-white shadow-sm shrink-0">
                        {opt.score} Poin
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Instant Explanation Reveal (USP Pola Pikir TKP) */}
            {showExplanation && (
              <div className="mt-3 p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-800 space-y-2 animate-in fade-in duration-200">
                <div className="flex items-center gap-1.5 font-bold text-indigo-900">
                  <Lightbulb className="w-4 h-4 text-amber-500" />
                  <span>Pembahasan Konseptual & Pola Pikir:</span>
                </div>
                <p className="leading-relaxed text-slate-700">
                  {activeQuestion.generalExplanation}
                </p>

                {activeQuestion.category === 'TKP' && selectedOption && (
                  <div className="pt-2 border-t border-slate-200 text-[11px] text-slate-600">
                    <span className="font-bold">Rasional Opsi {selectedOption}: </span>
                    <span>
                      {activeQuestion.options.find(o => o.key === selectedOption)?.explanationPolaPikir ||
                        'Perhatikan keselarasan dengan nilai integritas BerAKHLAK.'}
                    </span>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Bottom Next Button */}
          {showExplanation && (
            <button
              onClick={handleNext}
              className="w-full py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm flex items-center justify-center gap-1.5 shadow transition active:scale-95"
            >
              <span>{currentIndex === drillQuestions.length - 1 ? 'Lihat Hasil Kuis' : 'Soal Berikutnya'}</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          )}
        </div>
      ) : (
        /* Completed Drill Result */
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 text-center flex flex-col items-center gap-4 my-auto">
          <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center">
            <CheckCircle2 className="w-10 h-10" />
          </div>
          <h3 className="text-xl font-extrabold text-slate-900">Kuis Kilat Selesai!</h3>
          <p className="text-xs text-slate-600">
            Latihan 5 soal micro-learning selesai. Poin yang Anda kumpulkan:
          </p>
          <div className="text-4xl font-black text-indigo-600">
            {earnedScore} <span className="text-sm font-semibold text-slate-500">Poin</span>
          </div>

          <div className="flex flex-col gap-2 w-full pt-4">
            <button
              onClick={handleRestart}
              className="w-full py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs flex items-center justify-center gap-1.5 transition"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Ulangi Kuis Kilat</span>
            </button>
            <button
              onClick={onBackToMain}
              className="w-full py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs transition"
            >
              Kembali ke Mode Tempur CAT BKN
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
