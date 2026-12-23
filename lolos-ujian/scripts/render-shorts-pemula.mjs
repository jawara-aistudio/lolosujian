import { execSync } from 'child_process';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const tempDir = path.resolve(__dirname, '../public/shorts/temp');
const outputDir = path.resolve(__dirname, '../public/shorts');
if (!fs.existsSync(tempDir)) fs.mkdirSync(tempDir, { recursive: true });

const edgeExe = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const voiceFile = path.join(tempDir, 'voiceover-basic.mp3');
const finalMp4 = path.join(outputDir, 'pembahasan-tiu-pemula.mp4');

console.log('🎬 Memulai Produksi Video Shorts Pembahasan Kategori Nilai Rendah (Pemula)...');

// CSS Khusus Studio 1080x1920
const css = `
  * { box-sizing: border-box; margin: 0; padding: 0; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; }
  body {
    width: 1080px;
    height: 1920px;
    background: radial-gradient(circle at 50% 15%, #1e1b4b 0%, #0b0f19 60%, #030712 100%);
    color: #f8fafc;
    padding: 60px 48px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    overflow: hidden;
  }
  .header-card {
    background: rgba(30, 41, 59, 0.8);
    border: 3px solid #3b82f6;
    border-radius: 28px;
    padding: 24px 30px;
    text-align: center;
    box-shadow: 0 15px 35px rgba(0,0,0,0.5);
  }
  .brand-tag {
    font-size: 26px;
    font-weight: 800;
    color: #60a5fa;
    letter-spacing: 2px;
    text-transform: uppercase;
    margin-bottom: 6px;
  }
  .title-tag {
    font-size: 42px;
    font-weight: 900;
    color: #ffffff;
  }
  .tier-badge {
    margin: 20px auto 0;
    background: linear-gradient(135deg, #0284c7 0%, #0369a1 100%);
    color: #e0f2fe;
    font-size: 26px;
    font-weight: 800;
    padding: 10px 28px;
    border-radius: 50px;
    width: fit-content;
    border: 2px solid #38bdf8;
    box-shadow: 0 0 20px rgba(56, 189, 248, 0.3);
  }
  .hook-warning {
    margin: 24px auto;
    background: linear-gradient(135deg, #ef4444 0%, #b91c1c 100%);
    color: white;
    font-size: 34px;
    font-weight: 900;
    padding: 14px 32px;
    border-radius: 40px;
    text-align: center;
    width: fit-content;
    box-shadow: 0 10px 25px rgba(239, 68, 68, 0.4);
  }
  .card-main {
    background: rgba(15, 23, 42, 0.88);
    border: 3px solid #334155;
    border-radius: 36px;
    padding: 40px;
    box-shadow: 0 25px 50px rgba(0,0,0,0.6);
  }
  .fraction-box {
    background: #020617;
    border: 3px solid #38bdf8;
    border-radius: 28px;
    padding: 35px 25px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    margin: 20px 0 30px;
    box-shadow: 0 0 35px rgba(56, 189, 248, 0.25);
  }
  .numerator { font-size: 66px; font-weight: 900; color: #f8fafc; letter-spacing: 2px; }
  .frac-line { width: 55%; height: 6px; background: #f8fafc; margin: 16px 0; border-radius: 4px; }
  .denominator { font-size: 66px; font-weight: 900; color: #f8fafc; letter-spacing: 2px; }

  .options-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 16px;
  }
  .opt-item {
    background: #1e293b;
    border: 2px solid #475569;
    border-radius: 20px;
    padding: 18px 24px;
    font-size: 34px;
    font-weight: 700;
    color: white;
    display: flex;
    align-items: center;
  }
  .opt-key {
    background: #3b82f6;
    color: white;
    width: 48px;
    height: 48px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-right: 16px;
    font-size: 26px;
    font-weight: 900;
  }
  .note-box {
    background: rgba(245, 158, 11, 0.15);
    border: 2px solid #f59e0b;
    border-radius: 24px;
    padding: 24px;
    font-size: 30px;
    line-height: 1.5;
    color: #fef3c7;
    text-align: center;
    margin-top: 20px;
  }
  .step-card {
    background: rgba(30, 27, 75, 0.88);
    border: 3px solid #6366f1;
    border-radius: 32px;
    padding: 36px;
    margin-bottom: 24px;
  }
  .step-label {
    font-size: 30px;
    font-weight: 800;
    color: #818cf8;
    margin-bottom: 12px;
    text-transform: uppercase;
  }
  .step-formula {
    font-size: 48px;
    font-weight: 900;
    color: #fbbf24;
    margin-bottom: 16px;
    text-align: center;
    background: #0f172a;
    padding: 18px;
    border-radius: 20px;
    border: 2px dashed #f59e0b;
  }
  .step-math {
    font-size: 38px;
    font-weight: 700;
    color: #f1f5f9;
    line-height: 1.6;
  }
  .strike-box {
    background: #dc2626;
    color: white;
    font-size: 36px;
    font-weight: 900;
    padding: 18px 24px;
    border-radius: 20px;
    margin: 24px 0;
    text-align: center;
    box-shadow: 0 10px 30px rgba(220, 38, 38, 0.5);
  }
  .solution-highlight {
    background: linear-gradient(135deg, #10b981 0%, #059669 100%);
    border: 4px solid #34d399;
    border-radius: 28px;
    padding: 26px;
    text-align: center;
    margin-bottom: 24px;
    box-shadow: 0 15px 40px rgba(16, 185, 129, 0.35);
  }
  .cta-card {
    background: rgba(15, 23, 42, 0.95);
    border: 3px solid #38bdf8;
    border-radius: 28px;
    padding: 26px;
    text-align: center;
  }
  .cta-btn {
    background: linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%);
    color: white;
    font-size: 44px;
    font-weight: 900;
    padding: 18px 46px;
    border-radius: 60px;
    margin: 14px auto 6px;
    display: inline-block;
    box-shadow: 0 15px 35px rgba(37, 99, 235, 0.5);
  }
`;

