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

console.log('🎬 Memulai pembuatan Video Shorts 1080x1920 (9:16) Kualitas Studio...');

// 1. Template CSS Global
const globalCss = `
  * { box-sizing: border-box; margin: 0; padding: 0; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; }
  body {
    width: 1080px;
    height: 1920px;
    background: radial-gradient(circle at top, #1e1b4b 0%, #0b0f19 70%, #020617 100%);
    color: #f8fafc;
    padding: 60px 50px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    overflow: hidden;
  }
  .header-card {
    background: rgba(30, 41, 59, 0.7);
    border: 3px solid #3b82f6;
    border-radius: 28px;
    padding: 30px;
    text-align: center;
    box-shadow: 0 20px 40px rgba(0,0,0,0.5);
  }
  .brand-tag {
    font-size: 28px;
    font-weight: 800;
    letter-spacing: 2px;
    color: #60a5fa;
    text-transform: uppercase;
    margin-bottom: 8px;
  }
  .title-tag {
    font-size: 44px;
    font-weight: 900;
    color: #ffffff;
  }
  .hook-badge {
    margin: 30px auto;
    background: linear-gradient(135deg, #ef4444 0%, #b91c1c 100%);
    color: white;
    font-size: 38px;
    font-weight: 900;
    padding: 16px 40px;
    border-radius: 50px;
    text-align: center;
    width: fit-content;
    box-shadow: 0 10px 25px rgba(239, 68, 68, 0.4);
  }
  .card-main {
    background: rgba(15, 23, 42, 0.85);
    border: 3px solid #334155;
    border-radius: 36px;
    padding: 45px;
    box-shadow: 0 25px 50px rgba(0,0,0,0.6);
  }
  .question-desc {
    font-size: 36px;
    color: #94a3b8;
    text-align: center;
    margin-bottom: 35px;
    font-weight: 500;
  }
  .fraction-box {
    background: #020617;
    border: 3px solid #38bdf8;
    border-radius: 28px;
    padding: 40px 30px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    margin-bottom: 40px;
    box-shadow: 0 0 35px rgba(56, 189, 248, 0.2);
  }
  .numerator {
    font-size: 64px;
    font-weight: 900;
    color: #f8fafc;
    letter-spacing: 2px;
  }
  .frac-line {
    width: 60%;
    height: 6px;
    background: #f8fafc;
    margin: 18px 0;
    border-radius: 4px;
  }
  .denominator {
    font-size: 64px;
    font-weight: 900;
    color: #f8fafc;
    letter-spacing: 2px;
  }
  .options-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 20px;
  }
  .opt-item {
    background: #1e293b;
    border: 2px solid #475569;
    border-radius: 20px;
    padding: 24px 30px;
    font-size: 38px;
    font-weight: 700;
    color: white;
    display: flex;
    align-items: center;
  }
  .opt-key {
    background: #3b82f6;
    color: white;
    width: 54px;
    height: 54px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-right: 20px;
    font-size: 30px;
    font-weight: 900;
  }
  .timer-box {
    margin: 30px auto;
    background: linear-gradient(135deg, #f59e0b 0%, #d97706 100%);
    color: #020617;
    border-radius: 30px;
    padding: 20px 40px;
    text-align: center;
    font-size: 40px;
    font-weight: 900;
    width: 85%;
    box-shadow: 0 10px 30px rgba(245, 158, 11, 0.4);
  }
  .big-countdown {
    font-size: 110px;
    font-weight: 900;
    color: #f59e0b;
    text-align: center;
    margin: 10px 0;
    text-shadow: 0 0 40px rgba(245, 158, 11, 0.6);
  }
  .solution-highlight {
    background: linear-gradient(135deg, #10b981 0%, #059669 100%);
    border: 4px solid #34d399;
    border-radius: 30px;
    padding: 30px;
    text-align: center;
    margin-bottom: 30px;
    box-shadow: 0 15px 40px rgba(16, 185, 129, 0.35);
  }
  .solution-title {
    font-size: 48px;
    font-weight: 900;
    color: white;
  }
  .step-card {
    background: rgba(30, 27, 75, 0.85);
    border: 3px solid #6366f1;
    border-radius: 30px;
    padding: 35px;
    margin-bottom: 25px;
  }
  .step-label {
    font-size: 32px;
    font-weight: 800;
    color: #818cf8;
    margin-bottom: 12px;
  }
  .step-formula {
    font-size: 46px;
    font-weight: 900;
    color: #fbbf24;
    margin-bottom: 15px;
  }
  .step-math {
    font-size: 40px;
    font-weight: 700;
    color: #f1f5f9;
    line-height: 1.5;
  }
  .strike-box {
    background: #dc2626;
    color: white;
    font-size: 38px;
    font-weight: 900;
    padding: 16px 24px;
    border-radius: 18px;
    margin: 20px 0;
    text-align: center;
    box-shadow: 0 8px 25px rgba(220, 38, 38, 0.4);
  }
  .cta-card {
    background: rgba(15, 23, 42, 0.95);
    border: 3px solid #38bdf8;
    border-radius: 30px;
    padding: 35px;
    text-align: center;
  }
  .cta-btn {
    background: linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%);
    color: white;
    font-size: 48px;
    font-weight: 900;
    padding: 22px 50px;
    border-radius: 60px;
    margin: 20px auto 10px;
    display: inline-block;
    box-shadow: 0 15px 35px rgba(37, 99, 235, 0.5);
  }
`;

