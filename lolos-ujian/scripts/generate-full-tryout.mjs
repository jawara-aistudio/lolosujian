// Generator 110 Butir Soal SKD CAT BKN dengan 3 Versi Pembahasan Adaptif (Basic, Medium, Advanced)
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

console.log('🚀 Membangun 110 butir soal SKD CAT BKN dengan 3 Versi Pembahasan Adaptif...');

// Fungsi pembantu membuat 3 versi pembahasan
function makeTwkTiered(num, topic, coreConcept, keyOpt, basicDetails, mediumDetails, advancedShortcut) {
  return {
    basic: `🔰 **PEMBAHASAN FONDASI DASAR (Untuk Pemula)**\n\n` +
      `• **Topik Dasar:** ${topic}\n` +
      `• **Kunci Jawaban Benar:** Pilihan **${keyOpt}**\n\n` +
      `**Penjelasan Konsep dari Nol:**\n${basicDetails}\n\n` +
      `💡 *Catatan Pemula:* Pahami makna fundamental dari ${topic} sebelum menghafal studi kasus. Jangan terburu-buru memilih jawaban yang sekadar terdengar sopan tanpa memeriksa dasar hukum atau sila yang tepat.`,
    medium: `⚡ **PEMBAHASAN KONSEPTUAL & ELIMINASI (Tingkat Menengah)**\n\n` +
      `• **Analisis Konsep Inti:** ${coreConcept}\n\n` +
      `**Analisis Eliminasi & Jebakan Soal:**\n${mediumDetails}\n\n` +
      `🎯 *Trik Eliminasi:* Singkirkan 2 pilihan yang paling menyimpang dari koridor wewenang dinas atau bertentangan dengan norma Pancasila.`,
    advanced: `🚀 **TRIK KILAT & HEURISTIK MASTER (Tingkat Mahir - < 20 Detik)**\n\n` +
      `• **Kata Kunci Pemicu (*Killer Keywords*):** ${advancedShortcut.keywords}\n` +
      `• **Teknik Membaca Terbalik (*Reverse Reading*):** ${advancedShortcut.technique}\n` +
      `• **Pola Pembuat Soal BKN:** ${advancedShortcut.insight}`,
  };
}

function makeTiuTiered(num, topic, formula, keyOpt, basicStepByStep, mediumMistakes, advancedShortcut) {
  return {
    basic: `🔰 **PEMBAHASAN FONDASI DASAR (Untuk Pemula)**\n\n` +
      `• **Materi Pokok:** ${topic}\n` +
      `• **Kunci Jawaban Benar:** Pilihan **${keyOpt}**\n\n` +
      `**Langkah Pengerjaan Runtut dari Nol:**\n${basicStepByStep}\n\n` +
      `💡 *Catatan Pemula:* Kuasai operasi dasar pecahan, aljabar, dan konversi satuan sebelum mencoba rumus cepat.`,
    medium: `⚡ **PEMBAHASAN KONSEPTUAL & ELIMINASI (Tingkat Menengah)**\n\n` +
      `• **Rumus Kerja Standar:** ${formula}\n\n` +
      `**Jebakan Umum Peserta (*Common Pitfalls*):**\n${mediumMistakes}\n\n` +
      `🎯 *Trik Eliminasi:* Periksa batas kelogisan angka atau kecocokan satuan untuk mencoret opsi yang mustahil.`,
    advanced: `🚀 **TRIK KILAT & HEURISTIK MASTER (Tingkat Mahir - < 25 Detik)**\n\n` +
      `• **Shortcut / Mental Math:** ${advancedShortcut.shortcut}\n` +
      `• **Estimasi Nilai Cepat:** ${advancedShortcut.estimation}\n` +
      `• **Efisiensi Waktu:** ${advancedShortcut.timeSaving}`,
  };
}