// Slide 1: Hook & Pengenalan Soal untuk Pemula (0s - 10s)
const s1 = `<!DOCTYPE html><html><head><meta charset="utf-8"><style>${css}</style></head>
<body>
  <div class="header-card">
    <div class="brand-tag">⭐ Lolos Ujian • Modul Fondasi Dasar ⭐</div>
    <div class="title-tag">BEDAH MATEMATIKA TIU DARI NOL</div>
    <div class="tier-badge">🔰 Khusus Nilai Rendah / Pemula</div>
  </div>

  <div class="hook-warning">❌ JANGAN DIHITUNG PERKALIAN SUSUN!</div>

  <div class="card-main">
    <div style="font-size: 34px; color: #94a3b8; text-align: center;">Hitung nilai ekspresi tanpa kalkulator:</div>
    <div class="fraction-box">
      <div class="numerator">654² - 346²</div>
      <div class="frac-line"></div>
      <div class="denominator">308 × 20</div>
    </div>

    <div class="options-grid">
      <div class="opt-item"><div class="opt-key">A</div> 25</div>
      <div class="opt-item"><div class="opt-key">B</div> 50</div>
      <div class="opt-item"><div class="opt-key">C</div> 100</div>
      <div class="opt-item"><div class="opt-key">D</div> 150</div>
    </div>
  </div>

  <div class="note-box">
    ⚠️ <b>Kesalahan Umum Pemula:</b> Menghitung manual 654 × 654 = 427.716.<br>
    Waktu habis 3 menit & rawan salah hitung!
  </div>

  <div class="cta-card">
    <div style="font-size: 26px; color: #94a3b8;">Simulasi Resmi CAT BKN Indonesia</div>
    <div class="cta-btn">LolosUjian.id</div>
  </div>
</body></html>`;

