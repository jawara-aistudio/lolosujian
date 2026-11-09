'use client';

import React, { useState, useEffect } from 'react';
import { FlashcardItem } from '@/types/exam';
import { initialFlashcards } from '@/data/mockFlashcards';
import { saveFlashcardsProgress, loadFlashcardsProgress } from '@/lib/storage';
import { KaTeXRenderer } from '@/components/ui/KaTeXRenderer';
import { RotateCw, CheckCircle, HelpCircle, XCircle, Sparkles, BookOpen, Layers } from 'lucide-react';

interface FlashcardDeckProps {
  onClose?: () => void;
}

export const FlashcardDeck: React.FC<FlashcardDeckProps> = ({ onClose }) => {
  const [cards, setCards] = useState<FlashcardItem[]>(() => {
    return loadFlashcardsProgress() || initialFlashcards;
  });
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [isFlipped, setIsFlipped] = useState<boolean>(false);
  const [activeCategory, setActiveCategory] = useState<'ALL' | 'TWK' | 'TIU'>('ALL');

  useEffect(() => {
    saveFlashcardsProgress(cards);
  }, [cards]);

  const filteredCards = cards.filter(c => {
    if (activeCategory === 'ALL') return true;
    return c.category === activeCategory;
  });

  const currentCard = filteredCards[currentIndex] || filteredCards[0];

  const handleNextCard = () => {
    setIsFlipped(false);
    if (currentIndex < filteredCards.length - 1) {
      setCurrentIndex(prev => prev + 1);
    } else {
      setCurrentIndex(0);
    }
  };

  const handleAnswerQuality = (quality: 'forgot' | 'doubtful' | 'mastered') => {
    if (!currentCard) return;

    setCards(prevCards =>
      prevCards.map(c => {
        if (c.id === currentCard.id) {
          let nextBox = c.leitnerBox;
          if (quality === 'forgot') nextBox = 1;
          else if (quality === 'doubtful') nextBox = Math.max(1, c.leitnerBox);
          else if (quality === 'mastered') nextBox = Math.min(3, c.leitnerBox + 1);

          return {
            ...c,
            leitnerBox: nextBox,
            lastReviewed: Date.now(),
          };
        }
        return c;
      })
    );

    handleNextCard();
  };

  const box1Count = cards.filter(c => c.leitnerBox === 1).length;
  const box2Count = cards.filter(c => c.leitnerBox === 2).length;
  const box3Count = cards.filter(c => c.leitnerBox === 3).length;

  return (
    <div className="bg-white rounded-xl shadow-lg border border-slate-200 p-4 md:p-6 max-w-2xl w-full mx-auto flex flex-col">
      {/* Header Deck */}
      <div className="flex items-center justify-between pb-3 border-b border-slate-200 mb-4">
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-lg bg-amber-500 flex items-center justify-center text-white shadow">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-extrabold text-slate-900 text-base md:text-lg">
              Spaced Repetition Flashcards
            </h3>
            <p className="text-xs text-slate-500">
              Hafalan Pasal UUD 1945, Pilar Negara & Trik Cepat Rumus TIU
            </p>
          </div>
        </div>

        {onClose && (
          <button
            onClick={onClose}
            className="text-xs font-semibold px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 transition"
          >
            Kembali
          </button>
        )}
      </div>

      {/* Filter Category & Leitner Progress */}
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4 text-xs font-bold">
        <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-lg">
          <button
            onClick={() => {
              setActiveCategory('ALL');
              setCurrentIndex(0);
              setIsFlipped(false);
            }}
            className={`px-3 py-1 rounded-md transition ${activeCategory === 'ALL' ? 'bg-white shadow text-slate-900' : 'text-slate-500'}`}
          >
            Semua
          </button>
          <button
            onClick={() => {
              setActiveCategory('TWK');
              setCurrentIndex(0);
              setIsFlipped(false);
            }}
            className={`px-3 py-1 rounded-md transition ${activeCategory === 'TWK' ? 'bg-white shadow text-slate-900' : 'text-slate-500'}`}
          >
            TWK (Pasal)
          </button>
          <button
            onClick={() => {
              setActiveCategory('TIU');
              setCurrentIndex(0);
              setIsFlipped(false);
            }}
            className={`px-3 py-1 rounded-md transition ${activeCategory === 'TIU' ? 'bg-white shadow text-slate-900' : 'text-slate-500'}`}
          >
            TIU (Rumus)
          </button>
        </div>

        {/* Leitner Box Indicators */}
        <div className="flex items-center gap-2 text-[11px]">
          <span className="bg-red-100 text-red-800 px-2 py-0.5 rounded font-bold">
            Kotak 1: {box1Count}
          </span>
          <span className="bg-amber-100 text-amber-800 px-2 py-0.5 rounded font-bold">
            Kotak 2: {box2Count}
          </span>
          <span className="bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded font-bold">
            Kotak 3: {box3Count}
          </span>
        </div>
      </div>

      {/* Interactive 3D Flashcard Flip */}
      {currentCard ? (
        <div className="flex flex-col items-center">
          <div
            onClick={() => setIsFlipped(!isFlipped)}
            className="w-full min-h-[260px] p-6 rounded-2xl border-2 border-slate-300 bg-gradient-to-br from-white to-slate-50 shadow-md cursor-pointer hover:border-amber-400 hover:shadow-lg transition-all flex flex-col justify-between relative group select-none"
          >
            {/* Top Card Info */}
            <div className="flex items-center justify-between text-xs text-slate-500 font-bold border-b border-slate-200 pb-2">
              <span className="bg-slate-200 text-slate-800 px-2.5 py-0.5 rounded">
                {currentCard.category} • Kartu {currentIndex + 1} dari {filteredCards.length}
              </span>
              <span className="text-amber-600 flex items-center gap-1 font-semibold">
                <RotateCw className="w-3.5 h-3.5 group-hover:rotate-180 transition-transform duration-500" />
                Klik untuk Membalik
              </span>
            </div>

            {/* Content (Front vs Back) */}
            <div className="my-auto py-4 text-center">
              {!isFlipped ? (
                <div>
                  <h4 className="text-xs uppercase font-extrabold text-amber-700 tracking-wider mb-2">
                    {currentCard.title}
                  </h4>
                  <div className="text-base md:text-lg font-bold text-slate-900 leading-relaxed">
                    <KaTeXRenderer content={currentCard.question} />
                  </div>
                </div>
              ) : (
                <div className="animate-in fade-in duration-200">
                  <h4 className="text-xs uppercase font-extrabold text-emerald-700 tracking-wider mb-2">
                    Jawaban & Pembahasan
                  </h4>
                  <div className="text-base md:text-lg font-bold text-slate-900 leading-relaxed mb-3">
                    <KaTeXRenderer content={currentCard.answer} />
                  </div>
                  {currentCard.mnemonicTips && (
                    <div className="mt-3 p-2.5 rounded-lg bg-amber-50 border border-amber-200 text-xs text-amber-900 text-left">
                      <span className="font-bold">💡 Jembatan Keledai (Tips Hafalan): </span>
                      <span>{currentCard.mnemonicTips}</span>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Bottom Card Footer */}
            <div className="text-center text-[11px] text-slate-400 pt-2 border-t border-slate-100">
              Status Pengulangan: Kotak {currentCard.leitnerBox} (
              {currentCard.leitnerBox === 1
                ? 'Perlu sering diulang'
                : currentCard.leitnerBox === 2
                ? 'Mulai hafal'
                : 'Sangat mahir'}
              )
            </div>
          </div>

          {/* Action Quality Buttons (Leitner Feedback) */}
          <div className="grid grid-cols-3 gap-2 w-full mt-4">
            <button
              onClick={() => handleAnswerQuality('forgot')}
              className="py-2.5 px-3 rounded-xl bg-red-50 hover:bg-red-100 text-red-700 border border-red-200 font-bold text-xs flex items-center justify-center gap-1.5 transition active:scale-95"
            >
              <XCircle className="w-4 h-4 text-red-500" />
              <span>Lupa (Ulangi)</span>
            </button>
            <button
              onClick={() => handleAnswerQuality('doubtful')}
              className="py-2.5 px-3 rounded-xl bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-200 font-bold text-xs flex items-center justify-center gap-1.5 transition active:scale-95"
            >
              <HelpCircle className="w-4 h-4 text-amber-600" />
              <span>Ragu-Ragu</span>
            </button>
            <button
              onClick={() => handleAnswerQuality('mastered')}
              className="py-2.5 px-3 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 font-bold text-xs flex items-center justify-center gap-1.5 transition active:scale-95"
            >
              <CheckCircle className="w-4 h-4 text-emerald-600" />
              <span>Paham (Naik Kotak)</span>
            </button>
          </div>
        </div>
      ) : (
        <div className="text-center py-10 text-slate-500">
          Belum ada kartu flashcard pada kategori ini.
        </div>
      )}
    </div>
  );
};
