import { execSync } from 'child_process';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const tempDir = path.resolve(__dirname, '../public/shorts/temp');
if (!fs.existsSync(tempDir)) fs.mkdirSync(tempDir, { recursive: true });

// Teks Narasi Ramah Pemula (Kategori Nilai Rendah)
const narasiScript = `
Halo pejuang CPNS! Kalau kamu masih sering kesulitan di matematika atau nilai tryout TIU kamu masih rendah, tonton video ini sampai habis.
Jangan pernah menghitung manual 654 kuadrat pakai perkalian susun, karena bakal habis waktu 3 menit dan rawan salah hitung.
Perhatikan bentuk atasnya: angka kuadrat dikurang angka kuadrat.
Gunakan konsep dasar selisih dua kuadrat: a kuadrat dikurang b kuadrat sama dengan a dikurang b, dikalikan a ditambah b.
Langkah pertama: 654 dikurang 346 hasilnya 308.
Lalu, 654 ditambah 346 hasilnya pas 1000.
Sekarang masukkan ke pecahannya: 308 dikali 1000, dibagi 308 dikali 20.
Lihat! Ada angka 308 di atas dan di bawah. Langsung kita coret!
Tersisa 1000 dibagi 20, dan hasilnya tepat 50!
Jadi kunci jawabannya adalah B.
Mudah kan? Kuasai konsep dasarnya dan latihan ratusan soal lainnya di Lolos Ujian dot id!
`.trim().replace(/\n+/g, ' ');

const voiceFile = path.join(tempDir, 'voiceover-basic.mp3');

console.log('🎙️ Menghasilkan Voiceover Bahasa Indonesia Alami untuk Pemula...');
const cmd = `python -m edge_tts --voice id-ID-ArdiNeural --rate="+5%" --text "${narasiScript}" --write-media "${voiceFile}"`;

execSync(cmd, { stdio: 'inherit' });

// Cek durasi audio dengan ffmpeg
const probe = execSync(`ffmpeg -i "${voiceFile}" 2>&1`).toString();
const match = probe.match(/Duration: (\d{2}):(\d{2}):(\d{2}\.\d{2})/);
console.log(`✅ Voiceover berhasil dibuat! File: ${voiceFile}`);
if (match) {
  const durSec = parseFloat(match[2]) * 60 + parseFloat(match[3]);
  console.log(`⏱️ Durasi Audio: ${durSec.toFixed(2)} detik`);
}