// Slide 2: Konsep Dasar Rumus Sakti (10s - 22s)
const s2 = `<!DOCTYPE html><html><head><meta charset="utf-8"><style>${css}</style></head>
<body>
  <div class="header-card">
    <div class="brand-tag">⭐ Konsep Fondasi Dasar ⭐</div>
    <div class="title-tag">KENALI RUMUS SELISIH KUADRAT</div>
    <div class="tier-badge">💡 Langkah 1: Pahami Polanya</div>
  </div>

  <div class="step-card" style="margin-top: 30px;">
    <div class="step-label">RUMUS SAKTI ALJABAR BKN</div>
    <div class="step-formula">a² - b² = (a - b)(a + b)</div>

    <div style="font-size: 32px; color: #cbd5e1; line-height: 1.6; margin-top: 20px;">
      <b>Makna untuk Pemula:</b><br>
      Jika ada dua angka kuadrat saling dikurangkan, kamu <b>TIDAK PERLU</b> menghitung kuadratnya!<br><br>
      Cukup lakukan 2 langkah mudah:<br>
      1️⃣ <b>Kurangkan</b> kedua angkanya: <code>(a - b)</code><br>
      2️⃣ <b>Jumlahkan</b> kedua angkanya: <code>(a + b)</code><br>
      Lalu kalikan kedua hasilnya!
    </div>
  </div>

  <div class="note-box" style="background: rgba(59, 130, 246, 0.15); border-color: #3b82f6; color: #bfdbfe;">
    🎯 <b>Ingat Pola Ini:</b> Soal CPNS dirancang agar angkanya saling menyederhanakan!
  </div>

  <div class="cta-card">
    <div style="font-size: 26px; color: #94a3b8;">Belajar TIU dari Dasar Tanpa Pusing</div>
    <div class="cta-btn">LolosUjian.id</div>
  </div>
</body></html>`;

// Slide 3: Langkah Hitung Sederhana (22s - 34s)
const s3 = `<!DOCTYPE html><html><head><meta charset="utf-8"><style>${css}</style></head>
<body>
  <div class="header-card">
    <div class="brand-tag">⭐ Eksekusi Langkah demi Langkah ⭐</div>
    <div class="title-tag">LANGKAH HITUNG SEDERHANA</div>
    <div class="tier-badge">✍️ Langkah 2: Masukkan Angkanya</div>
  </div>

  <div class="step-card" style="margin-top: 30px;">
    <div class="step-label">1. HITUNG PENGURANGAN:</div>
    <div class="step-math" style="color: #38bdf8; font-size: 46px; margin-bottom: 25px;">
      654 - 346 = <b>308</b>
    </div>

    <div class="step-label">2. HITUNG PENJUMLAHAN:</div>
    <div class="step-math" style="color: #4ade80; font-size: 46px; margin-bottom: 25px;">
      654 + 346 = <b>1.000</b>
    </div>

    <div class="step-label">3. BENTUK BARU PECAHANNYA:</div>
    <div class="fraction-box" style="margin: 15px 0;">
      <div class="numerator" style="font-size: 56px; color: #facc15;">308 × 1.000</div>
      <div class="frac-line"></div>
      <div class="denominator" style="font-size: 56px;">308 × 20</div>
    </div>
  </div>

  <div class="note-box" style="background: rgba(16, 185, 129, 0.15); border-color: #10b981; color: #a7f3d0;">
    👀 <b>Lihat Keajaibannya:</b> Muncul angka 308 di pembilang dan penyebut!
  </div>

  <div class="cta-card">
    <div style="font-size: 26px; color: #94a3b8;">Kupas Tuntas Ribuan Trik Cepat</div>
    <div class="cta-btn">LolosUjian.id</div>
  </div>
</body></html>`;

// Slide 4: Coret Faktor & Kunci Jawaban (34s - 49s)
const s4 = `<!DOCTYPE html><html><head><meta charset="utf-8"><style>${css}</style></head>
<body>
  <div class="header-card">
    <div class="brand-tag">⭐ Hasil Akhir & Kesimpulan ⭐</div>
    <div class="title-tag">CORET & TEMUKAN HASILNYA!</div>
    <div class="tier-badge">🏆 Langkah 3: Selesai 5 Detik!</div>
  </div>

  <div class="solution-highlight" style="margin-top: 20px;">
    <div style="font-size: 52px; font-weight: 900; color: white;">
      ✅ JAWABAN BENAR: B (50)
    </div>
  </div>

  <div class="step-card">
    <div class="strike-box">
      ✂️ CORET 308 ATAS DENGAN 308 BAWAH!
    </div>

    <div style="font-size: 34px; color: #cbd5e1; text-align: center; margin-bottom: 15px;">
      Karena 308 ÷ 308 = 1, tersisa:
    </div>

    <div style="font-size: 64px; font-weight: 900; color: #facc15; text-align: center; margin-bottom: 15px;">
      1.000 ÷ 20 = <span style="color: #4ade80; font-size: 76px;">50</span>
    </div>
  </div>

  <div class="note-box" style="background: rgba(99, 102, 241, 0.2); border-color: #818cf8; color: #e0e7ff;">
    💡 <b>Pesan Mentor untuk Pemula:</b><br>
    Kunci lulus TIU bukan bisa menghitung rumit, tapi tahu jalan pintasnya!
  </div>

  <div class="cta-card">
    <div style="font-size: 28px; color: #cbd5e1;">Latihan Simulasi CAT Terlengkap dengan 3 Versi Pembahasan:</div>
    <div class="cta-btn">LolosUjian.id</div>
  </div>
</body></html>`;

