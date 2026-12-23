import { createClient } from '@supabase/supabase-js';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load .env.local
let envPath = path.resolve(__dirname, '../../.env.local');
if (!fs.existsSync(envPath)) {
  envPath = path.resolve(__dirname, '../.env.local');
}
const envContent = fs.readFileSync(envPath, 'utf-8');
const env = {};
envContent.split('\n').forEach(l => {
  const m = l.match(/^\s*([\w.-]+)\s*=\s*(.*)?\s*$/);
  if (m) env[m[1]] = m[2].trim().replace(/^['"]|['"]$/g, '');
});

const supabase = createClient(env.NEXT_PUBLIC_SUPABASE_URL, env.SUPABASE_SERVICE_ROLE_KEY, {
  auth: { autoRefreshToken: false, persistSession: false },
});

console.log('🚀 Memulai perancangan & pembuatan 2 Paket Simulasi Baru SKD CPNS...');
console.log('📦 Paket 1: tryout-prediksi-a (110 Butir Soal + 3 Versi Pembahasan)');
console.log('📦 Paket 2: tryout-prediksi-b (110 Butir Soal + 3 Versi Pembahasan)');

// ==========================================
// BUILDER HELPER
// ==========================================
function makeTwk(num, topic, text, options, expDetail, keyOpt, keywords, insight) {
  return {
    id: num,
    number: num,
    category: 'TWK',
    subCategory: topic,
    questionText: text,
    options,
    generalExplanation: expDetail,
    tieredExplanation: {
      basic: `🔰 **PEMBAHASAN FONDASI DASAR (Untuk Pemula)**\n\n• **Topik Dasar:** ${topic}\n• **Kunci Jawaban:** Pilihan **${keyOpt}**\n\n**Uraian Konsep Dasar:**\n${expDetail}\n\n💡 *Catatan Pemula:* Pahami nilai mendasar dari ${topic}. Pilihlah jawaban yang secara konstitusional dan moral paling sesuai dengan tata kelola negara hukum RI.`,
      medium: `⚡ **PEMBAHASAN KONSEPTUAL & ELIMINASI (Tingkat Menengah)**\n\n• **Konsep Kunci:** Kasus ini berakar pada implementasi wewenang dan etika ${topic}.\n• **Bedah Jebakan:** Jangan terkecoh dengan opsi alternatif yang terdengar normatif tetapi tidak memiliki dasar kewenangan hukum yang tepat.\n\n🎯 *Trik Eliminasi:* Singkirkan opsi yang melanggar hierarki peraturan atau melangkahi wewenang institusional.`,
      advanced: `🚀 **TRIK KILAT & HEURISTIK MASTER (Tingkat Mahir - < 20 Detik)**\n\n• **Kata Kunci Pemicu (*Killer Keywords*):** ${keywords}\n• **Insight Penguji BKN:** ${insight}\n• **Teknik Eksekusi Cepat:** Langsung fokus pada objek persoalan dan cocokkan dengan amanat pasal/sila terkait dalam 15 detik.`
    }
  };
}

function makeTiu(num, topic, text, options, expDetail, keyOpt, formula, shortcut) {
  return {
    id: num,
    number: num,
    category: 'TIU',
    subCategory: topic,
    questionText: text,
    options,
    generalExplanation: expDetail,
    tieredExplanation: {
      basic: `🔰 **PEMBAHASAN FONDASI DASAR (Untuk Pemula)**\n\n• **Materi Pokok:** ${topic}\n• **Kunci Jawaban:** Pilihan **${keyOpt}**\n\n**Langkah Pengerjaan Sistematis dari Nol:**\n${expDetail}\n\n💡 *Catatan Pemula:* Kuasai alur berpikir logis dan rumus matematis dasar secara bertahap tanpa melompati operasi hitung dasar.`,
      medium: `⚡ **PEMBAHASAN KONSEPTUAL & ELIMINASI (Tingkat Menengah)**\n\n• **Rumus Kerja Standar:** ${formula}\n• **Analisis Kesalahan Umum:** Kebanyakan peserta gagal karena salah membaca premis kuantor atau salah menerapkan perbandingan berbalik nilai.\n\n🎯 *Trik Eliminasi:* Coret opsi yang memiliki selisih angka terlalu jauh atau secara logika formal bertentangan dengan premis mayor.`,
      advanced: `🚀 **TRIK KILAT & HEURISTIK MASTER (Tingkat Mahir - < 25 Detik)**\n\n• **Shortcut Kilat:** ${shortcut}\n• **Efisiensi Waktu:** Selesaikan soal ini dalam waktu $\\le 20$ detik dengan mengeliminasi opsi ekstrem atau menggunakan trik sifat aljabar.`
    }
  };
}

function makeTkp(num, aspect, text, options, bestKey, etika, distractor, rule) {
  const sorted = [...options].sort((a, b) => b.score - a.score);
  return {
    id: num,
    number: num,
    category: 'TKP',
    subCategory: aspect,
    questionText: text,
    options: options.map(o => ({
      key: o.key,
      text: o.text,
      score: o.score,
      explanationPolaPikir: o.p
    })),
    generalExplanation: `Kunci Nilai Tertinggi (Skor 5) adalah Opsi ${bestKey}: "${options.find(o => o.key === bestKey)?.text}".\n\nAnalisis Aspek BerAKHLAK (${aspect}):\n` +
      sorted.map(o => `• Pilihan ${o.key} (${o.score} Poin): ${o.p || o.text}`).join('\n'),
    tieredExplanation: {
      basic: `🔰 **PEMBAHASAN FONDASI DASAR (Untuk Pemula)**\n\n• **Aspek Sikap:** ${aspect}\n• **Opsi Terbaik (Skor 5):** Pilihan **${bestKey}**\n\n**Alasan Penilaian:**\n${etika}\n\n**Gradasi Skor Seluruh Opsi:**\n` +
        sorted.map(o => `• Opsi ${o.key} (${o.score} Poin): ${o.p}`).join('\n') +
        `\n\n💡 *Catatan Pemula:* Dalam TKP, utamakan kepentingan instansi dan masyarakat daripada kenyamanan pribadi atau emosi sesaat.`,
      medium: `⚡ **PEMBAHASAN KONSEPTUAL & ELIMINASI (Tingkat Menengah)**\n\n• **Bedah Perbedaan Tipis Skor 4 vs Skor 5:**\n${distractor}\n\n🎯 *Trik Eliminasi:* Coret opsi yang pasrah, menolak tugas, atau melempar masalah tanpa solusi.`,
      advanced: `🚀 **TRIK KILAT & HEURISTIK MASTER (Tingkat Mahir - < 15 Detik)**\n\n• **Formula Emas ASN BerAKHLAK:** ${rule.formula}\n• **Kata Kunci Pembeda:** ${rule.keyword}\n• **Pola Pikir Birokrat Kelas Dunia:** ${rule.mindset}`
    }
  };
}

// Export builder untuk dipakai generator
export { makeTwk, makeTiu, makeTkp, supabase };
