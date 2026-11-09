'use client';

import React, { useState } from 'react';
import { Question, UserAnswer, ExamScoreResult } from '@/types/exam';
import { generateAiDiagnostic, PASSING_GRADE } from '@/lib/scoring';
import { Clock, AlertTriangle, Zap, CheckCircle2, X, BrainCircuit, Info } from 'lucide-react';

interface TimeDiagnosticModalProps {
  questions: Question[];
  answers: Record<number, UserAnswer>;
  scoreResult?: ExamScoreResult;
  onClose: () => void;
  onSelectQuestion?: (questionNumber: number) => void;
}

export const TimeDiagnosticModal: React.FC<TimeDiagnosticModalProps> = ({
  questions,
  answers,
  scoreResult,
  onClose,
  onSelectQuestion,
}) => {
  const dummyScore: ExamScoreResult = scoreResult || {
    scoreTWK: 75,
    scoreTIU: 85,
    scoreTKP: 170,
    totalScore: 330,
    passedTWK: true,
    passedTIU: true,
    passedTKP: true,
    isPassedAll: true,
    totalAnswered: Object.keys(answers).length,
    totalDoubtful: 0,
    totalUnanswered: questions.length - Object.keys(answers).length,
    timeSpentTotalSeconds: 100 * 60,
  };

  const report = generateAiDiagnostic(questions, answers, dummyScore);
  const [selectedItem, setSelectedItem] = useState<number | null>(null);

  const getHeatmapColor = (seconds: number) => {
    if (seconds === 0) return 'bg-slate-100 text-slate-400 border-slate-200';
    if (seconds < 45) return 'bg-emerald-500 text-white border-emerald-600'; // Cepat & Efisien
    if (seconds <= 75) return 'bg-amber-400 text-slate-900 border-amber-500 font-bold'; // Standar
    return 'bg-rose-600 text-white border-rose-700 animate-pulse font-extrabold'; // Jebakan Waktu > 75s/90s
  };

  const selectedQuestionData = selectedItem
    ? questions.find(q => q.number === selectedItem)
    : null;
  const selectedAnswerData = selectedItem ? answers[selectedItem] : null;

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-3 md:p-6 overflow-y-auto">
      <div className="bg-white rounded-xl max-w-4xl w-full p-5 md:p-7 shadow-2xl border border-slate-300 max-h-[90vh] flex flex-col animate-in fade-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-200">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-lg bg-indigo-600 flex items-center justify-center text-white shadow">
              <BrainCircuit className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-lg md:text-xl font-extrabold text-slate-900">
                AI Time-Management Diagnostic
              </h2>
              <p className="text-xs text-slate-500">
                Visualisasi Heatmap Durasi Pengerjaan & Deteksi Jebakan Waktu SKD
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

        {/* Modal Body */}
        <div className="flex-1 overflow-y-auto py-4 space-y-5">
          {/* AI Recommendation Banner */}
          <div className="p-4 rounded-lg bg-indigo-50 border border-indigo-200 flex items-start gap-3">
            <Zap className="w-5 h-5 text-indigo-600 shrink-0 mt-0.5" />
            <div className="space-y-1">
              <h4 className="text-xs font-bold text-indigo-900 uppercase tracking-wider">
                Diagnosis & Rekomendasi Personal AI
              </h4>
              <p className="text-sm text-indigo-950 leading-relaxed font-medium">
                {report.overallRecommendation}
              </p>
            </div>
          </div>

          {/* Average Times vs Ideal Benchmark */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="bg-slate-50 p-3.5 rounded-lg border border-slate-200">
              <div className="flex justify-between items-center text-xs font-bold text-slate-600 mb-1">
                <span>Rata-Rata Waktu TWK</span>
                <span className="text-[11px] text-slate-400">Target &lt;45s</span>
              </div>
              <p className="text-2xl font-black text-slate-800">
                {report.averageTimePerCategory.TWK} <span className="text-xs font-medium text-slate-500">detik/butir</span>
              </p>
              <div className="mt-1 text-[11px] text-slate-500">
                {report.averageTimePerCategory.TWK <= 45 ? '✅ Tempo Sangat Baik' : '⚠️ Terlalu Lama Membaca Soal'}
              </div>
            </div>

            <div className="bg-slate-50 p-3.5 rounded-lg border border-slate-200">
              <div className="flex justify-between items-center text-xs font-bold text-slate-600 mb-1">
                <span>Rata-Rata Waktu TIU</span>
                <span className="text-[11px] text-slate-400">Target &lt;70s</span>
              </div>
              <p className="text-2xl font-black text-slate-800">
                {report.averageTimePerCategory.TIU} <span className="text-xs font-medium text-slate-500">detik/butir</span>
              </p>
              <div className="mt-1 text-[11px] text-slate-500">
                {report.averageTimePerCategory.TIU <= 70 ? '✅ Perhitungan Efisien' : '⚠️ Banyak Soal Menghabiskan Waktu'}
              </div>
            </div>

            <div className="bg-slate-50 p-3.5 rounded-lg border border-slate-200">
              <div className="flex justify-between items-center text-xs font-bold text-slate-600 mb-1">
                <span>Rata-Rata Waktu TKP</span>
                <span className="text-[11px] text-slate-400">Target &lt;50s</span>
              </div>
              <p className="text-2xl font-black text-slate-800">
                {report.averageTimePerCategory.TKP} <span className="text-xs font-medium text-slate-500">detik/butir</span>
              </p>
              <div className="mt-1 text-[11px] text-slate-500">
                {report.averageTimePerCategory.TKP <= 50 ? '✅ Intuitif & Cepat' : '⚠️ Ragu Memilih Poin 5'}
              </div>
            </div>
          </div>

          {/* Visual Heatmap Grid (110 Butir) */}
          <div className="bg-white p-4 rounded-lg border border-slate-200">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h4 className="text-sm font-bold text-slate-800">
                Heatmap Durasi Seluruh Butir Soal (Klik nomor untuk analisis detail)
              </h4>
              <div className="flex items-center gap-3 text-[11px] font-semibold text-slate-600">
                <div className="flex items-center gap-1">
                  <span className="w-3 h-3 rounded bg-emerald-500 inline-block" />
                  <span>&lt;45s (Cepat)</span>
                </div>
                <div className="flex items-center gap-1">
                  <span className="w-3 h-3 rounded bg-amber-400 inline-block" />
                  <span>45-75s (Sedang)</span>
                </div>
                <div className="flex items-center gap-1">
                  <span className="w-3 h-3 rounded bg-rose-600 inline-block" />
                  <span>&gt;90s (Jebakan!)</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-10 sm:grid-cols-11 md:grid-cols-22 gap-1.5 p-1 max-h-56 overflow-y-auto scrollbar-thin">
              {questions.map(q => {
                const ans = answers[q.number];
                const seconds = ans ? Math.round(ans.timeSpentMs / 1000) : 0;
                const isSelected = selectedItem === q.number;

                return (
                  <button
                    key={q.number}
                    onClick={() => setSelectedItem(q.number)}
                    title={`No. ${q.number} (${q.category}): ${seconds} detik`}
                    className={`h-8 rounded text-[11px] font-bold border flex flex-col items-center justify-center transition active:scale-95 ${getHeatmapColor(
                      seconds
                    )} ${isSelected ? 'ring-2 ring-indigo-600 ring-offset-2' : ''}`}
                  >
                    <span>{q.number}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Detail Nomor Soal yang Dipilih */}
          {selectedQuestionData && (
            <div className="bg-slate-50 p-4 rounded-lg border border-slate-300 animate-in fade-in duration-150">
              <div className="flex items-center justify-between mb-2">
                <span className="font-bold text-slate-800 text-sm">
                  Analisis Butir No. {selectedQuestionData.number} ({selectedQuestionData.category} - {selectedQuestionData.subCategory})
                </span>
                <span className="text-xs bg-indigo-100 text-indigo-900 font-bold px-2.5 py-0.5 rounded">
                  Durasi: {selectedAnswerData ? Math.round(selectedAnswerData.timeSpentMs / 1000) : 0} detik
                </span>
              </div>
              <p className="text-xs text-slate-600 mb-2 line-clamp-2">
                {selectedQuestionData.questionText}
              </p>
              <div className="text-xs text-slate-700">
                <span className="font-semibold">Status Pilihan: </span>
                {selectedAnswerData?.selectedOption ? (
                  <span className="font-bold text-slate-900">Opsi {selectedAnswerData.selectedOption}</span>
                ) : (
                  <span className="text-red-500 font-bold">Belum Dijawab</span>
                )}
                {selectedAnswerData?.isDoubtful && (
                  <span className="ml-2 text-amber-600 font-bold">(Ragu-ragu)</span>
                )}
              </div>
            </div>
          )}

          {/* Insight Pola Pikir Box */}
          <div className="bg-amber-50/70 p-4 rounded-lg border border-amber-200">
            <h5 className="text-xs font-bold text-amber-900 uppercase tracking-wider mb-2 flex items-center gap-1.5">
              <Info className="w-4 h-4 text-amber-700" />
              Insight Taktis Manajemen Waktu
            </h5>
            <ul className="text-xs text-amber-950 space-y-1.5 list-disc pl-4">
              {report.polaPikirInsights.map((insight, idx) => (
                <li key={idx}>{insight}</li>
              ))}
            </ul>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="pt-3 border-t border-slate-200 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-lg bg-[#003366] hover:bg-[#002244] text-white font-bold text-xs transition"
          >
            Tutup Analisis
          </button>
        </div>
      </div>
    </div>
  );
};
