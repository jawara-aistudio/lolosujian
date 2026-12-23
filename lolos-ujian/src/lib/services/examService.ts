import { createClient } from '@/lib/supabase/client';
import { Question } from '@/types/exam';
import { getFullExamQuestions } from '@/data/mockExam';
import tryoutPrediksiA from '@/data/tryout-prediksi-a.json';
import tryoutPrediksiB from '@/data/tryout-prediksi-b.json';
import tryoutKedinasanVip from '@/data/tryout-kedinasan-vip.json';
import { CPNS_EXAM_PACKAGES, CPNS_MATERIALS, CpnsExamPackage, CpnsMaterialTopic } from '@/data/cpnsData';

const supabase = createClient();

/**
 * Mengambil daftar paket ujian (dengan fallback ke data lokal jika offline)
 */
export async function getExamPackages(moduleId: string = 'cpns'): Promise<CpnsExamPackage[]> {
  try {
    const { data, error } = await supabase
      .from('exam_packages')
      .select('*')
      .eq('module_id', moduleId)
      .eq('is_published', true);

    if (error || !data || data.length === 0) {
      return CPNS_EXAM_PACKAGES;
    }

    return data.map((pkg) => ({
      id: pkg.id,
      title: pkg.title,
      subtitle: pkg.subtitle || '',
      totalQuestions: pkg.total_questions,
      durationMinutes: pkg.duration_minutes,
      difficulty: pkg.difficulty as any,
      requiredTier: pkg.required_tier,
      totalParticipants: pkg.total_participants || 0,
      passingRate: pkg.passing_rate || '25%',
      badge: pkg.required_tier === 'free' ? 'GRATIS / FREE' : pkg.required_tier === 'pro' ? 'PAKET PRO' : 'VIP ALL-ACCESS',
    }));
  } catch {
    return CPNS_EXAM_PACKAGES;
  }
}

/**
 * Mengambil 110 butir soal untuk simulasi ujian
 */
export async function getExamQuestions(packageId: string = 'tryout-akbar-01'): Promise<Question[]> {
  try {
    const { data, error } = await supabase
      .from('questions')
      .select('*')
      .eq('package_id', packageId)
      .order('question_number', { ascending: true });

    if (error || !data || data.length === 0) {
      if (packageId === 'tryout-prediksi-a') return tryoutPrediksiA as Question[];
      if (packageId === 'tryout-prediksi-b') return tryoutPrediksiB as Question[];
      if (packageId === 'tryout-kedinasan-vip') return tryoutKedinasanVip as Question[];
      return getFullExamQuestions();
    }

    return data.map((q) => {
      let tiered = undefined;
      try {
        const parsed = JSON.parse(q.explanation);
        if (parsed.basic || parsed.medium || parsed.advanced) tiered = parsed;
      } catch {}

      return {
        id: Number(q.id) || q.question_number,
        number: q.question_number,
        category: q.subtest as 'TWK' | 'TIU' | 'TKP',
        subCategory: q.topic,
        questionText: q.question_text,
        imageUrl: q.image_url,
        options: q.options,
        generalExplanation: q.explanation,
        tieredExplanation: tiered,
      };
    });
  } catch {
    if (packageId === 'tryout-prediksi-a') return tryoutPrediksiA as Question[];
    if (packageId === 'tryout-prediksi-b') return tryoutPrediksiB as Question[];
    if (packageId === 'tryout-kedinasan-vip') return tryoutKedinasanVip as Question[];
    return getFullExamQuestions();
  }
}

/**
 * Mengambil materi pembelajaran
 */
export async function getMaterials(moduleId: string = 'cpns'): Promise<CpnsMaterialTopic[]> {
  try {
    const { data, error } = await supabase
      .from('materials')
      .select('*')
      .eq('module_id', moduleId);

    if (error || !data || data.length === 0) {
      return CPNS_MATERIALS;
    }

    return data.map((m) => ({
      id: m.id,
      title: m.title,
      category: m.category as 'TWK' | 'TIU' | 'TKP',
      summary: m.summary || '',
      requiredTier: m.required_tier,
      readTimeMinutes: m.read_time_minutes || 5,
      contentMarkdown: m.content_markdown,
      tags: m.tags || [],
    }));
  } catch {
    return CPNS_MATERIALS;
  }
}

export interface SaveAttemptPayload {
  packageId: string;
  twkScore: number;
  tiuScore: number;
  tkpScore: number;
  totalScore: number;
  isPassedTwk: boolean;
  isPassedTiu: boolean;
  isPassedTkp: boolean;
  isPassedAll: boolean;
  answers: Record<number, any>;
  timeSpentPerQuestion: Record<number, number>;
  remainingSeconds: number;
}

/**
 * Menyimpan riwayat pengerjaan ujian ke Supabase
 */
export async function saveExamAttempt(payload: SaveAttemptPayload) {
  try {
    const { data: { user } } = await supabase.auth.getUser();

    // Jika pengguna login, simpan ke Supabase
    if (user) {
      const { data, error } = await supabase.from('exam_attempts').insert({
        user_id: user.id,
        package_id: payload.packageId,
        twk_score: payload.twkScore,
        tiu_score: payload.tiuScore,
        tkp_score: payload.tkpScore,
        total_score: payload.totalScore,
        is_passed_twk: payload.isPassedTwk,
        is_passed_tiu: payload.isPassedTiu,
        is_passed_tkp: payload.isPassedTkp,
        is_passed_all: payload.isPassedAll,
        answers: payload.answers,
        time_spent_per_question: payload.timeSpentPerQuestion,
        remaining_seconds: payload.remainingSeconds,
      });

      if (error) console.error('Error saving attempt to cloud:', error);
      return data;
    }
  } catch (err) {
    console.warn('Attempt saved locally (user not authenticated to cloud):', err);
  }
}
