import { Question, UserAnswer, ExamScoreResult } from '@/types/exam';

export const PASSING_GRADE = {
  TWK: 65,
  TIU: 80,
  TKP: 166,
  MAX_SCORE: 550,
  TOTAL_QUESTIONS: 110,
  TOTAL_DURATION_SECONDS: 100 * 60, // 100 menit = 6.000 detik
};

export function calculateExamScore(
  questions: Question[],
  answers: Record<number, UserAnswer>,
  remainingSeconds: number,
  totalDurationSeconds: number = PASSING_GRADE.TOTAL_DURATION_SECONDS
): ExamScoreResult {
  let scoreTWK = 0;
  let scoreTIU = 0;
  let scoreTKP = 0;
  let totalAnswered = 0;
  let totalDoubtful = 0;
  let totalUnanswered = 0;

  for (const q of questions) {
    const userAns = answers[q.number];
    if (!userAns || !userAns.selectedOption) {
      totalUnanswered++;
      continue;
    }

    totalAnswered++;
    if (userAns.isDoubtful) {
      totalDoubtful++;
    }

    const matchedOption = q.options.find(opt => opt.key === userAns.selectedOption);
    const score = matchedOption ? matchedOption.score : 0;

    if (q.category === 'TWK') {
      scoreTWK += score;
    } else if (q.category === 'TIU') {
      scoreTIU += score;
    } else if (q.category === 'TKP') {
      scoreTKP += score;
    }
  }

  const passedTWK = scoreTWK >= PASSING_GRADE.TWK;
  const passedTIU = scoreTIU >= PASSING_GRADE.TIU;
  const passedTKP = scoreTKP >= PASSING_GRADE.TKP;
  const isPassedAll = passedTWK && passedTIU && passedTKP;
  const totalScore = scoreTWK + scoreTIU + scoreTKP;
  const timeSpentTotalSeconds = Math.max(0, totalDurationSeconds - remainingSeconds);

  return {
    scoreTWK,
    scoreTIU,
    scoreTKP,
    totalScore,
    passedTWK,
    passedTIU,
    passedTKP,
    isPassedAll,
    totalAnswered,
    totalDoubtful,
    totalUnanswered,
    timeSpentTotalSeconds,
  };
}

export interface QuestionTimeAnalysis {
  questionNumber: number;
  category: 'TWK' | 'TIU' | 'TKP';
  subCategory: string;
  timeSpentSeconds: number;
  isCorrectOrHighTKP: boolean;
  isTimeTrap: boolean; // Menghabiskan > 90 detik
}

export interface AiDiagnosticReport {
  overallRecommendation: string;
  timeTrapQuestions: QuestionTimeAnalysis[];
  averageTimePerCategory: {
    TWK: number;
    TIU: number;
    TKP: number;
  };
  polaPikirInsights: string[];
}

export function generateAiDiagnostic(
  questions: Question[],
  answers: Record<number, UserAnswer>,
  scoreResult: ExamScoreResult
): AiDiagnosticReport {
  const timeAnalysisList: QuestionTimeAnalysis[] = [];
  const categoryTimes = { TWK: 0, TIU: 0, TKP: 0 };
  const categoryCounts = { TWK: 0, TIU: 0, TKP: 0 };

  for (const q of questions) {
    const ans = answers[q.number];
    const timeSpentSeconds = ans ? Math.round(ans.timeSpentMs / 1000) : 0;
    
    categoryTimes[q.category] += timeSpentSeconds;
    categoryCounts[q.category]++;

    let isSuccess = false;
    if (ans && ans.selectedOption) {
      const opt = q.options.find(o => o.key === ans.selectedOption);
      if (opt) {
        if (q.category === 'TKP') {
          isSuccess = opt.score >= 4;
        } else {
          isSuccess = opt.score === 5;
        }
      }
    }

    const isTimeTrap = timeSpentSeconds > 90;

    timeAnalysisList.push({
      questionNumber: q.number,
      category: q.category,
      subCategory: q.subCategory,
      timeSpentSeconds,
      isCorrectOrHighTKP: isSuccess,
      isTimeTrap,
    });
  }

  const avgTWK = categoryCounts.TWK ? Math.round(categoryTimes.TWK / categoryCounts.TWK) : 0;
  const avgTIU = categoryCounts.TIU ? Math.round(categoryTimes.TIU / categoryCounts.TIU) : 0;
  const avgTKP = categoryCounts.TKP ? Math.round(categoryTimes.TKP / categoryCounts.TKP) : 0;

  const timeTraps = timeAnalysisList.filter(item => item.isTimeTrap);

  let overallRec = '';
  if (!scoreResult.passedTKP) {
    overallRec = `⚠️ Waspada Manajemen TKP! Anda belum melampaui passing grade TKP (Skor: ${scoreResult.scoreTKP}/166). Banyak waktu Anda tersedot di soal perhitungan TIU. Ingat, setiap nomor TKP memiliki poin bernilai 1-5 tanpa nilai minus!`;
  } else if (!scoreResult.passedTIU) {
    overallRec = `⚠️ Kuatkan Fondasi TIU! Skor TIU Anda (${scoreResult.scoreTIU}/80) belum lolos passing grade. Terdeteksi ada ${timeTraps.filter(t => t.category === 'TIU').length} soal TIU yang menyita waktu >90 detik namun jawabannya keliru. Terapkan strategi 'skip to fight later'.`;
  } else if (!scoreResult.passedTWK) {
    overallRec = `⚠️ Perkuat Hafalan TWK! Skor TWK Anda (${scoreResult.scoreTWK}/65) sedikit di bawah passing grade. Gunakan mode Flashcard Spaced Repetition untuk pilar negara dan pasal UUD 1945.`;
  } else {
    overallRec = `🎉 LUAR BIASA! Anda LOLOS seluruh ambang batas SKD BKN dengan total skor ${scoreResult.totalScore}/550! Manajemen waktu Anda sangat seimbang (rata-rata ${Math.round(scoreResult.timeSpentTotalSeconds / Math.max(1, scoreResult.totalAnswered))} detik per butir).`;
  }

  const insights: string[] = [
    `Rata-rata kecepatan Anda: TWK ${avgTWK}s/soal, TIU ${avgTIU}s/soal, TKP ${avgTKP}s/soal. (Standar ideal: TWK <45s, TIU <70s, TKP <50s).`,
    timeTraps.length > 0 
      ? `Terdeteksi ${timeTraps.length} butir 'Jebakan Waktu' (>90 detik). Tinggalkan nomor tersebut lebih awal jika belum menemukan pola rumus dalam 45 detik pertama.`
      : `Bagus! Tidak ada soal yang menjadi jebakan waktu (>90 detik).`,
    `Pada kategori TKP, pastikan selalu memilih opsi yang mencerminkan ASN BerAKHLAK (Berorientasi Pelayanan, Akuntabel, Kompeten, Harmonis, Loyal, Adaptif, Kolaboratif) untuk mengamankan poin 5.`,
  ];

  return {
    overallRecommendation: overallRec,
    timeTrapQuestions: timeTraps,
    averageTimePerCategory: {
      TWK: avgTWK,
      TIU: avgTIU,
      TKP: avgTKP,
    },
    polaPikirInsights: insights,
  };
}