// Tulis file HTML
const f1 = path.join(tempDir, 'p1.html');
const f2 = path.join(tempDir, 'p2.html');
const f3 = path.join(tempDir, 'p3.html');
const f4 = path.join(tempDir, 'p4.html');

fs.writeFileSync(f1, s1, 'utf-8');
fs.writeFileSync(f2, s2, 'utf-8');
fs.writeFileSync(f3, s3, 'utf-8');
fs.writeFileSync(f4, s4, 'utf-8');

const img1 = path.join(tempDir, 'p1.png');
const img2 = path.join(tempDir, 'p2.png');
const img3 = path.join(tempDir, 'p3.png');
const img4 = path.join(tempDir, 'p4.png');

console.log('📸 Merender 4 Slide Visual 1080x1920 via Edge Headless...');
execSync(`"${edgeExe}" --headless --screenshot="${img1}" --window-size=1080,1920 --hide-scrollbars "${f1}"`);
execSync(`"${edgeExe}" --headless --screenshot="${img2}" --window-size=1080,1920 --hide-scrollbars "${f2}"`);
execSync(`"${edgeExe}" --headless --screenshot="${img3}" --window-size=1080,1920 --hide-scrollbars "${f3}"`);
execSync(`"${edgeExe}" --headless --screenshot="${img4}" --window-size=1080,1920 --hide-scrollbars "${f4}"`);
console.log('✅ 4 Slide Visual berhasil dirender!');

// Durasi Slide Sinkron dengan Voiceover (Total 49 Detik):
// Slide 1: 0.0s - 10.0s (300 frames)
// Slide 2: 10.0s - 22.0s (360 frames)
// Slide 3: 22.0s - 34.0s (360 frames)
// Slide 4: 34.0s - 49.0s (450 frames)

console.log('⚡ Mengomposisi Video Shorts MP4 dengan Voiceover Bahasa Indonesia...');

const vf = `[0:v]loop=loop=300:size=1:start=0,setpts=PTS-STARTPTS[v0];` +
  `[1:v]loop=loop=360:size=1:start=0,setpts=PTS-STARTPTS[v1];` +
  `[2:v]loop=loop=360:size=1:start=0,setpts=PTS-STARTPTS[v2];` +
  `[3:v]loop=loop=450:size=1:start=0,setpts=PTS-STARTPTS[v3];` +
  `[v0][v1][v2][v3]concat=n=4:v=1:a=0[vout]`;

// Gabungkan Voiceover + Background Ambient Music
const af = `[4:a]volume=1.3[voice];` +
  `aevalsrc=exprs='0.02*sin(261*2*PI*t)+0.015*sin(392*2*PI*t)':d=49[bgm];` +
  `[voice][bgm]amix=inputs=2:duration=first[aout]`;

const cmd = `ffmpeg -y -i "${img1}" -i "${img2}" -i "${img3}" -i "${img4}" -i "${voiceFile}" -filter_complex "${vf};${af}" -map "[vout]" -map "[aout]" -c:v libx264 -preset medium -crf 20 -pix_fmt yuv420p -c:a aac -b:a 192k -r 30 -t 49 "${finalMp4}"`;

execSync(cmd, { stdio: 'inherit' });

const stat = fs.statSync(finalMp4);
console.log(`\n🎉 SUKSES BESAR! Video Shorts Pembahasan Kategori Pemula berhasil dibuat!`);
console.log(`📹 File: ${finalMp4}`);
console.log(`📊 Ukuran: ${(stat.size / (1024 * 1024)).toFixed(2)} MB`);
console.log(`⏱️ Durasi: 49 Detik (1080 x 1920 Vertikal 9:16)`);
console.log(`🗣️ Narasi: Bahasa Indonesia Alami (Khusus Kategori Nilai Rendah / Pemula)`);