// Slide 1: Pertanyaan & Opsi
const htmlSlide1 = `<!DOCTYPE html><html><head><meta charset="utf-8"><style>${globalCss}</style></head>
<body>
  <div class="header-card">
    <div class="brand-tag">⭐ Lolos Ujian • CAT CPNS 2026 ⭐</div>
    <div class="title-tag">BEDAH KILAT SOAL TIU NUMERIK (HOTS)</div>
  </div>

  <div class="hook-badge">🔥 JANGAN DIHITUNG MANUAL! ❌</div>

  <div class="card-main">
    <div class="question-desc">Hitung nilai ekspresi berikut TANPA kalkulator:</div>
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

  <div class="timer-box">
    ⏱️ BISA JAWAB DALAM 5 DETIK?
  </div>

  <div class="cta-card">
    <div style="font-size: 30px; color: #94a3b8;">Simulasi CAT Resmi BKN Terlengkap</div>
    <div class="cta-btn">LolosUjian.id</div>
  </div>
</body></html>`;

// Slide 2: Countdown 5 Detik
const htmlSlide2 = `<!DOCTYPE html><html><head><meta charset="utf-8"><style>${globalCss}</style></head>
<body>
  <div class="header-card">
    <div class="brand-tag">⭐ Lolos Ujian • CAT CPNS 2026 ⭐</div>
    <div class="title-tag">BEDAH KILAT SOAL TIU NUMERIK (HOTS)</div>
  </div>

  <div class="hook-badge" style="background: linear-gradient(135deg, #f59e0b 0%, #b45309 100%);">
    ⏱️ WAKTU ANDA SEDANG BERJALAN:
  </div>

  <div class="card-main">
    <div class="fraction-box" style="margin-bottom: 20px;">
      <div class="numerator">654² - 346²</div>
      <div class="frac-line"></div>
      <div class="denominator">308 × 20</div>
    </div>

    <div class="big-countdown">03 DETIK</div>
    <div style="text-align: center; font-size: 36px; color: #cbd5e1; font-weight: 700;">
      A. 25 &nbsp;|&nbsp; B. 50 &nbsp;|&nbsp; C. 100 &nbsp;|&nbsp; D. 150
    </div>
  </div>

  <div class="timer-box" style="background: #3b82f6; color: white;">
    💡 Trik: Jangan kuadratkan 654!
  </div>

  <div class="cta-card">
    <div style="font-size: 30px; color: #94a3b8;">Simulasi CAT Resmi BKN Terlengkap</div>
    <div class="cta-btn">LolosUjian.id</div>
  </div>
</body></html>`;

// Slide 3: Pembahasan Rumus Sakti & Kunci Jawaban
const htmlSlide3 = `<!DOCTYPE html><html><head><meta charset="utf-8"><style>${globalCss}</style></head>
<body>
  <div class="header-card">
    <div class="brand-tag">⭐ Lolos Ujian • Solusi Cepat ⭐</div>
    <div class="title-tag">BEDAH RUMUS SAKTI ALJABAR BKN</div>
  </div>

  <div class="solution-highlight">
    <div class="solution-title">✅ JAWABAN BENAR: B (50)</div>
  </div>

  <div class="step-card">
    <div class="step-label">KUNCI TRIK KILAT: RUMUS SELISIH KUADRAT</div>
    <div class="step-formula">a² - b² = (a - b)(a + b)</div>
    <div class="step-math">
      • 654 - 346 = <b style="color: #38bdf8;">308</b><br>
      • 654 + 346 = <b style="color: #4ade80;">1.000</b>
    </div>

    <div class="strike-box">
      ✂️ CORET 308 DI ATAS & DI BAWAH!
    </div>

    <div class="step-math" style="text-align: center; font-size: 48px; color: #facc15;">
      Sisa: 1.000 ÷ 20 = <b style="color: #4ade80; font-size: 60px;">50</b>!
    </div>
  </div>

  <div style="background: #0f172a; border: 3px solid #10b981; border-radius: 24px; padding: 24px; text-align: center; font-size: 38px; font-weight: 900; color: #6ee7b7;">
    🚀 Selesai Cuma 5 Detik Tanpa Kalkulator!
  </div>

  <div class="cta-card" style="margin-top: 20px;">
    <div style="font-size: 30px; color: #94a3b8;">Latihan 330+ Soal HOTS & Trik Kilat di:</div>
    <div class="cta-btn">LolosUjian.id</div>
  </div>
</body></html>`;

