'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';

interface QuestionManifestItem {
  number: number;
  category: 'TWK' | 'TIU' | 'TKP';
  subCategory: string;
  questionText: string;
  correctKey: string;
  voicePreset?: 'tutor' | 'podcaster' | 'storyteller';
  voiceLabel?: string;
  voiceShort?: string;
  videoFilename: string;
  videoUrl: string;
  isRendered: boolean;
  isMotion?: boolean;
  fileSize: string | null;
}

interface BatchProgress {
  total: number;
  done: number;
  remaining: number;
  distribution: {
    buSari: { done: number; target: number };
    raka: { done: number; target: number };
    nadia: { done: number; target: number };
  };
  currentQuestion: number | null;
  avgSecPerVideo: number | null;
  etaMinutes: number | null;
  updatedAt: string;
}

export default function ShortsPage() {
  const [questions, setQuestions] = useState<QuestionManifestItem[]>([]);
  const [progress, setProgress] = useState<BatchProgress | null>(null);
  const [activeCategory, setActiveCategory] = useState<'ALL' | 'TWK' | 'TIU' | 'TKP'>('ALL');
  const [activeVoiceFilter, setActiveVoiceFilter] = useState<'ALL' | 'tutor' | 'podcaster' | 'storyteller'>('ALL');
  const [selectedNumber, setSelectedNumber] = useState<number>(1);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [likes, setLikes] = useState<number>(3420);
  const [hasLiked, setHasLiked] = useState<boolean>(false);

  const videoRef = useRef<HTMLVideoElement>(null);

  // Fetch Manifest & Live Batch Progress (auto-refresh every 8s while rendering)
  useEffect(() => {
    const fetchAll = () => {
      fetch(`/shorts/videos/manifest.json?t=${Date.now()}`)
        .then((res) => res.json())
        .then((data: QuestionManifestItem[]) => setQuestions(data))
        .catch(() => {});
      fetch(`/shorts/videos/batch-progress.json?t=${Date.now()}`)
        .then((res) => (res.ok ? res.json() : null))
        .then((data: BatchProgress | null) => {
          if (data) setProgress(data);
        })
        .catch(() => {});
    };
    fetchAll();
    const timer = setInterval(fetchAll, 8000);
    return () => clearInterval(timer);
  }, []);

  // Filtered Questions
  const filteredQuestions = questions.filter((q) => {
    if (activeCategory !== 'ALL' && q.category !== activeCategory) return false;
    if (activeVoiceFilter !== 'ALL' && q.voicePreset !== activeVoiceFilter) return false;
    return true;
  });

  // Current active question
  const currentQuestion: QuestionManifestItem = questions.find((q) => q.number === selectedNumber) || {
    number: 1,
    category: 'TWK',
    subCategory: 'Pancasila & Pengamalan',
    questionText: 'Seorang ASN diinstruksikan oleh atasannya untuk merekayasa laporan pengadaan...',
    correctKey: 'C',
    voicePreset: 'tutor',
    voiceLabel: 'Bu Sari (Tutor Bimbel)',
    voiceShort: 'Bu Sari',
    videoFilename: 'twk-q001.mp4',
    videoUrl: '/shorts/videos/twk-q001.mp4',
    isRendered: true,
    isMotion: true,
    fileSize: '15.90 MB',
  };

  const getVideoSrc = () => currentQuestion.videoUrl;

  const handleSelectQuestion = (qNum: number) => {
    setSelectedNumber(qNum);
    const targetQ = questions.find((q) => q.number === qNum);
    if (targetQ && videoRef.current) {
      videoRef.current.src = targetQ.videoUrl;
      videoRef.current.load();
      videoRef.current.play().catch(() => {});
      setIsPlaying(true);
    }
  };

  const togglePlay = () => {
    if (!videoRef.current) return;
    if (videoRef.current.paused) {
      videoRef.current.play();
      setIsPlaying(true);
    } else {
      videoRef.current.pause();
      setIsPlaying(false);
    }
  };

  const toggleLike = () => {
    if (hasLiked) {
      setLikes((prev) => prev - 1);
      setHasLiked(false);
    } else {
      setLikes((prev) => prev + 1);
      setHasLiked(true);
    }
  };

  // Subtest Dynamic Theme Classes
  const getThemeStyles = (cat: string) => {
    switch (cat) {
      case 'TWK':
        return {
          glow: 'shadow-rose-600/30 ring-rose-700/50 border-rose-600/40',
          badgeBg: 'bg-rose-500/20 text-rose-300 border-rose-500/30',
          titleColor: 'from-rose-400 via-amber-300 to-rose-200',
          btnBg: 'bg-gradient-to-r from-rose-600 to-red-700 hover:from-rose-500 hover:to-red-600 text-white shadow-rose-900/30',
          themeLabel: 'Tema: Deep Crimson & Emas Kebangsaan (Merah Putih Modern)'
        };
      case 'TIU':
        return {
          glow: 'shadow-cyan-500/30 ring-cyan-700/50 border-cyan-500/40',
          badgeBg: 'bg-cyan-500/20 text-cyan-300 border-cyan-500/30',
          titleColor: 'from-cyan-400 via-sky-300 to-blue-300',
          btnBg: 'bg-gradient-to-r from-cyan-600 to-blue-700 hover:from-cyan-500 hover:to-blue-600 text-white shadow-cyan-900/30',
          themeLabel: 'Tema: Deep Slate & Neon Cyan (Modern Tech & Math Focus)'
        };
      case 'TKP':
        return {
          glow: 'shadow-emerald-500/30 ring-emerald-700/50 border-emerald-500/40',
          badgeBg: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30',
          titleColor: 'from-emerald-400 via-teal-300 to-green-300',
          btnBg: 'bg-gradient-to-r from-emerald-600 to-teal-700 hover:from-emerald-500 hover:to-teal-600 text-white shadow-emerald-900/30',
          themeLabel: 'Tema: Deep Forest Emerald & Mint (Integritas ASN BerAKHLAK)'
        };
      default:
        return {
          glow: 'shadow-blue-500/30 ring-blue-700/50 border-blue-500/40',
          badgeBg: 'bg-blue-500/20 text-blue-300 border-blue-500/30',
          titleColor: 'from-blue-400 to-indigo-300',
          btnBg: 'bg-blue-600 hover:bg-blue-500 text-white',
          themeLabel: 'Standar'
        };
    }
  };

  const theme = getThemeStyles(currentQuestion.category);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col items-center p-4 py-8 md:py-12">
      {/* Top Banner */}
      <div className="text-center mb-6 max-w-2xl">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-gradient-to-r from-rose-500/10 via-cyan-500/10 to-emerald-500/10 border border-slate-700/80 rounded-full text-xs font-semibold uppercase tracking-wider mb-2">
          <span>🎬</span> Remotion Motion Graphics • Gemini 3.8 Flash TTS
        </div>
        <h1 className="text-2xl md:text-4xl font-extrabold bg-gradient-to-r from-rose-400 via-cyan-300 to-emerald-400 bg-clip-text text-transparent">
          Bedah Soal SKD CPNS Paket 1 (110 Video)
        </h1>
        <p className="text-xs md:text-sm text-slate-400 mt-2">
          100% Sinkron per Kata • 50% Bu Sari (55 Soal) • 25% Raka (28 Soal) • 25% Nadia (27 Soal)
        </p>
      </div>

      {/* LIVE BATCH PROGRESS + VOICE DISTRIBUTION FILTER */}
      <div className="w-full max-w-5xl bg-slate-900/90 border border-cyan-500/35 rounded-3xl p-5 mb-6 shadow-xl">
        <div className="flex flex-col gap-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <span className="text-2xl">🚀</span>
              <div>
                <div className="text-xs font-bold text-cyan-400 uppercase tracking-wider">
                  Status Render Motion Graphics Paket 1
                </div>
                <div className="text-sm font-semibold text-white">
                  {progress
                    ? progress.remaining === 0
                      ? `✅ Seluruh ${progress.total} video Motion Graphics tuntas!`
                      : `Selesai ${progress.done}/${progress.total} soal${progress.currentQuestion ? ` • Sedang render Soal #${progress.currentQuestion}` : ''}${progress.etaMinutes ? ` • Estimasi sisa ±${progress.etaMinutes} menit` : ''}`
                    : 'Memuat status batch...'}
                </div>
              </div>
            </div>
            <div className="text-xs font-mono font-bold text-emerald-300 bg-emerald-950/60 border border-emerald-700/50 px-3 py-1.5 rounded-xl">
              {progress ? `${Math.round((progress.done / progress.total) * 100)}% (${progress.done}/${progress.total})` : '...'}
            </div>
          </div>

          {/* Overall Progress Bar */}
          <div className="w-full h-2.5 bg-slate-950 rounded-full overflow-hidden border border-slate-800">
            <div
              className="h-full bg-gradient-to-r from-emerald-400 via-cyan-400 to-pink-400 transition-all duration-700"
              style={{ width: `${progress ? Math.min(100, (progress.done / progress.total) * 100) : 1}%` }}
            />
          </div>

          {/* 3 Voice Mix Filter Cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5">
            <button
              onClick={() => setActiveVoiceFilter('ALL')}
              className={`text-left p-3 rounded-2xl border transition-all ${
                activeVoiceFilter === 'ALL'
                  ? 'bg-slate-700 text-white border-slate-500 shadow-lg'
                  : 'bg-slate-950/70 border-slate-800 text-slate-300 hover:bg-slate-800/70'
              }`}
            >
              <div className="text-[11px] font-bold opacity-80">Semua Pengisi Suara</div>
              <div className="text-sm font-extrabold">110 Soal (100%)</div>
            </button>

            <button
              onClick={() => setActiveVoiceFilter('tutor')}
              className={`text-left p-3 rounded-2xl border transition-all ${
                activeVoiceFilter === 'tutor'
                  ? 'bg-emerald-500 text-slate-950 border-emerald-300 shadow-lg shadow-emerald-500/25'
                  : 'bg-slate-950/70 border-emerald-900/50 text-emerald-200 hover:bg-emerald-950/40'
              }`}
            >
              <div className="text-[11px] font-bold opacity-90">👩‍🏫 Bu Sari • 50%</div>
              <div className="text-sm font-extrabold">
                {progress ? `${progress.distribution.buSari.done}/${progress.distribution.buSari.target} Soal` : '55 Soal'}
              </div>
            </button>

            <button
              onClick={() => setActiveVoiceFilter('podcaster')}
              className={`text-left p-3 rounded-2xl border transition-all ${
                activeVoiceFilter === 'podcaster'
                  ? 'bg-cyan-400 text-slate-950 border-cyan-200 shadow-lg shadow-cyan-500/25'
                  : 'bg-slate-950/70 border-cyan-900/50 text-cyan-200 hover:bg-cyan-950/40'
              }`}
            >
              <div className="text-[11px] font-bold opacity-90">🎙️ Raka • 25%</div>
              <div className="text-sm font-extrabold">
                {progress ? `${progress.distribution.raka.done}/${progress.distribution.raka.target} Soal` : '28 Soal'}
              </div>
            </button>

            <button
              onClick={() => setActiveVoiceFilter('storyteller')}
              className={`text-left p-3 rounded-2xl border transition-all ${
                activeVoiceFilter === 'storyteller'
                  ? 'bg-pink-500 text-white border-pink-300 shadow-lg shadow-pink-500/25'
                  : 'bg-slate-950/70 border-pink-900/50 text-pink-200 hover:bg-pink-950/40'
              }`}
            >
              <div className="text-[11px] font-bold opacity-90">🔥 Nadia • 25%</div>
              <div className="text-sm font-extrabold">
                {progress ? `${progress.distribution.nadia.done}/${progress.distribution.nadia.target} Soal` : '27 Soal'}
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* Subtest Tabs */}
      <div className="flex flex-wrap items-center justify-center gap-2 bg-slate-900/80 backdrop-blur-md border border-slate-800 p-1.5 rounded-2xl mb-6">
        <button
          onClick={() => setActiveCategory('ALL')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
            activeCategory === 'ALL'
              ? 'bg-slate-700 text-white shadow-md'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          Semua Subtes (110)
        </button>
        <button
          onClick={() => setActiveCategory('TWK')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
            activeCategory === 'TWK'
              ? 'bg-rose-700 text-white shadow-lg shadow-rose-900/40'
              : 'text-rose-400 hover:text-rose-200'
          }`}
        >
          <span>🔴</span> TWK (Soal 1–30)
        </button>
        <button
          onClick={() => setActiveCategory('TIU')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
            activeCategory === 'TIU'
              ? 'bg-cyan-700 text-white shadow-lg shadow-cyan-900/40'
              : 'text-cyan-400 hover:text-cyan-200'
          }`}
        >
          <span>🔵</span> TIU (Soal 31–65)
        </button>
        <button
          onClick={() => setActiveCategory('TKP')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
            activeCategory === 'TKP'
              ? 'bg-emerald-700 text-white shadow-lg shadow-emerald-900/40'
              : 'text-emerald-400 hover:text-emerald-200'
          }`}
        >
          <span>🟢</span> TKP (Soal 66–110)
        </button>
      </div>

      {/* Main Studio Grid */}
      <div className="max-w-6xl w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Smartphone Video Simulator */}
        <div className="lg:col-span-5 flex flex-col items-center">
          {/* Subtest Theme Badge */}
          <div className={`px-4 py-1.5 rounded-xl text-xs font-bold border mb-3 flex items-center gap-2 ${theme.badgeBg}`}>
            <span>⭐</span> {theme.themeLabel}
          </div>

          {/* Smartphone Frame */}
          <div
            className={`relative w-[320px] h-[570px] md:w-[350px] md:h-[620px] bg-black rounded-[36px] overflow-hidden shadow-2xl ring-4 transition-all duration-500 flex flex-col ${theme.glow}`}
          >
            {/* Notch / Speaker bar */}
            <div className="absolute top-2 left-1/2 -translate-x-1/2 w-28 h-4 bg-slate-900/90 rounded-full z-30 border border-slate-800" />

            {/* Video Player */}
            <video
              ref={videoRef}
              src={getVideoSrc()}
              autoPlay
              loop
              playsInline
              className="w-full h-full object-cover cursor-pointer"
              onClick={togglePlay}
            />

            {/* Side Action Bar */}
            <div className="absolute right-3 bottom-20 flex flex-col items-center gap-3.5 z-20">
              <button
                onClick={toggleLike}
                className={`w-11 h-11 rounded-full backdrop-blur-md border border-white/20 flex flex-col items-center justify-center text-sm transition-transform active:scale-90 ${
                  hasLiked ? 'bg-rose-500/80 text-white' : 'bg-slate-900/70 text-white hover:bg-slate-800/80'
                }`}
              >
                <span className="text-base">❤️</span>
                <span className="text-[10px] font-bold">{likes}</span>
              </button>

              <div className="w-11 h-11 rounded-full bg-slate-900/70 backdrop-blur-md border border-white/20 flex flex-col items-center justify-center text-white text-sm">
                <span className="text-base">💬</span>
                <span className="text-[10px] font-bold">1.2k</span>
              </div>

              <a
                href={getVideoSrc()}
                download={currentQuestion.videoFilename}
                className={`w-11 h-11 rounded-full backdrop-blur-md border border-white/20 flex flex-col items-center justify-center text-white text-sm transition-transform active:scale-90 ${theme.btnBg}`}
                title="Download MP4"
              >
                <span className="text-base">📥</span>
                <span className="text-[9px] font-bold">Save</span>
              </a>
            </div>

            {/* Overlay Info at bottom */}
            <div className="absolute bottom-4 left-4 right-16 z-20 pointer-events-none">
              <div className="flex items-center gap-1.5 font-bold text-xs text-white drop-shadow-md mb-1">
                <span>🛡️</span> @lolosujian.com
              </div>
              <p className="text-xs text-slate-100 font-semibold line-clamp-2 drop-shadow-md leading-relaxed">
                Soal #{currentQuestion.number} ({currentQuestion.category}) • {currentQuestion.subCategory}
              </p>
            </div>

            {/* Pause indicator */}
            {!isPlaying && (
              <div
                onClick={togglePlay}
                className="absolute inset-0 bg-black/45 backdrop-blur-xs flex items-center justify-center z-30 cursor-pointer"
              >
                <div className="w-16 h-16 rounded-full bg-white/20 border border-white/40 flex items-center justify-center text-3xl text-white">
                  ▶
                </div>
              </div>
            )}
          </div>

          {/* Player Controls */}
          <div className="flex flex-wrap items-center justify-center gap-2 mt-4">
            <button
              onClick={() => {
                if (videoRef.current) {
                  videoRef.current.currentTime = 0;
                  videoRef.current.play();
                  setIsPlaying(true);
                }
              }}
              className="px-4 py-2 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-semibold rounded-xl text-slate-200 transition-colors"
            >
              🔄 Putar Ulang
            </button>

            <a
              href={getVideoSrc()}
              download={currentQuestion.videoFilename}
              className={`px-4 py-2 text-xs font-bold rounded-xl flex items-center gap-1.5 shadow-md transition-all ${theme.btnBg}`}
            >
              <span>📥</span> Unduh MP4
            </a>
          </div>

          {/* Video Specs Tag */}
          <div className="flex flex-wrap justify-center gap-2 mt-3 text-[11px] text-slate-400">
            <span className="bg-slate-900 border border-slate-800 px-2.5 py-1 rounded-md">📐 1080 × 1920 (9:16 Vertikal)</span>
            <span className="bg-slate-900 border border-slate-800 px-2.5 py-1 rounded-md">⚡ 30 FPS H.264 MP4</span>
            <span className="bg-slate-900 border border-slate-800 px-2.5 py-1 rounded-md">
              🎵 BGM: Monkeys Spinning Monkeys
            </span>
          </div>
        </div>

        {/* Right Column: Question Navigator & Details */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          {/* Active Question Detail Card */}
          <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 shadow-xl">
            <div className="flex items-center justify-between pb-4 border-b border-slate-800 mb-4">
              <div className="flex items-center gap-3">
                <span className={`px-3 py-1 rounded-xl text-xs font-extrabold uppercase ${theme.badgeBg}`}>
                  {currentQuestion.category} #{currentQuestion.number}
                </span>
                <h2 className="text-base font-bold text-white">
                  {currentQuestion.subCategory}
                </h2>
              </div>
              <div className="text-xs text-slate-400">
                Kunci: <span className="font-extrabold text-emerald-400 text-sm">{currentQuestion.correctKey}</span>
              </div>
            </div>

            <div className="text-sm text-slate-200 leading-relaxed font-medium mb-4">
              {currentQuestion.questionText}
            </div>

            <div className="p-3.5 bg-slate-950/60 rounded-2xl border border-slate-800/80 text-xs text-slate-300 flex flex-wrap items-center justify-between gap-2">
              <div>
                <span className="font-bold text-cyan-400">🎙️ Pengisi Suara:</span>{' '}
                <span className="font-bold text-white">{currentQuestion.voiceLabel || 'Bu Sari (Tutor Bimbel)'}</span>
              </div>
              <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold ${currentQuestion.isMotion ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40' : 'bg-slate-800 text-slate-400'}`}>
                {currentQuestion.isMotion ? '🎬 Motion Graphics Siap' : '⏳ Menunggu Antrean Motion'}
              </span>
            </div>
          </div>

          {/* Question Grid Selector */}
          <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 shadow-xl">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <span>📑</span> Pilih Soal ({filteredQuestions.length} Soal)
              </h3>
              <div className="flex items-center gap-3 text-xs text-slate-400">
                <span className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 inline-block"></span> Motion Siap
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-slate-600 inline-block"></span> Antrean
                </span>
              </div>
            </div>

            {/* Quick Pills Grid */}
            <div className="grid grid-cols-5 sm:grid-cols-10 gap-2 max-h-64 overflow-y-auto pr-1">
              {filteredQuestions.map((q) => {
                const isSelected = q.number === selectedNumber;
                let catBorder = 'border-slate-800';
                if (q.category === 'TWK') catBorder = 'border-rose-900/50';
                if (q.category === 'TIU') catBorder = 'border-cyan-900/50';
                if (q.category === 'TKP') catBorder = 'border-emerald-900/50';

                const vDot =
                  q.voicePreset === 'podcaster'
                    ? 'text-cyan-300'
                    : q.voicePreset === 'storyteller'
                    ? 'text-pink-300'
                    : 'text-emerald-300';

                return (
                  <button
                    key={q.number}
                    onClick={() => handleSelectQuestion(q.number)}
                    title={`Soal #${q.number} (${q.category}) • ${q.voiceLabel || 'Bu Sari'}`}
                    className={`h-12 rounded-xl text-xs font-bold border transition-all flex flex-col items-center justify-center relative ${
                      isSelected
                        ? 'bg-blue-600 text-white ring-2 ring-blue-400 border-transparent shadow-lg'
                        : `${catBorder} bg-slate-950/80 text-slate-300 hover:bg-slate-800 hover:text-white`
                    }`}
                  >
                    <span>#{q.number}</span>
                    <span className={`text-[9px] font-semibold leading-none mt-0.5 ${isSelected ? 'text-white/90' : vDot}`}>
                      {q.voiceShort || 'Sari'}
                    </span>
                    <span
                      className={`absolute top-1 right-1 w-1.5 h-1.5 rounded-full ${
                        q.isMotion ? 'bg-emerald-400' : 'bg-slate-700'
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Audio Distribution Note */}
          <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 shadow-xl">
            <h3 className="text-sm font-bold text-white flex items-center gap-2 mb-2">
              <span>🗣️</span> Distribusi Pengisi Suara Google AI Studio (Paket 1):
            </h3>
            <div className="space-y-2 text-xs text-slate-300 leading-relaxed">
              <div className="flex items-start gap-2">
                <span className="text-emerald-400 font-bold">50%</span>
                <div>
                  <b className="text-emerald-300">Bu Sari (`id-id-tutor-1`) — 55 Soal:</b> Tutor wanita hangat, sabar & jernih untuk penjelasan konsep dari nol.
                </div>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-cyan-400 font-bold">25%</span>
                <div>
                  <b className="text-cyan-300">Raka (`id-id-podcaster-1`) — 28 Soal:</b> Host pria Jakarta yang tegas, percaya diri & lugas.
                </div>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-pink-400 font-bold">25%</span>
                <div>
                  <b className="text-pink-300">Nadia (`id-id-storyteller-1`) — 27 Soal:</b> Kreator wanita muda Jakarta yang santai, luwes & kekinian.
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Navigation */}
      <div className="mt-12 text-center">
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-6 py-2.5 bg-slate-900 hover:bg-slate-800 border border-slate-800 text-sm font-semibold rounded-xl text-slate-300 transition-colors"
        >
          <span>←</span> Kembali ke Dashboard Lolos Ujian
        </Link>
      </div>
    </div>
  );
}