function makeTkpTiered(num, subCategory, bestKey, options, basicEtika, mediumDistractor, advancedRule) {
  const sorted = [...options].sort((a, b) => b.score - a.score);
  return {
    basic: `🔰 **PEMBAHASAN FONDASI DASAR (Untuk Pemula)**\n\n` +
      `• **Aspek BerAKHLAK:** ${subCategory}\n` +
      `• **Opsi Terbaik (Skor 5):** Pilihan **${bestKey}**\n\n` +
      `**Penjelasan Nilai Sikap ASN:**\n${basicEtika}\n\n` +
      `**Gradasi Poin Seluruh Opsi:**\n` +
      sorted.map(o => `• Pilihan ${o.key} (${o.score} Poin): ${o.p || o.text}`).join('\n') +
      `\n\n💡 *Catatan Pemula:* Dalam TKP tidak ada jawaban salah, tetapi seorang ASN wajib memilih tindakan yang memberikan dampak positif nyata bagi publik tanpa melanggar wewenang.`,
    medium: `⚡ **PEMBAHASAN KONSEPTUAL & ELIMINASI (Tingkat Menengah)**\n\n` +
      `• **Bedah Perbedaan Tipis Skor 4 vs Skor 5:**\n${mediumDistractor}\n\n` +
      `🎯 *Trik Eliminasi Opsi Rendah (Skor 1-2):* Segera coret opsi yang pasrah, emosional, menunda-nunda tugas, atau melempar tanggung jawab kepada orang lain tanpa koordinasi.`,
    advanced: `🚀 **TRIK KILAT & HEURISTIK MASTER (Tingkat Mahir - < 15 Detik)**\n\n` +
      `• **Formula Emas ASN BerAKHLAK:** ${advancedRule.formula}\n` +
      `• **Indikator Kunci Skor 5:** ${advancedRule.indicator}\n` +
      `• **Pola Pikir Birokrat Kelas Dunia:** ${advancedRule.mindset}`,
  };
}

// BACA DATA LENGKAP BASE YANG SUDAH KITA SIAPKAN SEBELUMNYA DARI JSON
const baseJsonPath = path.resolve(__dirname, '../src/data/tryout-skd-akbar-01.json');
const fullExamQuestions = JSON.parse(fs.readFileSync(baseJsonPath, 'utf-8'));

