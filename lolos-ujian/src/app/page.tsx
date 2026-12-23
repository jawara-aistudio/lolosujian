'use client';

import React, { useState } from 'react';
import { Question, UserAnswer, ExamScoreResult } from '@/types/exam';
import { getFullExamQuestions } from '@/data/mockExam';
import { AuthProvider } from '@/context/AuthContext';
import { SubscriptionProvider } from '@/context/SubscriptionContext';
import { LandingPage } from '@/components/landing/LandingPage';
import { CpnsDashboard } from '@/components/cpns/CpnsDashboard';
import { CatBknScreen } from '@/components/cat-bkn/CatBknScreen';
import { MicroLearningScreen } from '@/components/micro-learning/MicroLearningScreen';
import { FlashcardDeck } from '@/components/flashcards/FlashcardDeck';
import { TimeDiagnosticModal } from '@/components/analytics/TimeDiagnosticModal';
import { FormationRadarModal } from '@/components/analytics/FormationRadarModal';
import { ExamResultModal } from '@/components/cat-bkn/ExamResultModal';
import { ReviewExplanationModal } from '@/components/cat-bkn/ReviewExplanationModal';
import { NationalLeaderboardModal } from '@/components/analytics/NationalLeaderboardModal';
import { AuthModal } from '@/components/auth/AuthModal';
import { UpgradeModal } from '@/components/subscription/UpgradeModal';
import { clearActiveSession } from '@/lib/storage';
import { saveExamAttempt, getExamQuestions } from '@/lib/services/examService';

export default function Home() {
  const [mode, setMode] = useState<'landing' | 'dashboard' | 'cat-bkn' | 'micro-learning' | 'flashcards'>('landing');
  const [activePackageId, setActivePackageId] = useState<string>('tryout-akbar-01');
  const [questions, setQuestions] = useState<Question[]>(() => getFullExamQuestions());
  const [answers, setAnswers] = useState<Record<number, UserAnswer>>({});
  const [scoreResult, setScoreResult] = useState<ExamScoreResult | null>(null);

  // Modals state
  const [showDiagnostic, setShowDiagnostic] = useState<boolean>(false);
  const [showRadar, setShowRadar] = useState<boolean>(false);
  const [showResult, setShowResult] = useState<boolean>(false);
  const [showReview, setShowReview] = useState<boolean>(false);
  const [showLeaderboard, setShowLeaderboard] = useState<boolean>(false);

  const handleStartExam = async (packageId: string = 'tryout-akbar-01') => {
    setActivePackageId(packageId);
    try {
      const q = await getExamQuestions(packageId);
      if (q && q.length > 0) {
        setQuestions(q);
      }
    } catch (e) {
      console.warn('Error loading exam questions:', e);
    }
    setMode('cat-bkn');
  };

  const handleFinishExam = (result: ExamScoreResult, userAns: Record<number, UserAnswer>) => {
    setScoreResult(result);
    setAnswers(userAns);
    setShowResult(true);

    // Kirim riwayat ujian ke cloud Supabase secara otomatis
    saveExamAttempt({
      packageId: activePackageId,
      twkScore: result.scoreTWK,
      tiuScore: result.scoreTIU,
      tkpScore: result.scoreTKP,
      totalScore: result.totalScore,
      isPassedTwk: result.passedTWK,
      isPassedTiu: result.passedTIU,
      isPassedTkp: result.passedTKP,
      isPassedAll: result.isPassedAll,
      answers: userAns,
      timeSpentPerQuestion: {},
      remainingSeconds: 0,
    }).catch((err) => console.warn('Supabase attempt save:', err));
  };

  const handleResetExam = () => {
    clearActiveSession();
    setAnswers({});
    setScoreResult(null);
    setShowResult(false);
    setShowReview(false);
    setShowDiagnostic(false);
    setShowRadar(false);
    setShowLeaderboard(false);
    setMode('dashboard');
  };

  return (
    <AuthProvider>
      <SubscriptionProvider>
        <div className="min-h-screen bg-slate-100 flex flex-col font-sans">
          {/* 0. Landing Page (Official High-Converting Marketing Front) */}
          {mode === 'landing' && (
            <LandingPage
              onEnterApp={() => setMode('dashboard')}
              onStartExamDirect={() => handleStartExam('tryout-akbar-01')}
            />
          )}

          {/* 1. Main Dashboard (Kisi-kisi, Materi, Latihan, Simulasi & Freemium) */}
          {mode === 'dashboard' && (
            <CpnsDashboard
              onStartExam={(pkgId) => handleStartExam(pkgId)}
              onOpenFlashcards={() => setMode('flashcards')}
              onOpenMicroLearning={() => setMode('micro-learning')}
              onBackToLanding={() => setMode('landing')}
            />
          )}

          {/* 2. Flashcard Mode */}
          {mode === 'flashcards' && (
            <div className="flex-1 p-4 md:p-8 flex items-center justify-center">
              <FlashcardDeck onClose={() => setMode('dashboard')} />
            </div>
          )}

          {/* 3. Micro-Learning Mode */}
          {mode === 'micro-learning' && (
            <MicroLearningScreen
              questions={questions}
              onBackToMain={() => setMode('dashboard')}
            />
          )}

          {/* 4. Main CAT BKN Simulation Engine (Mode Tempur) */}
          {mode === 'cat-bkn' && (
            <CatBknScreen
              questions={questions}
              onFinishExam={handleFinishExam}
              onOpenDiagnostic={() => setShowDiagnostic(true)}
              onOpenRadar={() => setShowRadar(true)}
              onSwitchMode={() => setMode('micro-learning')}
              onBackToDashboard={() => setMode('dashboard')}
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
              onOpenLeaderboard={() => {
                setShowResult(false);
                setShowLeaderboard(true);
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
              userScore={scoreResult?.totalScore}
              onClose={() => {
                setShowReview(false);
                if (scoreResult) setShowResult(true);
              }}
            />
          )}

          {/* National Leaderboard Modal */}
          <NationalLeaderboardModal
            isOpen={showLeaderboard}
            onClose={() => {
              setShowLeaderboard(false);
              if (scoreResult) setShowResult(true);
            }}
          />

          {/* Auth Modal — login/register */}
          <AuthModal />

          {/* Upgrade Modal — subscription */}
          <UpgradeModal />
        </div>
      </SubscriptionProvider>
    </AuthProvider>
  );
}
