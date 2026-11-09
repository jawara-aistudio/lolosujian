'use client';

import React, { useState, useMemo } from 'react';
import { Question, UserAnswer, ExamScoreResult } from '@/types/exam';
import { getFullExamQuestions } from '@/data/mockExam';
import { CatBknScreen } from '@/components/cat-bkn/CatBknScreen';
import { MicroLearningScreen } from '@/components/micro-learning/MicroLearningScreen';
import { FlashcardDeck } from '@/components/flashcards/FlashcardDeck';
import { TimeDiagnosticModal } from '@/components/analytics/TimeDiagnosticModal';
import { FormationRadarModal } from '@/components/analytics/FormationRadarModal';
import { ExamResultModal } from '@/components/cat-bkn/ExamResultModal';
import { ReviewExplanationModal } from '@/components/cat-bkn/ReviewExplanationModal';
import { clearActiveSession } from '@/lib/storage';

export default function Home() {
  const [mode, setMode] = useState<'cat-bkn' | 'micro-learning' | 'flashcards'>('cat-bkn');
  const [questions] = useState<Question[]>(() => getFullExamQuestions());
  const [answers, setAnswers] = useState<Record<number, UserAnswer>>({});
  const [scoreResult, setScoreResult] = useState<ExamScoreResult | null>(null);

  // Modals state
  const [showDiagnostic, setShowDiagnostic] = useState<boolean>(false);
  const [showRadar, setShowRadar] = useState<boolean>(false);
  const [showResult, setShowResult] = useState<boolean>(false);
  const [showReview, setShowReview] = useState<boolean>(false);

  const handleFinishExam = (result: ExamScoreResult, userAns: Record<number, UserAnswer>) => {
    setScoreResult(result);
    setAnswers(userAns);
    setShowResult(true);
  };

  const handleResetExam = () => {
    clearActiveSession();
    setAnswers({});
    setScoreResult(null);
    setShowResult(false);
    setShowReview(false);
    setShowDiagnostic(false);
    setShowRadar(false);
    window.location.reload();
  };

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col font-sans">
      {/* 1. Flashcard Mode */}
      {mode === 'flashcards' && (
        <div className="flex-1 p-4 md:p-8 flex items-center justify-center">
          <FlashcardDeck onClose={() => setMode('cat-bkn')} />
        </div>
      )}

      {/* 2. Micro-Learning Mode */}
      {mode === 'micro-learning' && (
        <MicroLearningScreen
          questions={questions}
          onBackToMain={() => setMode('cat-bkn')}
        />
      )}

      {/* 3. Main CAT BKN Simulation Engine (Mode Tempur) */}
      {mode === 'cat-bkn' && (
        <CatBknScreen
          questions={questions}
          onFinishExam={handleFinishExam}
          onOpenDiagnostic={() => setShowDiagnostic(true)}
          onOpenRadar={() => setShowRadar(true)}
          onSwitchMode={() => setMode('micro-learning')}
        />
      )}

      {/* Global Modals */}

      {/* Result Modal */}
      {showResult && scoreResult && (
        <ExamResultModal
          scoreResult={scoreResult}
          onOpenDiagnostic={() => {
            setShowResult(false);
            setShowDiagnostic(true);
          }}
          onOpenRadar={() => {
            setShowResult(false);
            setShowRadar(true);
          }}
          onOpenReview={() => {
            setShowResult(false);
            setShowReview(true);
          }}
          onResetExam={handleResetExam}
        />
      )}

      {/* AI Time Diagnostic Modal */}
      {showDiagnostic && (
        <TimeDiagnosticModal
          questions={questions}
          answers={answers}
          scoreResult={scoreResult || undefined}
          onClose={() => {
            setShowDiagnostic(false);
            if (scoreResult) setShowResult(true);
          }}
        />
      )}

      {/* Formation Radar Modal */}
      {showRadar && (
        <FormationRadarModal
          scoreResult={scoreResult || undefined}
          onClose={() => {
            setShowRadar(false);
            if (scoreResult) setShowResult(true);
          }}
        />
      )}

      {/* Review Explanation Modal */}
      {showReview && (
        <ReviewExplanationModal
          questions={questions}
          answers={answers}
          onClose={() => {
            setShowReview(false);
            if (scoreResult) setShowResult(true);
          }}
        />
      )}
    </div>
  );
}
