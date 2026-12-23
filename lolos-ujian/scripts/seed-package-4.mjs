import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { getPackage4Questions } from './packages/create-package-4.mjs';
import { validateQuestionBatch } from './validate-questions.mjs';
import { supabase } from './helpers/builder.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PACKAGE_ID = 'tryout-kedinasan-vip';

async function main() {
  console.log('🚀 Memulai pembuatan & validasi Tryout 4 (tryout-kedinasan-vip)...');

  // 1. Generate 110 butir soal Tryout 4
  const questions = getPackage4Questions();
  console.log(`✅ Berhasil menyusun Tryout 4: ${questions.length} butir soal.`);

  const twkCount = questions.filter(q => q.category === 'TWK').length;
  const tiuCount = questions.filter(q => q.category === 'TIU').length;
  const tkpCount = questions.filter(q => q.category === 'TKP').length;
  console.log(`📊 Komposisi Subtes -> TWK: ${twkCount}, TIU: ${tiuCount}, TKP: ${tkpCount}`);

  // 2. Jalankan audit validasi otomatis
  const audit = validateQuestionBatch(questions);
  console.log(`🔍 Audit Validasi -> Lolos: ${audit.validCount}/${audit.total}, Masalah: ${audit.invalidCount}, Peringatan: ${audit.totalWarnings}`);

  if (audit.invalidCount > 0) {
    console.error('❌ Ditemukan soal tidak valid! Membatalkan proses simpan:');
    audit.results.filter(r => !r.isValid).forEach(r => {
      console.error(`  [Soal #${r.number}]`, r.issues);
    });
    process.exit(1);
  }

  // 3. Simpan JSON lokal ke src/data/tryout-kedinasan-vip.json
  const dataDir = path.resolve(__dirname, '../src/data');
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
  }

  const outPath = path.join(dataDir, 'tryout-kedinasan-vip.json');
  fs.writeFileSync(outPath, JSON.stringify(questions, null, 2), 'utf-8');
  console.log(`💾 File JSON Tryout 4 tersimpan di: ${outPath}`);

  // 4. Konversi ke format baris tabel public.questions Supabase
  const dbRows = questions.map(q => {
    const bestOpt = q.options.find(o => o.score === 5) || q.options[0];
    const tipsText = q.category === 'TKP'
      ? 'Fokus pada Core Values BerAKHLAK: Inisiatif solutif prima, patuh SOP kedinasan, dan kepentingan publik.'
      : (q.category === 'TIU'
        ? 'Gunakan eliminasi opsi ekstrem, pecahan istimewa, dan hukum logika formal untuk menghemat waktu.'
        : 'Pahami kata kunci kewenangan konstitusional, pasal UUD 1945, integritas ASN, dan nilai luhur Pancasila.');

    return {
      package_id: PACKAGE_ID,
      question_number: q.number,
      subtest: q.category,
      topic: q.subCategory,
      question_text: q.questionText,
      options: q.options,
      correct_answer: bestOpt.key,
      explanation: JSON.stringify(q.tieredExplanation),
      tips: tipsText,
    };
  });

  // 5. Coba unggah ke Supabase Cloud
  console.log(`\n📤 Mengunggah 110 butir soal Tryout 4 (${PACKAGE_ID}) ke Supabase Cloud...`);
  try {
    const { error: delErr } = await supabase.from('questions').delete().eq('package_id', PACKAGE_ID);
    if (delErr) {
      throw delErr;
    }

    for (let i = 0; i < dbRows.length; i += 50) {
      const chunk = dbRows.slice(i, i + 50);
      const { error: insErr } = await supabase.from('questions').insert(chunk);
      if (insErr) {
        throw insErr;
      }
      console.log(`   ➜ Terunggah butir ${i + 1} s.d. ${i + chunk.length}`);
    }

    const { count, error: cntErr } = await supabase
      .from('questions')
      .select('*', { count: 'exact', head: true })
      .eq('package_id', PACKAGE_ID);

    if (cntErr) throw cntErr;
    console.log(`\n✨ Verifikasi Supabase Cloud -> ${PACKAGE_ID}: ${count} Butir Soal Terdaftar!`);
  } catch (err) {
    console.warn('\n⚠️  Gagal terhubung ke Supabase Cloud (kemungkinan jaringan/DNS sedang offline):');
    console.warn('   Detail:', err?.message || err);
    console.warn('   File JSON lokal sudah tersimpan penuh & siap disinkronkan ulang ke Supabase dengan menjalankan:');
    console.warn('   node lolos-ujian/scripts/seed-package-4.mjs');
  }
}

main().catch(err => {
  console.error('Fatal error:', err);
  process.exit(1);
});
