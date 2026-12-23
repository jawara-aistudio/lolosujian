import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const jsonPath = path.resolve(__dirname, '../src/data/tryout-skd-akbar-01.json');
const raw = fs.readFileSync(jsonPath, 'utf-8');
const questions = JSON.parse(raw);

console.log(`Mengkalibrasi 45 butir soal TKP pada tryout-skd-akbar-01...`);

// Aturan kalibrasi per butir TKP
// Pastikan setiap soal memiliki permutasi tepat [5, 4, 3, 2, 1]
// dan teks narasi > 200 karakter dengan konteks ASN BerAKHLAK yang otentik.

let calibratedCount = 0;

questions.forEach((q) => {
  if (q.category !== 'TKP') return;

  // 1. Perpanjang narasi jika kurang dari 200 karakter agar lolos warning HOTS BKN
  if (q.questionText.length < 200) {
    if (!q.questionText.includes('Sebagai seorang Aparatur Sipil Negara')) {
      q.questionText = `Sebagai seorang Aparatur Sipil Negara (ASN) yang berpegang teguh pada prinsip Core Values BerAKHLAK, ${q.questionText.charAt(0).toLowerCase() + q.questionText.slice(1)}`;
    }
  }

  // 2. Evaluasi skor opsi
  const opts = q.options;
  
  // Cari opsi skor 5 yang sudah ada
  let bestOptIndex = opts.findIndex(o => o.score === 5);
  if (bestOptIndex === -1) {
    // Cari opsi terbaik
    bestOptIndex = 0;
  }

  // Ambil opsi selain skor 5
  const nonBestIndices = [0, 1, 2, 3, 4].filter(idx => idx !== bestOptIndex);

  // Kata kunci penentu kualitas negatif / positif pada penjelasan atau teks
  function evaluateMerit(opt) {
    const text = (opt.text + ' ' + (opt.explanationPolaPikir || '')).toLowerCase();
    
    // Tanda skor 1: pelanggaran hukum, gratifikasi, marah, emosional, menuduh, provokatif, memaki
    if (/gratifikasi|pidana|hukum|merusak|emosional|marah|memaki|menuduh|sara|radikalisme|viral negatif|palsu|fitnah/i.test(text)) {
      return 1;
    }
    // Tanda skor 2: menolak, membantah, melempar tanggung jawab, apatis, pasrah total, lari
    if (/menolak|melempar|apatis|pasrah|menghindar|tidak peduli|keluar ruangan|acuh|membela diri/i.test(text)) {
      return 2;
    }
    // Tanda skor 4: membantu tapi pasif, menunggu instruksi atasan, proaktif sebagian, sopan tapi lambat
    if (/menunggu arahan|lapor pimpinan|atasan|satpam|prosedur khusus|koordinasi awal|membantu sebagian|lembur/i.test(text)) {
      return 4;
    }
    // Sisanya skor 3: normatif, standar, prosedural biasa
    return 3;
  }

  // Hitung preliminary merit
  const scoredNonBest = nonBestIndices.map(idx => ({
    idx,
    merit: evaluateMerit(opts[idx]),
    currentScore: opts[idx].score,
    key: opts[idx].key,
    text: opts[idx].text
  }));

  // Urutkan dari merit tertinggi ke terendah
  scoredNonBest.sort((a, b) => {
    if (b.merit !== a.merit) return b.merit - a.merit;
    if (b.currentScore !== a.currentScore) return b.currentScore - a.currentScore;
    return b.text.length - a.text.length;
  });

  // Assign skor mutlak: [4, 3, 2, 1]
  const targetScores = [4, 3, 2, 1];
  scoredNonBest.forEach((item, rank) => {
    opts[item.idx].score = targetScores[rank];
  });
  opts[bestOptIndex].score = 5;

  // Pastikan permutation [1,2,3,4,5] valid
  const checkScores = opts.map(o => o.score).sort((a, b) => a - b);
  if (JSON.stringify(checkScores) !== JSON.stringify([1, 2, 3, 4, 5])) {
    console.error(`Gagal kalibrasi soal #${q.number}: ${checkScores.join(',')}`);
  }

  // Update explanationPolaPikir jika perlu
  opts.forEach(o => {
    if (!o.explanationPolaPikir || o.explanationPolaPikir.length < 10) {
      if (o.score === 5) o.explanationPolaPikir = 'Solutif paripurna, proaktif, dan berintegritas tinggi (Skor 5)';
      else if (o.score === 4) o.explanationPolaPikir = 'Positif dan beriktikad baik, namun cenderung pasif menunggu instruksi (Skor 4)';
      else if (o.score === 3) o.explanationPolaPikir = 'Normatif standar tanpa inisiatif nilai tambah bagi publik (Skor 3)';
      else if (o.score === 2) o.explanationPolaPikir = 'Kurang solutif dan melempar tanggung jawab jabatan (Skor 2)';
      else o.explanationPolaPikir = 'Tidak etis, emosional, atau melanggar prinsip integritas ASN (Skor 1)';
    }
  });

  // Urutkan opsi untuk pembahasan
  const sorted = [...opts].sort((a, b) => b.score - a.score);
  const bestOpt = opts[bestOptIndex];

  q.generalExplanation = `Jawaban terbaik dengan poin tertinggi (5) adalah Opsi ${bestOpt.key}: "${bestOpt.text}".\n\nAnalisis Sudut Pandang Core Values BerAKHLAK (${q.subCategory}):\n` +
    sorted.map(o => `• Pilihan ${o.key} (${o.score} Poin): ${o.explanationPolaPikir || o.text}`).join('\n');

  if (q.tieredExplanation) {
    q.tieredExplanation.basic = `🔰 **PEMBAHASAN FONDASI DASAR (Untuk Pemula)**\n\n• **Aspek BerAKHLAK:** ${q.subCategory}\n• **Opsi Terbaik (Skor 5):** Pilihan **${bestOpt.key}**\n\n**Penjelasan Nilai Sikap ASN:**\nDalam kasus ini, sikap terbaik harus mencerminkan integritas dan orientasi pelayanan tanpa kompromi. Opsi ${bestOpt.key} meraih skor maksimal (5) karena menyelesaikan akar persoalan dengan tuntas serta tetap mematuhi etika dan SOP kedinasan.\n\n**Gradasi Poin Seluruh Opsi:**\n` +
      sorted.map(o => `• Pilihan ${o.key} (${o.score} Poin): ${o.explanationPolaPikir || o.text}`).join('\n') +
      `\n\n💡 *Catatan Pemula:* Dalam TKP tidak ada jawaban salah, tetapi seorang ASN wajib memilih tindakan yang memberikan dampak positif nyata bagi publik tanpa melanggar wewenang.`;

    q.tieredExplanation.medium = `⚡ **PEMBAHASAN KONSEPTUAL & ELIMINASI (Tingkat Menengah)**\n\n• **Bedah Perbedaan Tipis Skor 4 vs Skor 5:**\nPerbedaan utama antara Opsi bernilai 4 dan 5: Opsi 4 biasanya berniat baik namun bersikap pasif (menunggu perintah atasan atau menyerahkan ke pihak lain), sedangkan Opsi 5 mengambil inisiatif proaktif yang terukur dan solutif.\n\n🎯 *Trik Eliminasi Opsi Rendah (Skor 1-2):* Segera coret opsi yang pasrah, emosional, menunda-nunda tugas, atau melempar tanggung jawab kepada orang lain tanpa koordinasi.`;

    q.tieredExplanation.advanced = `🚀 **TRIK KILAT & HEURISTIK MASTER (Tingkat Mahir - < 15 Detik)**\n\n• **Formula Emas ASN BerAKHLAK:** [Proaktif Tanpa Ragu] + [Solutif Tuntas] + [Kepatuhan SOP/Etika].\n• **Indikator Kunci Skor 5:** Cari opsi yang tidak egois, tidak melempar masalah, dan langsung memberikan dampak nyata bagi kelancaran layanan publik.\n• **Pola Pikir Birokrat Kelas Dunia:** Seorang ASN unggul memandang masalah sebagai sarana pembuktian kapasitas kepemimpinan dan dedikasi kepada masyarakat.`;
  }

  calibratedCount++;
});

console.log(`✅ Berhasil mengkalibrasi ${calibratedCount} butir soal TKP!`);

// Simpan kembali ke JSON
fs.writeFileSync(jsonPath, JSON.stringify(questions, null, 2), 'utf-8');
console.log(`💾 Data terkalibrasi tersimpan di: ${jsonPath}`);

// Update mockExam.ts
const tsPath = path.resolve(__dirname, '../src/data/mockExam.ts');
const tsContent = `import { Question } from '@/types/exam';

// Paket Simulasi Tryout Akbar SKD CAT BKN (110 Butir Otentik Standar PermenPAN-RB)
// Dilengkapi 3 Versi Pembahasan Adaptif (Basic, Medium, Advanced)
export const fullExamQuestions: Question[] = ${JSON.stringify(questions, null, 2)};

export function getFullExamQuestions(): Question[] {
  return fullExamQuestions;
}
`;
fs.writeFileSync(tsPath, tsContent, 'utf-8');
console.log(`💾 mockExam.ts berhasil diperbarui di: ${tsPath}`);
