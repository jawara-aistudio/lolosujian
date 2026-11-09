'use client';

import React, { useState } from 'react';
import { Question, UserAnswer } from '@/types/exam';
import { KaTeXRenderer } from '@/components/ui/KaTeXRenderer';
import { BookOpen, X, ChevronLeft, ChevronRight, CheckCircle2, AlertCircle, Lightbulb } from 'lucide-react';

interface ReviewExplanationModalProps {
  questions: Question[];
  answers: Record<number, UserAnswer>;
  onClose: () => void;
}

export const ReviewExplanationModal: React.FC<ReviewExplanationModalProps> = ({
  questions,
  answers,
  onClose,
}) => {
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const activeQuestion = questions[currentIndex];
  const activeAnswer = activeQuestion ? answers[activeQuestion.number] : null;

  return (
    <div className="fixed inset-0 bg-black/75 backdrop-blur-sm z-50 flex items-center justify-center p-3 md:p-6 overflow-y-auto">
      <div className="bg-white rounded-xl max-w-4xl w-full p-5 md:p-7 shadow-2xl border border-slate-300 max-h-[90vh] flex flex-col animate-in fade-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-slate-200">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-lg bg-slate-900 flex items-center justify-center text-white shadow">
              <BookOpen className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-extrabold text-slate-900">
                Review Pembahasan & Pola Pikir ASN
              </h3>
              <p className="text-xs text-slate-500">
                Analisis bobot nilai 1-5 TKP dan trik penyelesaian rumus TIU
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-slate-100 text-slate-500 hover:text-slate-800 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        {activeQuestion && (
          <div className="flex-1 overflow-y-auto py-4 space-y-4">
            {/* Question Info Bar */}
            <div className="flex items-center justify-between bg-slate-50 p-2.5 rounded-lg border border-slate-200">
              <span className="font-extrabold text-sm text-[#003366]">
                Soal No. {activeQuestion.number} dari {questions.length}
              </span>
              <span className="text-xs font-semibold px-2.5 py-0.5 rounded bg-blue-100 text-blue-900">
                {activeQuestion.category} - {activeQuestion.subCategory}
              </span>
            </div>

            {/* Question Text */}
            <div className="text-sm md:text-base text-slate-900 leading-relaxed font-medium bg-white p-4 rounded-lg border border-slate-200">
              <KaTeXRenderer content={activeQuestion.questionText} />
            </div>

            {/* Options with Score & Explanation */}
            <div className="space-y-2">
              <h4 className="text-xs font-bold text-slate-600 uppercase tracking-wider">
                Analisis Seluruh Pilihan Jawaban:
              </h4>
              {activeQuestion.options.map(opt => {
                const isUserChosen = activeAnswer?.selectedOption === opt.key;
                const isMaxScore = activeQuestion.category === 'TKP' ? opt.score === 5 : opt.score === 5;

                return (
                  <div
                    key={opt.key}
                    className={`p-3 rounded-lg border-2 text-xs md:text-sm transition ${
                      isMaxScore
                        ? 'border-emerald-500 bg-emerald-50/60'
                        : isUserChosen
                        ? 'border-amber-400 bg-amber-50/60'
                        : 'border-slate-200 bg-white'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-start gap-2.5 flex-1">
                        <span className={`w-6 h-6 rounded-full flex items-center justify-center font-bold text-xs shrink-0 mt-0.5 ${
                          isMaxScore ? 'bg-emerald-600 text-white' : 'bg-slate-200 text-slate-700'
                        }`}>
                          {opt.key}
                        </span>
                        <div className="flex-1 text-slate-900 font-medium">
                          <KaTeXRenderer content={opt.text} />
                        </div>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        {isUserChosen && (
                          <span className="text-[10px] font-extrabold bg-blue-600 text-white px-2 py-0.5 rounded">
                            Jawaban Anda
                          </span>
                        )}
                        <span className={`font-black text-xs px-2 py-0.5 rounded ${
                          isMaxScore ? 'bg-emerald-600 text-white' : 'bg-slate-100 text-slate-700'
                        }`}>
                          {opt.score} Poin
                        </span>
                      </div>
                    </div>

                    {/* Rationale Pola Pikir TKP per Opsi */}
                    {opt.explanationPolaPikir && (
                      <div className="mt-2 pl-8 text-[11px] text-slate-600 font-normal border-t border-slate-200 pt-1.5">
                        <span className="font-bold text-slate-700">Pola Pikir ASN: </span>
                        <span>{opt.explanationPolaPikir}</span>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* General Explanation Box */}
            <div className="p-4 rounded-xl bg-blue-50 border border-blue-200 text-xs md:text-sm text-blue-950 space-y-1">
              <div className="flex items-center gap-1.5 font-bold text-blue-900 mb-1">
                <Lightbulb className="w-4 h-4 text-amber-500" />
                <span>Kunci Konsep & Pembahasan:</span>
              </div>
              <p className="leading-relaxed">
                <KaTeXRenderer content={activeQuestion.generalExplanation} />
              </p>
            </div>
          </div>
        )}

        {/* Footer Navigation */}
        <div className="pt-3 border-t border-slate-200 flex items-center justify-between">
          <button
            onClick={() => setCurrentIndex(prev => Math.max(0, prev - 1))}
            disabled={currentIndex === 0}
            className="px-4 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 disabled:opacity-40 font-bold text-xs text-slate-700 flex items-center gap-1 transition"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Sebelumnya</span>
          </button>

          <span className="text-xs text-slate-500 font-semibold">
            {currentIndex + 1} / {questions.length}
          </span>

          <button
            onClick={() => setCurrentIndex(prev => Math.min(questions.length - 1, prev + 1))}
            disabled={currentIndex === questions.length - 1}
            className="px-4 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 disabled:opacity-40 font-bold text-xs text-slate-700 flex items-center gap-1 transition"
          >
            <span>Berikutnya</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
