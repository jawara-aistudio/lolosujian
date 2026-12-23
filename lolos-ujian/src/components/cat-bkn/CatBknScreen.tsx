'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Question, OptionKey, UserAnswer, ExamScoreResult } from '@/types/exam';
import { KaTeXRenderer } from '@/components/ui/KaTeXRenderer';
import { calculateExamScore } from '@/lib/scoring';
import { saveActiveSession, loadActiveSession, clearActiveSession, saveExamToHistory } from '@/lib/storage';
import { 
  Clock, 
  CheckCircle, 
  HelpCircle, 
  ChevronLeft, 
  ChevronRight, 
  Save, 
  AlertTriangle, 
  Wifi, 
  WifiOff, 
  Keyboard, 
  User, 
  ShieldCheck, 
  BarChart2, 
  Award,
  Layers,
  LayoutGrid,
  X
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { useAuth } from '@/context/AuthContext';

interface CatBknScreenProps {
  questions: Question[];
  onFinishExam: (result: ExamScoreResult, answers: Record<number, UserAnswer>) => void;
  onOpenDiagnostic: () => void;
  onOpenRadar: () => void;
  onSwitchMode: () => void;
  onBackToDashboard?: () => void;
}

export const CatBknScreen: React.FC<CatBknScreenProps> = ({
  questions,
  onFinishExam,
  onOpenDiagnostic,
  onOpenRadar,
  onSwitchMode,
  onBackToDashboard,
}) => {
  const { profile } = useAuth();
  const participantName = profile?.fullName?.toUpperCase() || 'JAMALUDDIN (PESERTA CPNS)';
  const participantNo = profile?.participantNumber || (profile?.id ? profile.id.slice(0, 10).toUpperCase() : '2400010091');

  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [answers, setAnswers] = useState<Record<number, UserAnswer>>({});
  const [selectedOption, setSelectedOption] = useState<OptionKey | null>(null);
  const [isDoubtful, setIsDoubtful] = useState<boolean>(false);
  const [remainingSeconds, setRemainingSeconds] = useState<number>(100 * 60); // 100 menit = 6.000 detik
  const [isOnline, setIsOnline] = useState<boolean>(true);
  const [showConfirmModal, setShowConfirmModal] = useState<boolean>(false);
  const [showMobileMatrix, setShowMobileMatrix] = useState<boolean>(false);
  const [filterCategory, setFilterCategory] = useState<'ALL' | 'TWK' | 'TIU' | 'TKP'>('ALL');

  // Track time spent on the active question
  const questionStartTimeRef = useRef<number>(0);
  const currentQuestionNumber = questions[currentIndex]?.number || 1;

  // 1. Initial Load & Restore from Local Storage (Offline resilience)
  useEffect(() => {
    questionStartTimeRef.current = Date.now();
    setIsOnline(navigator.onLine);
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    const saved = loadActiveSession();
    if (saved && !saved.isCompleted && saved.answers) {
      setAnswers(saved.answers);
      setRemainingSeconds(saved.remainingSeconds > 10 ? saved.remainingSeconds : 100 * 60);
    }

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  // Synchronize active choice state when changing questions
  useEffect(() => {
    const existing = answers[currentQuestionNumber];
    if (existing) {
      setSelectedOption(existing.selectedOption);
      setIsDoubtful(existing.isDoubtful);
    } else {
      setSelectedOption(null);
      setIsDoubtful(false);
    }
    questionStartTimeRef.current = Date.now();
  }, [currentIndex, currentQuestionNumber, answers]);

  // 2. Timer Countdown Engine
  useEffect(() => {
    const interval = setInterval(() => {
      setRemainingSeconds(prev => {
        if (prev <= 1) {
          clearInterval(interval);
          handleAutoSubmit();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [answers]);

  // 3. Autosave session to localStorage every 5 seconds or when answers change
  useEffect(() => {
    saveActiveSession({
      examId: 'skd-bkn-simulasi-1',
      examTitle: 'Simulasi CAT BKN - SKD Terlengkap',
      totalQuestions: questions.length,
      durationSeconds: 100 * 60,
      remainingSeconds,
      startedAt: Date.now(),
      isCompleted: false,
      answers,
    });
  }, [answers, remainingSeconds, questions.length]);

  // Record elapsed time for the current question
  const recordCurrentQuestionTime = useCallback(() => {
    if (questionStartTimeRef.current === 0) {
      questionStartTimeRef.current = Date.now();
      return 0;
    }
    const elapsed = Date.now() - questionStartTimeRef.current;
    questionStartTimeRef.current = Date.now();
    return Math.max(0, elapsed);
  }, []);

  // Save answer handler
  const handleSaveAnswer = useCallback(() => {
    const elapsed = recordCurrentQuestionTime();
    setAnswers(prev => {
      const prevAnswer = prev[currentQuestionNumber];
      const prevTime = prevAnswer ? prevAnswer.timeSpentMs : 0;
      return {
        ...prev,
        [currentQuestionNumber]: {
          selectedOption,
          isDoubtful,
          timeSpentMs: prevTime + elapsed,
        },
      };
    });

    // Move to next question if not at end
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(prev => prev + 1);
    }
  }, [recordCurrentQuestionTime, currentQuestionNumber, selectedOption, isDoubtful, currentIndex, questions.length]);

  const handleToggleDoubtful = useCallback(() => {
    const nextVal = !isDoubtful;
    setIsDoubtful(nextVal);
    const elapsed = recordCurrentQuestionTime();
    setAnswers(prev => {
      const prevAnswer = prev[currentQuestionNumber];
      const prevTime = prevAnswer ? prevAnswer.timeSpentMs : 0;
      return {
        ...prev,
        [currentQuestionNumber]: {
          selectedOption,
          isDoubtful: nextVal,
          timeSpentMs: prevTime + elapsed,
        },
      };
    });
  }, [isDoubtful, recordCurrentQuestionTime, currentQuestionNumber, selectedOption]);

  const handlePrev = useCallback(() => {
    recordCurrentQuestionTime();
    if (currentIndex > 0) {
      setCurrentIndex(prev => prev - 1);
    }
  }, [currentIndex, recordCurrentQuestionTime]);

  const handleNext = useCallback(() => {
    recordCurrentQuestionTime();
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(prev => prev + 1);
    }
  }, [currentIndex, questions.length, recordCurrentQuestionTime]);

  // 4. Keyboard Shortcuts Listener (A-E, Panah Kiri/Kanan, Spasi simpan, R ragu-ragu)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Don't intercept if an input is focused or confirm modal open
      if (showConfirmModal) return;

      const key = e.key.toUpperCase();
      if (['A', 'B', 'C', 'D', 'E'].includes(key)) {
        e.preventDefault();
        setSelectedOption(key as OptionKey);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        handlePrev();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        handleNext();
      } else if (e.key === ' ' || e.key === 'Enter') {
        e.preventDefault();
        handleSaveAnswer();
      } else if (key === 'R') {
        e.preventDefault();
        handleToggleDoubtful();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handlePrev, handleNext, handleSaveAnswer, handleToggleDoubtful, showConfirmModal]);

  const handleAutoSubmit = () => {
    clearActiveSession();
    const result = calculateExamScore(questions, answers, 0);
    saveExamToHistory({
      timestamp: Date.now(),
      score: result,
    });
    if (result.isPassedAll) {
      confetti({ particleCount: 120, spread: 80, origin: { y: 0.6 } });
    }
    onFinishExam(result, answers);
  };

  const handleManualSubmit = () => {
    recordCurrentQuestionTime();
    setShowConfirmModal(false);
    clearActiveSession();
    const result = calculateExamScore(questions, answers, remainingSeconds);
    saveExamToHistory({
      timestamp: Date.now(),
      score: result,
    });
    if (result.isPassedAll) {
      confetti({ particleCount: 150, spread: 90, origin: { y: 0.6 } });
    }
    onFinishExam(result, answers);
  };

  // Format seconds into HH:MM:SS
  const formatTime = (secs: number) => {
    const h = Math.floor(secs / 3600);
    const m = Math.floor((secs % 3600) / 60);
    const s = secs % 60;
    return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const activeQuestion = questions[currentIndex];
  if (!activeQuestion) return null;

  // Filtered matrix numbers
  const filteredQuestions = questions.filter(q => {
    if (filterCategory === 'ALL') return true;
    return q.category === filterCategory;
  });

  // Calculate quick stats
  const answeredCount = Object.values(answers).filter(a => a.selectedOption !== null).length;
  const doubtfulCount = Object.values(answers).filter(a => a.isDoubtful).length;
  const unansweredCount = questions.length - answeredCount;

  return (
    <div className="flex flex-col min-h-screen bg-[#e9ecef] text-slate-800 font-sans select-none">
      {/* 1. Header Kloning CAT BKN Resmi */}
      <header className="bg-gradient-to-r from-[#003366] to-[#005599] text-white shadow-md border-b-4 border-[#ffcc00]">
        <div className="max-w-[1600px] mx-auto px-4 py-2 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center p-1 shadow">
              <ShieldCheck className="w-8 h-8 text-[#003366]" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-lg md:text-xl tracking-wide uppercase">
                  SIMULASI CAT BKN RESMI
                </span>
                <span className="text-xs bg-[#ffcc00] text-[#003366] font-extrabold px-2 py-0.5 rounded shadow-sm">
                  MODE TEMPUR
                </span>
              </div>
              <p className="text-xs text-blue-100 hidden sm:block">
                Seleksi Kompetensi Dasar (SKD) Pengadaan CPNS 2026 - Berbasis Komputer
              </p>
            </div>
          </div>

          {/* User Badge & Sesi */}
          <div className="flex items-center gap-4 text-xs md:text-sm">
            <div className="hidden lg:flex items-center gap-2 bg-blue-900/40 px-3 py-1.5 rounded border border-blue-400/30">
              <User className="w-4 h-4 text-amber-300" />
              <div>
                <p className="font-semibold text-white">PESERTA: {participantName}</p>
                <p className="text-[11px] text-blue-200">NO: {participantNo} | PIN: 8742</p>
              </div>
            </div>

            {/* Offline/Online Indicator */}
            <div className="flex items-center gap-1.5 bg-blue-950/60 px-2.5 py-1.5 rounded border border-blue-400/20 text-xs">
              {isOnline ? (
                <>
                  <Wifi className="w-3.5 h-3.5 text-emerald-400" />
                  <span className="text-emerald-300 font-medium">Tersimpan</span>
                </>
              ) : (
                <>
                  <WifiOff className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
                  <span className="text-amber-300 font-medium">Offline (Tersimpan Lokal)</span>
                </>
              )}
            </div>

            {/* Timer CAT BKN Besar */}
            <div className="flex items-center gap-1.5 sm:gap-2 bg-[#d90429] text-white px-2.5 sm:px-4 py-1.5 rounded shadow-inner font-mono font-bold text-sm sm:text-base md:text-xl tracking-wider border-2 border-red-300">
              <Clock className="w-4 sm:w-5 h-4 sm:h-5 animate-pulse text-amber-300" />
              <span>{formatTime(remainingSeconds)}</span>
            </div>

            {/* Button Nomor Soal Mobile */}
            <button
              onClick={() => setShowMobileMatrix(true)}
              className="lg:hidden bg-amber-400 hover:bg-amber-300 text-slate-950 font-extrabold text-xs px-2.5 py-1.5 rounded shadow transition active:scale-95 flex items-center gap-1 border border-amber-500"
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              <span>No. {currentQuestionNumber}</span>
            </button>

            {/* Button Selesai Ujian */}
            <button
              onClick={() => setShowConfirmModal(true)}
              className="bg-[#2b9348] hover:bg-[#237d3d] text-white font-bold text-xs md:text-sm px-4 py-2 rounded shadow transition active:scale-95 flex items-center gap-1"
            >
              <CheckCircle className="w-4 h-4" />
              <span>Selesai Ujian</span>
            </button>
          </div>
        </div>
      </header>

      {/* 2. Sub-Bar: Pintasan Keyboard & Mode Switcher */}
      <div className="bg-[#002244] text-blue-200 text-xs py-1.5 px-4 border-b border-blue-800 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 overflow-x-auto whitespace-nowrap">
          <Keyboard className="w-3.5 h-3.5 text-amber-400" />
          <span className="font-semibold text-white">Pintasan Keyboard Aktif:</span>
          <span className="bg-blue-950 px-1.5 py-0.5 rounded text-amber-300 border border-blue-700">[A-E] Pilih</span>
          <span className="bg-blue-950 px-1.5 py-0.5 rounded text-amber-300 border border-blue-700">[←/→] Pindah</span>
          <span className="bg-blue-950 px-1.5 py-0.5 rounded text-amber-300 border border-blue-700">[Spasi] Simpan</span>
          <span className="bg-blue-950 px-1.5 py-0.5 rounded text-amber-300 border border-blue-700">[R] Ragu-Ragu</span>
        </div>

        <div className="flex items-center gap-3">
          {onBackToDashboard && (
            <button
              onClick={onBackToDashboard}
              className="text-xs bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold px-2.5 py-0.5 rounded transition flex items-center gap-1 border border-slate-700"
            >
              <span>← Menu Utama</span>
            </button>
          )}
          <button
            onClick={onSwitchMode}
            className="text-xs bg-amber-500 hover:bg-amber-400 text-slate-900 font-bold px-2.5 py-0.5 rounded transition flex items-center gap-1"
          >
            <Layers className="w-3 h-3" />
            <span>Mode Micro-Learning (Mobile)</span>
          </button>
        </div>
      </div>

      {/* 3. Main Workspace: Layar Ujian BKN (Kiri) + Matriks Soal (Kanan) */}
      <main className="flex-1 max-w-[1600px] w-full mx-auto p-3 md:p-5 pb-24 lg:pb-5 grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Kolom Kiri: Lembar Soal & Pilihan Opsi (8 Kolom) */}
        <section className="lg:col-span-8 flex flex-col gap-4">
          <div className="bg-white rounded-md shadow-sm border border-slate-300 overflow-hidden flex flex-col flex-1">
            {/* Header Soal */}
            <div className="bg-[#f0f4f8] px-4 py-2.5 border-b border-slate-300 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="bg-[#003366] text-white font-bold text-sm px-3 py-1 rounded">
                  SOAL NO. {activeQuestion.number}
                </span>
                <span className="text-xs font-semibold px-2.5 py-1 rounded bg-blue-100 text-blue-900 border border-blue-200">
                  {activeQuestion.category} - {activeQuestion.subCategory}
                </span>
              </div>
              <span className="text-xs text-slate-500 font-medium">
                Total {questions.length} Soal | Waktu Standar: 100 Menit
              </span>
            </div>

            {/* Isi Teks Soal (Render KaTeX Math jika ada) */}
            <div className="p-5 md:p-7 flex-1 text-base md:text-lg leading-relaxed text-slate-800">
              <KaTeXRenderer content={activeQuestion.questionText} className="font-medium" />
            </div>

            {/* Opsi Jawaban A - E */}
            <div className="px-5 pb-6 flex flex-col gap-2.5">
              {activeQuestion.options.map(opt => {
                const isSelected = selectedOption === opt.key;
                return (
                  <label
                    key={opt.key}
                    onClick={() => setSelectedOption(opt.key)}
                    className={`flex items-start gap-3.5 p-3.5 rounded-lg border-2 cursor-pointer transition-all ${
                      isSelected
                        ? 'border-[#005599] bg-blue-50/80 shadow-sm'
                        : 'border-slate-200 hover:border-slate-300 hover:bg-slate-50'
                    }`}
                  >
                    <div
                      className={`w-7 h-7 rounded-full flex items-center justify-center font-bold text-sm shrink-0 mt-0.5 border-2 transition ${
                        isSelected
                          ? 'bg-[#003366] border-[#003366] text-white shadow'
                          : 'bg-white border-slate-300 text-slate-700'
                      }`}
                    >
                      {opt.key}
                    </div>
                    <div className="text-sm md:text-base text-slate-800 pt-0.5 flex-1">
                      <KaTeXRenderer content={opt.text} />
                    </div>
                  </label>
                );
              })}
            </div>

            {/* Bilah Tombol Navigasi Bawah (Khas BKN) */}
            <div className="bg-[#f8f9fa] border-t border-slate-300 px-4 py-3 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <button
                  onClick={handlePrev}
                  disabled={currentIndex === 0}
                  className="px-4 py-2 rounded bg-slate-200 hover:bg-slate-300 disabled:opacity-40 disabled:cursor-not-allowed text-slate-800 font-bold text-xs md:text-sm flex items-center gap-1 transition"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>Sebelumnya</span>
                </button>

                <button
                  onClick={handleNext}
                  disabled={currentIndex === questions.length - 1}
                  className="px-4 py-2 rounded bg-slate-200 hover:bg-slate-300 disabled:opacity-40 disabled:cursor-not-allowed text-slate-800 font-bold text-xs md:text-sm flex items-center gap-1 transition"
                >
                  <span>Lewati</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={handleToggleDoubtful}
                  className={`px-4 py-2 rounded font-bold text-xs md:text-sm flex items-center gap-1.5 transition border-2 ${
                    isDoubtful
                      ? 'bg-amber-400 border-amber-500 text-slate-900 shadow'
                      : 'bg-amber-100 border-amber-300 text-amber-900 hover:bg-amber-200'
                  }`}
                >
                  <AlertTriangle className="w-4 h-4" />
                  <span>{isDoubtful ? 'Tandai Ragu-Ragu (Aktif)' : 'Ragu-Ragu'}</span>
                </button>

                <button
                  onClick={handleSaveAnswer}
                  className="px-5 py-2 rounded bg-[#005599] hover:bg-[#003e70] text-white font-bold text-xs md:text-sm flex items-center gap-1.5 shadow transition active:scale-95"
                >
                  <Save className="w-4 h-4" />
                  <span>Simpan & Lanjutkan</span>
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Kolom Kanan: Matriks 110 Nomor Soal CAT BKN (4 Kolom) */}
        <aside className="hidden lg:flex lg:col-span-4 flex-col gap-3">
          <div className="bg-white rounded-md shadow-sm border border-slate-300 p-4 flex flex-col">
            <div className="flex items-center justify-between pb-2 border-b border-slate-200 mb-3">
              <span className="font-bold text-slate-800 text-sm md:text-base">DAFTAR NOMOR SOAL</span>
              <span className="text-xs text-slate-500 font-semibold">{questions.length} Butir</span>
            </div>

            {/* Filter Tab Kategori (TWK, TIU, TKP) */}
            <div className="grid grid-cols-4 gap-1 mb-3 text-xs font-bold text-center">
              <button
                onClick={() => setFilterCategory('ALL')}
                className={`py-1 rounded ${filterCategory === 'ALL' ? 'bg-[#003366] text-white' : 'bg-slate-100 text-slate-600'}`}
              >
                Semua
              </button>
              <button
                onClick={() => setFilterCategory('TWK')}
                className={`py-1 rounded ${filterCategory === 'TWK' ? 'bg-[#003366] text-white' : 'bg-slate-100 text-slate-600'}`}
              >
                TWK (30)
              </button>
              <button
                onClick={() => setFilterCategory('TIU')}
                className={`py-1 rounded ${filterCategory === 'TIU' ? 'bg-[#003366] text-white' : 'bg-slate-100 text-slate-600'}`}
              >
                TIU (35)
              </button>
              <button
                onClick={() => setFilterCategory('TKP')}
                className={`py-1 rounded ${filterCategory === 'TKP' ? 'bg-[#003366] text-white' : 'bg-slate-100 text-slate-600'}`}
              >
                TKP (45)
              </button>
            </div>

            {/* Matriks Tombol Nomor 1 s.d. 110 */}
            <div className="max-h-[380px] overflow-y-auto p-1 grid grid-cols-5 sm:grid-cols-6 lg:grid-cols-5 gap-1.5 scrollbar-thin">
              {filteredQuestions.map(q => {
                const ans = answers[q.number];
                const isCurrent = q.number === currentQuestionNumber;
                const hasAnswer = ans && ans.selectedOption !== null;
                const isDoubt = ans && ans.isDoubtful;

                let colorClasses = 'bg-white border-slate-300 text-slate-700 hover:bg-slate-100'; // Belum dijawab
                if (isDoubt) {
                  colorClasses = 'bg-amber-400 border-amber-500 text-slate-950 font-extrabold shadow-sm'; // Ragu-ragu
                } else if (hasAnswer) {
                  colorClasses = 'bg-[#2b9348] border-[#206f36] text-white font-extrabold shadow-sm'; // Terjawab hijau
                }

                if (isCurrent) {
                  colorClasses += ' ring-2 ring-offset-1 ring-blue-600 font-black';
                }

                return (
                  <button
                    key={q.number}
                    onClick={() => {
                      recordCurrentQuestionTime();
                      const targetIdx = questions.findIndex(item => item.number === q.number);
                      if (targetIdx !== -1) setCurrentIndex(targetIdx);
                    }}
                    className={`h-9 text-xs rounded border transition flex flex-col items-center justify-center ${colorClasses}`}
                  >
                    <span>{q.number}</span>
                    {hasAnswer && !isDoubt && (
                      <span className="text-[10px] leading-none opacity-90">{ans.selectedOption}</span>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Petunjuk Warna Standar CAT BKN */}
            <div className="mt-4 pt-3 border-t border-slate-200 grid grid-cols-3 gap-2 text-[11px] text-slate-600 font-medium">
              <div className="flex items-center gap-1.5">
                <span className="w-3.5 h-3.5 rounded bg-[#2b9348] border border-[#206f36] inline-block" />
                <span>Dijawab ({answeredCount})</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-3.5 h-3.5 rounded bg-amber-400 border border-amber-500 inline-block" />
                <span>Ragu ({doubtfulCount})</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-3.5 h-3.5 rounded bg-white border border-slate-300 inline-block" />
                <span>Kosong ({unansweredCount})</span>
              </div>
            </div>

            {/* Quick Action Menus: AI Diagnostic & Radar Formasi */}
            <div className="mt-4 pt-3 border-t border-slate-200 flex flex-col gap-2">
              <button
                onClick={onOpenDiagnostic}
                className="w-full py-2 px-3 rounded bg-indigo-50 hover:bg-indigo-100 text-indigo-900 border border-indigo-200 text-xs font-bold flex items-center justify-center gap-2 transition"
              >
                <BarChart2 className="w-3.5 h-3.5 text-indigo-600" />
                <span>AI Time-Management Heatmap</span>
              </button>

              <button
                onClick={onOpenRadar}
                className="w-full py-2 px-3 rounded bg-emerald-50 hover:bg-emerald-100 text-emerald-900 border border-emerald-200 text-xs font-bold flex items-center justify-center gap-2 transition"
              >
                <Award className="w-3.5 h-3.5 text-emerald-600" />
                <span>Radar Persaingan Formasi 3x Kuota</span>
              </button>
            </div>
          </div>
        </aside>
      </main>

      {/* Sticky Bottom Navigation Bar Khusus Layar Ponsel (Mobile-First Thumb Friendly) */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-white/95 backdrop-blur-md border-t-2 border-slate-300 px-3 py-2.5 z-40 shadow-[0_-4px_16px_rgba(0,0,0,0.12)] flex items-center justify-between gap-1.5">
        <button
          onClick={handlePrev}
          disabled={currentIndex === 0}
          className="p-2 sm:px-3 sm:py-2 rounded-lg bg-slate-200 hover:bg-slate-300 text-slate-800 disabled:opacity-30 font-bold text-xs flex items-center gap-1 active:scale-95 transition"
        >
          <ChevronLeft className="w-4 h-4" />
          <span className="hidden sm:inline">Sebelumnya</span>
        </button>

        <button
          onClick={handleToggleDoubtful}
          className={`px-3 py-2 rounded-lg text-xs font-bold border-2 transition active:scale-95 flex items-center gap-1 ${
            isDoubtful
              ? 'bg-amber-400 border-amber-500 text-slate-950 shadow'
              : 'bg-amber-100 border-amber-300 text-amber-900 hover:bg-amber-200'
          }`}
        >
          <AlertTriangle className="w-3.5 h-3.5" />
          <span>{isDoubtful ? 'Ragu (Aktif)' : 'Ragu'}</span>
        </button>

        <button
          onClick={() => setShowMobileMatrix(true)}
          className="px-2.5 py-2 rounded-lg bg-blue-50 hover:bg-blue-100 border border-blue-200 text-blue-900 text-xs font-bold flex items-center gap-1 active:scale-95 transition"
        >
          <LayoutGrid className="w-3.5 h-3.5 text-blue-700" />
          <span>{currentQuestionNumber}/{questions.length}</span>
        </button>

        <button
          onClick={handleSaveAnswer}
          className="px-4 py-2 rounded-lg bg-[#005599] hover:bg-[#003e70] text-white font-bold text-xs flex items-center gap-1.5 shadow active:scale-95 transition"
        >
          <Save className="w-3.5 h-3.5" />
          <span>Simpan & Lanjut</span>
        </button>
      </div>

      {/* Laci Lembar Nomor Soal Mobile (Bottom Sheet / Modal) */}
      {showMobileMatrix && (
        <div className="lg:hidden fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-end sm:items-center justify-center p-0 sm:p-4">
          <div className="bg-white rounded-t-2xl sm:rounded-xl max-w-lg w-full p-4 sm:p-5 shadow-2xl border border-slate-300 max-h-[85vh] flex flex-col animate-in slide-in-from-bottom duration-200">
            <div className="flex items-center justify-between pb-3 border-b border-slate-200 mb-3">
              <div>
                <h3 className="font-extrabold text-slate-900 text-base">Navigasi Nomor Soal</h3>
                <p className="text-xs text-slate-500">Ketuk nomor untuk langsung lompat ke soal</p>
              </div>
              <button
                onClick={() => setShowMobileMatrix(false)}
                className="p-1.5 rounded-full hover:bg-slate-100 text-slate-500 hover:text-slate-800 transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Filter Tab Kategori */}
            <div className="grid grid-cols-4 gap-1 mb-3 text-xs font-bold text-center">
              <button
                onClick={() => setFilterCategory('ALL')}
                className={`py-1.5 rounded ${filterCategory === 'ALL' ? 'bg-[#003366] text-white' : 'bg-slate-100 text-slate-600'}`}
              >
                Semua
              </button>
              <button
                onClick={() => setFilterCategory('TWK')}
                className={`py-1.5 rounded ${filterCategory === 'TWK' ? 'bg-[#003366] text-white' : 'bg-slate-100 text-slate-600'}`}
              >
                TWK (30)
              </button>
              <button
                onClick={() => setFilterCategory('TIU')}
                className={`py-1.5 rounded ${filterCategory === 'TIU' ? 'bg-[#003366] text-white' : 'bg-slate-100 text-slate-600'}`}
              >
                TIU (35)
              </button>
              <button
                onClick={() => setFilterCategory('TKP')}
                className={`py-1.5 rounded ${filterCategory === 'TKP' ? 'bg-[#003366] text-white' : 'bg-slate-100 text-slate-600'}`}
              >
                TKP (45)
              </button>
            </div>

            {/* Grid 110 Nomor Soal Mobile */}
            <div className="flex-1 overflow-y-auto p-1 grid grid-cols-5 gap-2 max-h-[50vh] scrollbar-thin">
              {filteredQuestions.map(q => {
                const ans = answers[q.number];
                const isCurrent = q.number === currentQuestionNumber;
                const hasAnswer = ans && ans.selectedOption !== null;
                const isDoubt = ans && ans.isDoubtful;

                let colorClasses = 'bg-white border-slate-300 text-slate-700 hover:bg-slate-100';
                if (isDoubt) {
                  colorClasses = 'bg-amber-400 border-amber-500 text-slate-950 font-extrabold shadow-sm';
                } else if (hasAnswer) {
                  colorClasses = 'bg-[#2b9348] border-[#206f36] text-white font-extrabold shadow-sm';
                }

                if (isCurrent) {
                  colorClasses += ' ring-2 ring-offset-1 ring-blue-600 font-black';
                }

                return (
                  <button
                    key={q.number}
                    onClick={() => {
                      recordCurrentQuestionTime();
                      const targetIdx = questions.findIndex(item => item.number === q.number);
                      if (targetIdx !== -1) setCurrentIndex(targetIdx);
                      setShowMobileMatrix(false);
                    }}
                    className={`h-10 text-xs rounded-lg border transition flex flex-col items-center justify-center ${colorClasses}`}
                  >
                    <span className="font-bold">{q.number}</span>
                    {hasAnswer && !isDoubt && (
                      <span className="text-[10px] leading-none opacity-90">{ans.selectedOption}</span>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Keterangan Warna */}
            <div className="mt-3 pt-3 border-t border-slate-200 grid grid-cols-3 gap-2 text-[11px] text-slate-600 font-medium">
              <div className="flex items-center gap-1.5">
                <span className="w-3.5 h-3.5 rounded bg-[#2b9348] inline-block" />
                <span>Dijawab ({answeredCount})</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-3.5 h-3.5 rounded bg-amber-400 inline-block" />
                <span>Ragu ({doubtfulCount})</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-3.5 h-3.5 rounded bg-white border border-slate-300 inline-block" />
                <span>Kosong ({unansweredCount})</span>
              </div>
            </div>

            {/* Quick Action Buttons */}
            <div className="mt-3 pt-2 border-t border-slate-100 flex items-center gap-2">
              <button
                onClick={() => {
                  setShowMobileMatrix(false);
                  onOpenDiagnostic();
                }}
                className="flex-1 py-2 rounded-lg bg-indigo-50 text-indigo-900 border border-indigo-200 text-xs font-bold flex items-center justify-center gap-1 transition"
              >
                <BarChart2 className="w-3.5 h-3.5 text-indigo-600" />
                <span>AI Heatmap</span>
              </button>
              <button
                onClick={() => {
                  setShowMobileMatrix(false);
                  onOpenRadar();
                }}
                className="flex-1 py-2 rounded-lg bg-emerald-50 text-emerald-900 border border-emerald-200 text-xs font-bold flex items-center justify-center gap-1 transition"
              >
                <Award className="w-3.5 h-3.5 text-emerald-600" />
                <span>Radar Formasi</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Confirmation Modal: Selesai Ujian */}
      {showConfirmModal && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg max-w-md w-full p-6 shadow-2xl border border-slate-300 animate-in fade-in zoom-in-95 duration-150">
            <h3 className="text-lg font-bold text-slate-900 mb-2 flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-amber-500" />
              Konfirmasi Selesai Ujian
            </h3>
            <p className="text-sm text-slate-600 mb-4 leading-relaxed">
              Apakah Anda yakin ingin mengakhiri sesi ujian ini? Skor SKD BKN akan langsung dihitung secara otomatis.
            </p>

            <div className="bg-slate-50 p-3 rounded-lg border border-slate-200 text-xs space-y-1.5 mb-5 font-medium">
              <div className="flex justify-between">
                <span>Soal Terjawab:</span>
                <span className="font-bold text-emerald-600">{answeredCount} butir</span>
              </div>
              <div className="flex justify-between">
                <span>Soal Ragu-Ragu:</span>
                <span className="font-bold text-amber-600">{doubtfulCount} butir</span>
              </div>
              <div className="flex justify-between">
                <span>Soal Belum Terjawab:</span>
                <span className="font-bold text-red-600">{unansweredCount} butir</span>
              </div>
              <div className="flex justify-between pt-1 border-t border-slate-200">
                <span>Sisa Waktu:</span>
                <span className="font-bold text-slate-800">{formatTime(remainingSeconds)}</span>
              </div>
            </div>

            <div className="flex items-center justify-end gap-2.5">
              <button
                onClick={() => setShowConfirmModal(false)}
                className="px-4 py-2 rounded text-slate-700 bg-slate-100 hover:bg-slate-200 font-bold text-xs transition"
              >
                Kembali Mengerjakan
              </button>
              <button
                onClick={handleManualSubmit}
                className="px-4 py-2 rounded text-white bg-[#d90429] hover:bg-[#b50322] font-bold text-xs transition shadow"
              >
                Ya, Selesai Ujian
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
