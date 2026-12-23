'use client';

import React, { useState } from 'react';
import { CPNS_PRACTICE_QUESTIONS } from '@/data/cpnsData';
import { useSubscription } from '@/context/SubscriptionContext';
import { CheckCircle2, XCircle, HelpCircle, Lock, Sparkles, Lightbulb, ArrowRight, CheckSquare } from 'lucide-react';
import { KaTeXRenderer } from '@/components/ui/KaTeXRenderer';

export function CpnsLatihanView() {
  const { canAccess, openUpgradeModal } = useSubscription();
  const [selectedSubtest, setSelectedSubtest] = useState<'ALL' | 'TWK' | 'TIU' | 'TKP'>('ALL');
  const [userSelections, setUserSelections] = useState<Record<number, string>>({});
  const [revealedExplanations, setRevealedExplanations] = useState<Record<number, boolean>>({});

  const filteredQuestions = CPNS_PRACTICE_QUESTIONS.filter((q) => {
    if (selectedSubtest === 'ALL') return true;
    return q.subtest === selectedSubtest;
  });

  const handleSelectOption = (questionId: number, optionKey: string) => {
    setUserSelections((prev) => ({
      ...prev,
      [questionId]: optionKey,
    }));
  };

  const handleReveal = (questionId: number) => {
    setRevealedExplanations((prev) => ({
      ...prev,
      [questionId]: true,
    }));
  };

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header */}
      <div className="card-elevated rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 bg-white">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-bold border border-blue-200/60">
            <CheckSquare className="w-3.5 h-3.5" />
            LATIHAN DRILL BERTOPIK
          </div>
          <h2 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight">
            Contoh Soal & Bedah Rasionalitas Jawaban
          </h2>
          <p className="text-xs sm:text-sm text-slate-600">
            Asah ketepatan dan kecepatan dengan kunci jawaban instan, rumus KaTeX, dan pembongkaran bobot TKP 1–5.
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex items-center gap-1.5 bg-slate-100 p-1.5 rounded-2xl shrink-0">
          {(['ALL', 'TWK', 'TIU', 'TKP'] as const).map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedSubtest(cat)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
                selectedSubtest === cat
                  ? 'bg-white text-blue-700 shadow-sm shadow-blue-500/10'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Questions List */}
      <div className="space-y-6">
        {filteredQuestions.map((q, idx) => {
          const isUnlocked = canAccess(q.requiredTier);
          const selectedOption = userSelections[q.id];
          const isRevealed = revealedExplanations[q.id];

          if (!isUnlocked) {
            return (
              <div
                key={q.id}
                className="bg-slate-50 border-2 border-dashed border-slate-300 rounded-3xl p-8 text-center space-y-3"
              >
                <div className="w-12 h-12 rounded-2xl bg-amber-100 text-amber-700 mx-auto flex items-center justify-center shadow-xs">
                  <Lock className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-base font-extrabold text-slate-800">
                    Soal Latihan #{idx + 1} ({q.subtest} - {q.topic}) Terkunci
                  </h3>
                  <p className="text-xs text-slate-500 max-w-md mx-auto mt-1 leading-relaxed">
                    Soal HOTS tingkat lanjut ini terbuka bagi pelanggan Paket PRO CPNS atau VIP All-Access.
                  </p>
                </div>
                <button
                  onClick={() => openUpgradeModal('pro_cpns')}
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold text-xs rounded-xl shadow-md transition-all hover:scale-[1.02] active:scale-95"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  Buka Ribuan Soal dengan PRO CPNS (Rp 49.000)
                </button>
              </div>
            );
          }

          return (
            <div
              key={q.id}
              className="card-elevated rounded-3xl p-6 sm:p-7 space-y-5 bg-white"
            >
              {/* Question Meta */}
              <div className="flex items-center justify-between pb-3.5 border-b border-slate-100">
                <div className="flex items-center gap-2.5">
                  <span
                    className={`px-3 py-1 rounded-xl text-xs font-black uppercase ${
                      q.subtest === 'TWK'
                        ? 'bg-blue-50 text-blue-800 border border-blue-200'
                        : q.subtest === 'TIU'
                        ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                        : 'bg-amber-50 text-amber-900 border border-amber-200'
                    }`}
                  >
                    {q.subtest}
                  </span>
                  <span className="text-xs font-bold text-slate-600">Topik: {q.topic}</span>
                </div>
                <span className="text-xs text-slate-400 font-bold">Butir #{idx + 1}</span>
              </div>

              {/* Question Text */}
              <div className="text-sm md:text-base text-slate-900 font-medium leading-relaxed">
                <KaTeXRenderer content={q.question} />
              </div>

              {/* Options */}
              <div className="space-y-2.5 pt-1">
                {q.options.map((opt) => {
                  const isSelected = selectedOption === opt.key;
                  const isCorrect = q.correctAnswer === opt.key;

                  let optionStyle = 'border-slate-200 hover:border-blue-400 hover:bg-slate-50/80';
                  if (isSelected && !isRevealed) {
                    optionStyle = 'border-blue-600 bg-blue-50/60 text-blue-900 ring-2 ring-blue-500/10';
                  } else if (isRevealed) {
                    if (isCorrect) {
                      optionStyle = 'border-emerald-500 bg-emerald-50 text-emerald-950 font-medium ring-2 ring-emerald-500/20';
                    } else if (isSelected && !isCorrect) {
                      optionStyle = 'border-rose-400 bg-rose-50 text-rose-950 ring-2 ring-rose-500/20';
                    }
                  }

                  return (
                    <button
                      key={opt.key}
                      onClick={() => !isRevealed && handleSelectOption(q.id, opt.key)}
                      disabled={isRevealed}
                      className={`w-full text-left p-3.5 rounded-2xl border transition-all flex items-start gap-3.5 text-xs sm:text-sm ${optionStyle}`}
                    >
                      <span
                        className={`w-7 h-7 rounded-xl flex items-center justify-center text-xs font-black shrink-0 transition-colors ${
                          isSelected
                            ? 'bg-blue-600 text-white'
                            : 'bg-slate-100 text-slate-700'
                        }`}
                      >
                        {opt.key}
                      </span>
                      <span className="flex-1 mt-0.5 leading-relaxed">
                        <KaTeXRenderer content={opt.text} />
                      </span>

                      {/* TKP Score pill if revealed */}
                      {isRevealed && opt.score !== undefined && (
                        <span
                          className={`px-2.5 py-1 rounded-lg text-xs font-black shrink-0 ${
                            opt.score === 5
                              ? 'bg-amber-100 text-amber-900 border border-amber-300'
                              : opt.score >= 3
                              ? 'bg-slate-100 text-slate-700'
                              : 'bg-rose-100 text-rose-800'
                          }`}
                        >
                          Poin: {opt.score}
                        </span>
                      )}

                      {/* Correct / Incorrect icon */}
                      {isRevealed && isCorrect && (
                        <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-1" />
                      )}
                      {isRevealed && isSelected && !isCorrect && (
                        <XCircle className="w-5 h-5 text-rose-500 shrink-0 mt-1" />
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Action: Reveal Explanation */}
              {!isRevealed && selectedOption && (
                <div className="pt-2 flex justify-end">
                  <button
                    onClick={() => handleReveal(q.id)}
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold rounded-xl transition shadow-sm hover:scale-[1.01] active:scale-95"
                  >
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    <span>Periksa Jawaban & Pembahasan Lengkap</span>
                  </button>
                </div>
              )}

              {/* Explanation Card */}
              {isRevealed && (
                <div className="mt-4 p-5 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-3.5 animate-fade-in text-xs sm:text-sm text-slate-800">
                  <div className="flex items-center gap-2 font-black text-slate-900 text-sm">
                    <HelpCircle className="w-4 h-4 text-blue-600" />
                    <span>Analisis & Rasionalitas Kunci Jawaban</span>
                  </div>

                  <div className="prose prose-slate max-w-none text-xs sm:text-sm leading-relaxed">
                    <KaTeXRenderer content={q.explanation} />
                  </div>

                  {q.tips && (
                    <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 text-amber-950 flex items-start gap-3">
                      <Lightbulb className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                      <div>
                        <strong className="block text-amber-950 font-black mb-0.5 text-xs">
                          Trik Taktis Lolos Ujian:
                        </strong>
                        <span className="text-xs leading-relaxed">{q.tips}</span>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
