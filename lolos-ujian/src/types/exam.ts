export type CategoryType = 'TWK' | 'TIU' | 'TKP';

export type OptionKey = 'A' | 'B' | 'C' | 'D' | 'E';

export interface QuestionOption {
  key: OptionKey;
  text: string;
  score: number; // TWK/TIU: 0 or 5. TKP: 1, 2, 3, 4, 5.
  explanationPolaPikir?: string; // USP: Rationale per opsi dari sudut pandang ASN
  imageUrl?: string;
}

export interface TieredExplanation {
  basic: string;    // Level Pemula (Nilai Rendah / Fondasi dari Nol)
  medium: string;   // Level Menengah (Nilai Sedang / Konsep & Eliminasi)
  advanced: string; // Level Mahir (Nilai Tinggi / Trik Kilat & Heuristik)
}

export interface Question {
  id: number;
  number: number;
  category: CategoryType;
  subCategory: string;
  questionText: string;
  imageUrl?: string;
  options: QuestionOption[];
  generalExplanation: string;
  tieredExplanation?: TieredExplanation;
}

export interface UserAnswer {
  selectedOption: OptionKey | null;
  isDoubtful: boolean;
  timeSpentMs: number; // Durasi waktu yang dihabiskan untuk soal ini
}

export interface ExamSessionState {
  examId: string;
  examTitle: string;
  totalQuestions: number;
  durationSeconds: number;
  remainingSeconds: number;
  startedAt: number;
  isCompleted: boolean;
  answers: Record<number, UserAnswer>;
}

export interface ExamScoreResult {
  scoreTWK: number;
  scoreTIU: number;
  scoreTKP: number;
  totalScore: number;
  passedTWK: boolean;
  passedTIU: boolean;
  passedTKP: boolean;
  isPassedAll: boolean;
  totalAnswered: number;
  totalDoubtful: number;
  totalUnanswered: number;
  timeSpentTotalSeconds: number;
}

export interface FormationCandidate {
  rank: number;
  name: string;
  scoreTWK: number;
  scoreTIU: number;
  scoreTKP: number;
  totalScore: number;
  isPassed: boolean;
  isCurrentUser?: boolean;
}

export interface TargetFormation {
  id: string;
  instansi: string;
  jabatan: string;
  kuota: number;
  kuota3x: number;
  lokasi: string;
}

export interface FlashcardItem {
  id: string;
  category: 'TWK' | 'TIU';
  title: string;
  question: string;
  answer: string;
  mnemonicTips?: string;
  leitnerBox: number; // 1, 2, 3
  lastReviewed?: number;
}