// Simpan file HTML sementara
const slide1Html = path.join(tempDir, 'slide1.html');
const slide2Html = path.join(tempDir, 'slide2.html');
const slide3Html = path.join(tempDir, 'slide3.html');

fs.writeFileSync(slide1Html, htmlSlide1, 'utf-8');
fs.writeFileSync(slide2Html, htmlSlide2, 'utf-8');
fs.writeFileSync(slide3Html, htmlSlide3, 'utf-8');

const img1 = path.join(tempDir, 'slide1.png');
const img2 = path.join(tempDir, 'slide2.png');
const img3 = path.join(tempDir, 'slide3.png');

console.log('📸 Merender slide ke PNG 1080x1920 menggunakan Edge Headless Engine...');

execSync(`"${edgeExe}" --headless --screenshot="${img1}" --window-size=1080,1920 --hide-scrollbars "${slide1Html}"`);
execSync(`"${edgeExe}" --headless --screenshot="${img2}" --window-size=1080,1920 --hide-scrollbars "${slide2Html}"`);
execSync(`"${edgeExe}" --headless --screenshot="${img3}" --window-size=1080,1920 --hide-scrollbars "${slide3Html}"`);

console.log('✅ 3 Slide 1080x1920 berhasil dirender!');

// 2. Gabungkan Slide Menjadi Video MP4 dengan FFmpeg (Durasi 20 Detik)
// Slide 1: 0s - 4.5s (Hook & Soal)
// Slide 2: 4.5s - 9.5s (Countdown 5 detik)
// Slide 3: 9.5s - 20s (Solusi & Trik Kilat)

const finalMp4 = path.join(outputDir, 'pembahasan-tiu-aljabar.mp4');

console.log('⚡ Mengomposisi Video Shorts MP4 dengan Audio Synthesizer (Countdown Beeps & Victory Chimes)...');

// Filter audio synthesizer:
const af = `aevalsrc=exprs='0.03*sin(220*2*PI*t)+0.02*sin(330*2*PI*t)':d=20[amb];` +
  `aevalsrc=exprs='0.20*sin(880*2*PI*t)*between(t,5.0,5.2)+0.20*sin(880*2*PI*t)*between(t,6.0,6.2)+0.20*sin(880*2*PI*t)*between(t,7.0,7.2)+0.20*sin(880*2*PI*t)*between(t,8.0,8.2)+0.28*sin(1320*2*PI*t)*between(t,9.0,9.3)':d=20[beeps];` +
  `aevalsrc=exprs='0.22*sin(523*2*PI*t)*between(t,9.5,10.2)+0.22*sin(659*2*PI*t)*between(t,9.7,10.5)+0.28*sin(1046*2*PI*t)*between(t,9.9,11.2)':d=20[fanfare];` +
  `[amb][beeps][fanfare]amix=inputs=3:duration=first[aout]`;

// Filter video crossfade / slide:
const vf = `[0:v]loop=loop=135:size=1:start=0,setpts=PTS-STARTPTS[v0];` + // 4.5s @ 30fps
  `[1:v]loop=loop=150:size=1:start=0,setpts=PTS-STARTPTS[v1];` + // 5.0s @ 30fps
  `[2:v]loop=loop=315:size=1:start=0,setpts=PTS-STARTPTS[v2];` + // 10.5s @ 30fps
  `[v0][v1][v2]concat=n=3:v=1:a=0[vout]`;

const cmd = `ffmpeg -y -i "${img1}" -i "${img2}" -i "${img3}" -filter_complex "${vf};${af}" -map "[vout]" -map "[aout]" -c:v libx264 -preset medium -crf 20 -pix_fmt yuv420p -c:a aac -b:a 192k -r 30 -t 20 "${finalMp4}"`;

execSync(cmd, { stdio: 'inherit' });

const stat = fs.statSync(finalMp4);
console.log(`\n🎉 SUKSES! Video Shorts berhasil diproduksi!`);
console.log(`📹 File: ${finalMp4}`);
console.log(`📊 Ukuran: ${(stat.size / (1024 * 1024)).toFixed(2)} MB`);
console.log(`⏱️ Durasi: 20 Detik (1080 x 1920 Vertical 9:16)`);
