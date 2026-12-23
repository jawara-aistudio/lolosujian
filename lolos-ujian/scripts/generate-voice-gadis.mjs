import { execSync } from 'child_process';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const tempDir = path.resolve(__dirname, '../public/shorts/temp');
if (!fs.existsSync(tempDir)) fs.mkdirSync(tempDir, { recursive: true });

const scriptText = `
Halo pejuang CPNS! Nilai tryout TIU kamu masih rendah? Tenang, tonton video ini sampai selesai ya!
Kalau ketemu soal seperti ini, jangan pernah dihitung manual pakai perkalian susun, karena bakal habis waktu 3 menit dan rawan salah hitung.
Perhatikan bagian atasnya: ada angka kuadrat dikurang angka kuadrat.
Kita pakai rumus sakti selisih dua kuadrat: a kuadrat dikurang b kuadrat sama dengan a dikurang b, dikalikan a ditambah b.
Langkah pertama: 654 dikurang 346, hasilnya 308.
Langkah kedua: 654 ditambah 346, hasilnya pas 1000.
Sekarang kita masukkan ke pecahannya: 308 dikali 1000, dibagi 308 dikali 20.
Nah lihat, ada angka kembar 308 di atas dan di bawah. Langsung kita coret!
Sisa angkanya tinggal 1000 dibagi 20, hasilnya tepat 50!
Gampang banget kan? Kunci jawabannya adalah B.
Yuk latihan ratusan trik kilat lainnya di Lolos Ujian dot id!
`.trim().replace(/\n+/g, ' ');

const voiceOut = path.join(tempDir, 'voice-gadis-friendly.mp3');

console.log('🎙️ Menghasilkan Voiceover Female Friendly (id-ID-GadisNeural)...');
// Pacing +6% agar dinamis dan ceria seperti Shorts tutorial CPNS
const cmd = `python -m edge_tts --voice id-ID-GadisNeural --rate="+8%" --text "${scriptText}" --write-media "${voiceOut}"`;

execSync(cmd, { stdio: 'inherit' });

console.log(`✅ Voiceover tersimpan: ${voiceOut}`);
