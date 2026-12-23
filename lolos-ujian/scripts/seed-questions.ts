import { createClient } from '@supabase/supabase-js';
import { getFullExamQuestions } from '../src/data/mockExam';
import { resolve, dirname } from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Load .env.local
const envLocalPath = resolve(__dirname, '../.env.local');
if (fs.existsSync(envLocalPath)) {
  if (typeof process.loadEnvFile === 'function') {
    process.loadEnvFile(envLocalPath);
  }
}

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !serviceRoleKey) {
  console.error('❌ Missing Supabase credentials in .env.local');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, serviceRoleKey, {
  auth: { autoRefreshToken: false, persistSession: false },
});

async function seedQuestions() {
  console.log('🚀 Mengambil 110 butir soal SKD CAT BKN...');
  const questions = getFullExamQuestions();
  console.log(`📋 Total butir soal siap dimasukkan: ${questions.length}`);

  const packageId = 'tryout-akbar-01';

  // Hapus soal lama paket ini terlebih dahulu jika ada
  await supabase.from('questions').delete().eq('package_id', packageId);

  // Format data sesuai tabel public.questions
  const rows = questions.map((q) => {
    // Cari opsi dengan skor tertinggi (untuk TWK/TIU nilai 5, untuk TKP nilai 5)
    let bestOption = q.options.reduce((prev, curr) => (curr.score > prev.score ? curr : prev), q.options[0]);

    // Simpan 3 versi pembahasan dalam format terstruktur JSON
    const explanationPayload = q.tieredExplanation
      ? JSON.stringify(q.tieredExplanation)
      : q.generalExplanation || '';

    return {
      package_id: packageId,
      question_number: q.number,
      subtest: q.category,
      topic: q.subCategory || 'Umum',
      question_text: q.questionText,
      options: q.options,
      correct_answer: bestOption.key,
      explanation: explanationPayload,
      tips: q.category === 'TKP'
        ? 'Prinsip BerAKHLAK: Cari tindakan yang proaktif, solutif, dan berintegritas tinggi.'
        : 'Trik Cepat: Eliminasi 2 pilihan yang paling mustahil terlebih dahulu.',
    };
  });

  // Batch insert per 50 baris
  const batchSize = 50;
  for (let i = 0; i < rows.length; i += batchSize) {
    const batch = rows.slice(i, i + batchSize);
    const { error } = await supabase.from('questions').insert(batch);
    if (error) {
      console.error(`❌ Error inserting batch ${i + 1} - ${i + batch.length}:`, error);
    } else {
      console.log(`✅ Berhasil memasukkan soal #${i + 1} s/d #${i + batch.length}`);
    }
  }

  console.log('🎉 110 Butir Soal CAT BKN Berhasil Di-Seed ke Supabase Cloud!');
}

seedQuestions().catch(console.error);
