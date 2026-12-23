import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { getPackageAQuestions } from './packages/create-package-a.mjs';
import { getPackageBQuestions } from './packages/create-package-b.mjs';
import { supabase } from './helpers/builder.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function main() {
  console.log('🚀 Memulai proses integrasi 2 Paket SKD CPNS Baru ke File Lokal & Supabase Cloud...');

  // 1. Generate Packages
  const pkgA = getPackageAQuestions();
  const pkgB = getPackageBQuestions();

  console.log(`✅ Berhasil menghasilkan Paket A: ${pkgA.length} butir`);
  console.log(`✅ Berhasil menghasilkan Paket B: ${pkgB.length} butir`);

  // 2. Simpan JSON ke src/data/
  const dataDir = path.resolve(__dirname, '../src/data');
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
  }

  const pathA = path.join(dataDir, 'tryout-prediksi-a.json');
  const pathB = path.join(dataDir, 'tryout-prediksi-b.json');

  fs.writeFileSync(pathA, JSON.stringify(pkgA, null, 2), 'utf-8');
  console.log(`💾 File JSON Paket A tersimpan di: ${pathA}`);

  fs.writeFileSync(pathB, JSON.stringify(pkgB, null, 2), 'utf-8');
  console.log(`💾 File JSON Paket B tersimpan di: ${pathB}`);

  // 3. Mapping fungsi konversi ke baris tabel public.questions Supabase
  function mapToDbRow(q, packageId) {
    const bestOpt = q.options.find(o => o.score === 5) || q.options[0];
    const tipsText = q.category === 'TKP'
      ? 'Fokus pada Core Values BerAKHLAK: Inisiatif solutif prima, patuh SOP kedinasan, dan kepentingan publik.'
      : (q.category === 'TIU' ? 'Gunakan eliminasi opsi ekstrem dan sifat aljabar/logika formal untuk menghemat waktu.' : 'Pahami kata kunci kewenangan hukum, pasal UUD 1945, dan nilai luhur Pancasila.');

    return {
      package_id: packageId,
      question_number: q.number,
      subtest: q.category,
      topic: q.subCategory,
      question_text: q.questionText,
      options: q.options,
      correct_answer: bestOpt.key,
      explanation: JSON.stringify(q.tieredExplanation),
      tips: tipsText
    };
  }

  const dbRowsA = pkgA.map(q => mapToDbRow(q, 'tryout-prediksi-a'));
  const dbRowsB = pkgB.map(q => mapToDbRow(q, 'tryout-prediksi-b'));

  // 4. Pastikan exam_packages terupdate total_questions: 110
  for (const pkgId of ['tryout-prediksi-a', 'tryout-prediksi-b']) {
    const { error: updErr } = await supabase
      .from('exam_packages')
      .update({ total_questions: 110, is_active: true })
      .eq('id', pkgId);
    if (updErr) {
      console.warn(`Peringatan update paket ${pkgId}:`, updErr.message);
    }
  }

  // 5. Ingest Paket A ke Supabase
  console.log('\n📤 Menghapus & mengunggah butir soal Paket A (tryout-prediksi-a) ke Supabase...');
  await supabase.from('questions').delete().eq('package_id', 'tryout-prediksi-a');

  // Insert dalam batch ukuran 50
  for (let i = 0; i < dbRowsA.length; i += 50) {
    const chunk = dbRowsA.slice(i, i + 50);
    const { error: insErr } = await supabase.from('questions').insert(chunk);
    if (insErr) {
      console.error(`❌ Gagal insert chunk Paket A [${i}..${i + chunk.length}]:`, insErr);
      process.exit(1);
    }
    console.log(`   ➜ Terunggah butir ${i + 1} s.d. ${i + chunk.length}`);
  }

  // 6. Ingest Paket B ke Supabase
  console.log('\n📤 Menghapus & mengunggah butir soal Paket B (tryout-prediksi-b) ke Supabase...');
  await supabase.from('questions').delete().eq('package_id', 'tryout-prediksi-b');

  for (let i = 0; i < dbRowsB.length; i += 50) {
    const chunk = dbRowsB.slice(i, i + 50);
    const { error: insErr } = await supabase.from('questions').insert(chunk);
    if (insErr) {
      console.error(`❌ Gagal insert chunk Paket B [${i}..${i + chunk.length}]:`, insErr);
      process.exit(1);
    }
    console.log(`   ➜ Terunggah butir ${i + 1} s.d. ${i + chunk.length}`);
  }

  // 7. Verifikasi Akhir di Supabase Cloud
  console.log('\n🔍 Memverifikasi data langsung dari Supabase Cloud...');
  for (const pkgId of ['tryout-akbar-01', 'tryout-prediksi-a', 'tryout-prediksi-b']) {
    const { count, error } = await supabase
      .from('questions')
      .select('*', { count: 'exact', head: true })
      .eq('package_id', pkgId);

    if (error) {
      console.error(`❌ Error count ${pkgId}:`, error);
    } else {
      console.log(`✨ Status ${pkgId}: ${count} Butir Soal Terdaftar di Database!`);
    }
  }

  // Periksa sampel pembacaan tieredExplanation dari database
  const { data: sampleQ } = await supabase
    .from('questions')
    .select('question_number, subtest, topic, explanation')
    .eq('package_id', 'tryout-prediksi-a')
    .eq('question_number', 1)
    .single();

  if (sampleQ) {
    const parsed = JSON.parse(sampleQ.explanation);
    console.log('\n🔎 Uji Parsing JSON 3-Tier Pembahasan Paket A Soal No. 1:');
    console.log('• Basic:', parsed.basic ? 'Tersedia ✅' : 'Tidak Ada ❌');
    console.log('• Medium:', parsed.medium ? 'Tersedia ✅' : 'Tidak Ada ❌');
    console.log('• Advanced:', parsed.advanced ? 'Tersedia ✅' : 'Tidak Ada ❌');
  }

  console.log('\n🎉 SEMUA PROSES SELESAI DENGAN SUKSES!');
}

main().catch(err => {
  console.error('Fatal error:', err);
  process.exit(1);
});