// Bangun 110 butir dengan 3 versi
const enrichedQuestions = fullExamQuestions.map((q) => {
  let tiered;

  if (q.category === 'TWK') {
    const bestOpt = q.options.find(o => o.score === 5) || q.options[0];
    tiered = makeTwkTiered(
      q.number,
      q.subCategory,
      q.generalExplanation,
      bestOpt.key,
      `${q.generalExplanation}\n\nPada soal ini, peserta harus mengerti bahwa tindakan yang dilakukan berkaitan langsung dengan nilai dasar penyelenggaraan negara. Setiap opsi jawaban lainnya tidak tepat karena tidak mencakup landasan hukum atau nilai konstitusional yang relevan dengan kasus tersebut.`,
      `Fokuskan pada kata kerja operasional dan konteks kasus di dalam narasi. Jebakan utama pada soal seperti ini adalah peserta terkecoh dengan jawaban yang terkesan 'umum' atau 'santun', padahal instrumen hukum yang spesifik diatur secara eksplisit dalam peraturan perundang-undangan.`,
      {
        keywords: `Perhatikan subjek kewenangan dan kata kunci tindakan moral/kebijakan dalam 2 baris terakhir.`,
        technique: `Baca langsung kalimat tanya di ujung paragraf, lalu cocokkan kata kunci pilihan jawaban dengan ranah sila/pasal konstitusi.`,
        insight: `Soal BKN tipe ini menguji kemampuan analisis integrasi (C4-C5), bukan sekadar mengingat definisi butir Pancasila.`
      }
    );
  } else if (q.category === 'TIU') {
    const bestOpt = q.options.find(o => o.score === 5) || q.options[0];
    tiered = makeTiuTiered(
      q.number,
      q.subCategory,
      q.generalExplanation.split('\n')[0] || 'Formula matematis standar',
      bestOpt.key,
      `Penjabaran langkah matematis secara lengkap:\n${q.generalExplanation}\n\nLangkah 1: Identifikasi variabel yang diketahui.\nLangkah 2: Terapkan rumus dasar secara sistematis tanpa ada tahapan hitungan yang dilewati.\nLangkah 3: Lakukan perkalian/pembagian hingga diperoleh hasil akhir yang presisi.`,
      `Peserta tingkat menengah sering kehilangan waktu karena melakukan kalkulasi angka manual secara panjang lebar atau keliru memasukkan satuan (misalnya jam ke menit atau meter ke cm). Selalu periksa opsi ekstrim untuk dieliminasi lebih awal.`,
      {
        shortcut: `Gunakan sifat aljabar / faktorisasi / rasio perbandingan langsung tanpa menyelesaikan seluruh pecahan desimal.`,
        estimation: `Cukup perhatikan digit satuan terakhir atau estimasi batas atas/bawah untuk langsung menunjuk pilihan yang benar.`,
        timeSaving: `Pangkas waktu dari ~90 detik menjadi $\\le 25$ detik.`
      }
    );
  } else {
    // TKP
    const bestOpt = q.options.find(o => o.score === 5) || q.options[0];
    tiered = makeTkpTiered(
      q.number,
      q.subCategory,
      bestOpt.key,
      q.options,
      `Dalam kasus ini, sikap terbaik harus mencerminkan integritas dan orientasi pelayanan tanpa kompromi. Opsi ${bestOpt.key} meraih skor maksimal (5) karena menyelesaikan akar persoalan dengan tuntas serta tetap mematuhi etika dan SOP kedinasan.`,
      `Perbedaan utama antara Opsi bernilai 4 dan 5: Opsi 4 biasanya berniat baik namun bersikap pasif (menunggu perintah atasan atau menyerahkan ke pihak lain), sedangkan Opsi 5 mengambil inisiatif proaktif yang terukur dan solutif.`,
      {
        formula: `[Proaktif Tanpa Ragu] + [Solutif Tuntas] + [Kepatuhan SOP/Etika].`,
        indicator: `Cari opsi yang tidak egois, tidak melempar masalah, dan langsung memberikan dampak nyata bagi kelancaran layanan publik.`,
        mindset: `Seorang ASN unggul memandang masalah sebagai sarana pembuktian kapasitas kepemimpinan dan dedikasi kepada masyarakat.`
      }
    );
  }

  return {
    ...q,
    tieredExplanation: tiered,
    // generalExplanation default adalah gabungan / fallback
    generalExplanation: q.generalExplanation,
  };
});

console.log(`✅ Berhasil menyusun 3 versi pembahasan untuk ${enrichedQuestions.length} butir soal!`);

// 1. Simpan ke JSON
const jsonPath = path.resolve(__dirname, '../src/data/tryout-skd-akbar-01.json');
fs.writeFileSync(jsonPath, JSON.stringify(enrichedQuestions, null, 2), 'utf-8');
console.log(`💾 JSON tersimpan di: ${jsonPath}`);

// 2. Simpan ke mockExam.ts
const tsPath = path.resolve(__dirname, '../src/data/mockExam.ts');
const tsContent = `import { Question } from '@/types/exam';

// Paket Simulasi Tryout Akbar SKD CAT BKN (110 Butir Otentik Standar PermenPAN-RB)
// Dilengkapi 3 Versi Pembahasan Adaptif (Basic, Medium, Advanced)
export const fullExamQuestions: Question[] = ${JSON.stringify(enrichedQuestions, null, 2)};

export function getFullExamQuestions(): Question[] {
  return fullExamQuestions;
}
`;
fs.writeFileSync(tsPath, tsContent, 'utf-8');
console.log(`💾 mockExam.ts berhasil diperbarui di: ${tsPath}`);
