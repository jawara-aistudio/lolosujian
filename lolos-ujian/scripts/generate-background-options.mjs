import { execSync } from 'child_process';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const outputDir = path.resolve(__dirname, '../public/shorts/previews');
if (!fs.existsSync(outputDir)) fs.mkdirSync(outputDir, { recursive: true });

const edgeExe = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';

console.log('🎨 Merancang 4 Opsi Desain Background Shorts (Header: Bedah SKD CPNS TIU dari Nol, Footer: lolosujian.com)...');

// Template Generator
function generateSlideHtml({
  themeName,
  bodyBg,
  headerBg,
  headerBorder,
  brandColor,
  titleColor,
  hookBg,
  cardBg,
  cardBorder,
  fracBg,
  fracBorder,
  optBg,
  optBorder,
  noteBg,
  noteBorder,
  noteColor,
  ctaCardBg,
  ctaCardBorder,
  ctaBtnBg
}) {
  return `<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; }
    body {
      width: 1080px;
      height: 1920px;
      background: ${bodyBg};
      padding: 65px 50px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      overflow: hidden;
    }
    .header-card {
      background: ${headerBg};
      border: 3px solid ${headerBorder};
      border-radius: 30px;
      padding: 28px 30px;
      text-align: center;
      box-shadow: 0 15px 35px rgba(0,0,0,0.4);
    }
    .brand-tag {
      font-size: 26px;
      font-weight: 800;
      color: ${brandColor};
      letter-spacing: 2px;
      text-transform: uppercase;
      margin-bottom: 6px;
    }
    .title-tag {
      font-size: 46px;
      font-weight: 900;
      color: ${titleColor};
      letter-spacing: -0.5px;
    }
    .hook-warning {
      margin: 28px auto;
      background: ${hookBg};
      color: white;
      font-size: 34px;
      font-weight: 900;
      padding: 16px 36px;
      border-radius: 40px;
      text-align: center;
      width: fit-content;
      box-shadow: 0 10px 25px rgba(0,0,0,0.3);
    }
    .card-main {
      background: ${cardBg};
      border: 3px solid ${cardBorder};
      border-radius: 36px;
      padding: 42px;
      box-shadow: 0 25px 50px rgba(0,0,0,0.4);
    }
    .fraction-box {
      background: ${fracBg};
      border: 3px solid ${fracBorder};
      border-radius: 28px;
      padding: 38px 25px;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      margin: 22px 0 32px;
      box-shadow: 0 0 35px rgba(0,0,0,0.3);
    }
    .numerator { font-size: 68px; font-weight: 900; color: #f8fafc; letter-spacing: 2px; }
    .frac-line { width: 55%; height: 6px; background: #f8fafc; margin: 18px 0; border-radius: 4px; }
    .denominator { font-size: 68px; font-weight: 900; color: #f8fafc; letter-spacing: 2px; }

    .options-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 18px;
    }
    .opt-item {
      background: ${optBg};
      border: 2px solid ${optBorder};
      border-radius: 20px;
      padding: 18px 26px;
      font-size: 34px;
      font-weight: 700;
      color: white;
      display: flex;
      align-items: center;
    }
    .opt-key {
      background: #3b82f6;
      color: white;
      width: 50px;
      height: 50px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      margin-right: 18px;
      font-size: 26px;
      font-weight: 900;
    }
    .note-box {
      background: ${noteBg};
      border: 2px solid ${noteBorder};
      border-radius: 24px;
      padding: 24px 30px;
      font-size: 30px;
      line-height: 1.5;
      color: ${noteColor};
      text-align: center;
      margin-top: 24px;
    }
    .cta-card {
      background: ${ctaCardBg};
      border: 3px solid ${ctaCardBorder};
      border-radius: 28px;
      padding: 28px 30px;
      text-align: center;
      box-shadow: 0 15px 35px rgba(0,0,0,0.3);
    }
    .cta-btn {
      background: ${ctaBtnBg};
      color: white;
      font-size: 46px;
      font-weight: 900;
      padding: 18px 50px;
      border-radius: 60px;
      margin: 14px auto 6px;
      display: inline-block;
      box-shadow: 0 15px 35px rgba(0,0,0,0.4);
      letter-spacing: 0.5px;
    }
    .theme-watermark {
      position: absolute;
      top: 20px;
      right: 20px;
      background: rgba(0,0,0,0.6);
      color: #94a3b8;
      font-size: 20px;
      font-weight: 700;
      padding: 8px 16px;
      border-radius: 10px;
      border: 1px solid rgba(255,255,255,0.1);
    }
  </style>
</head>
<body>
  <div class="theme-watermark">${themeName}</div>

  <!-- Header Bersih: Keterangan Pemula Dihilangkan -->
  <div class="header-card">
    <div class="brand-tag">⭐ LOLOS UJIAN • PERSIAPAN SKD CPNS ⭐</div>
    <div class="title-tag">BEDAH SKD CPNS TIU DARI NOL</div>
  </div>

  <div class="hook-warning">❌ JANGAN DIHITUNG PERKALIAN SUSUN!</div>

  <!-- Card Pertanyaan -->
  <div class="card-main">
    <div style="font-size: 34px; color: #94a3b8; text-align: center; font-weight: 500;">
      Hitung nilai ekspresi tanpa kalkulator:
    </div>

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
    ⚠️ <b>Kebiasaan Boros Waktu:</b> Menghitung 654 × 654 = 427.716.<br>
    Habis 3 menit & rawan keliru! Gunakan sifat selisih kuadrat.
  </div>

  <!-- Footer Baru: lolosujian.com (Non-Resmi: Latihan Mandiri) -->
  <div class="cta-card">
    <div style="font-size: 26px; color: #94a3b8; font-weight: 600;">Platform Latihan Tryout SKD CPNS Mandiri</div>
    <div class="cta-btn">lolosujian.com</div>
  </div>
</body>
</html>`;
}

// 4 OPSI DESAIN:
const options = [
  {
    id: 'opsi1-slate-cyan',
    name: 'Opsi 1: Deep Slate & Cyan Glow (Modern Tech & Clean)',
    desc: 'Latar gelap deep slate netral dengan pencahayaan neon cyan halus. Sangat fokus, tidak melelahkan mata, dan rumus matematika terlihat tajam berkontras tinggi.',
    config: {
      themeName: 'OPSI 1: DEEP SLATE & CYAN GLOW',
      bodyBg: 'radial-gradient(circle at 50% 15%, #0f172a 0%, #090d16 60%, #020617 100%)',
      headerBg: 'rgba(15, 23, 42, 0.85)',
      headerBorder: '#0284c7',
      brandColor: '#38bdf8',
      titleColor: '#ffffff',
      hookBg: 'linear-gradient(135deg, #ef4444 0%, #b91c1c 100%)',
      cardBg: 'rgba(15, 23, 42, 0.9)',
      cardBorder: '#1e293b',
      fracBg: '#020617',
      fracBorder: '#38bdf8',
      optBg: '#1e293b',
      optBorder: '#334155',
      noteBg: 'rgba(245, 158, 11, 0.12)',
      noteBorder: '#d97706',
      noteColor: '#fef3c7',
      ctaCardBg: 'rgba(15, 23, 42, 0.95)',
      ctaCardBorder: '#0284c7',
      ctaBtnBg: 'linear-gradient(135deg, #0284c7 0%, #0369a1 100%)'
    }
  },
  {
    id: 'opsi2-royal-navy-gold',
    name: 'Opsi 2: Royal Navy & Kedinasan Gold (Elegan & Resmi ASN)',
    desc: 'Nuansa biru tua kerajaan (Royal Navy) dipadukan aksen emas keemasan (Gold Badge) khas institusi negara BKN/KemenPAN-RB. Terkesan berwibawa dan terpercaya.',
    config: {
      themeName: 'OPSI 2: ROYAL NAVY & GOLD (RESMI ASN)',
      bodyBg: 'radial-gradient(circle at 50% 20%, #0a192f 0%, #061121 60%, #020711 100%)',
      headerBg: 'rgba(10, 25, 47, 0.9)',
      headerBorder: '#eab308',
      brandColor: '#facc15',
      titleColor: '#ffffff',
      hookBg: 'linear-gradient(135deg, #dc2626 0%, #991b1b 100%)',
      cardBg: 'rgba(10, 25, 47, 0.92)',
      cardBorder: '#1e3a5f',
      fracBg: '#040d1a',
      fracBorder: '#eab308',
      optBg: '#0d2342',
      optBorder: '#234a75',
      noteBg: 'rgba(234, 179, 8, 0.12)',
      noteBorder: '#ca8a04',
      noteColor: '#fef08a',
      ctaCardBg: 'rgba(10, 25, 47, 0.95)',
      ctaCardBorder: '#eab308',
      ctaBtnBg: 'linear-gradient(135deg, #eab308 0%, #ca8a04 100%)'
    }
  },
  {
    id: 'opsi3-midnight-violet',
    name: 'Opsi 3: Midnight Violet & Indigo (Trending Shorts / Reels)',
    desc: 'Warna ungu violet gelap khas tren video viral edukasi TikTok/Shorts masa kini. Sangat kontras dan langsung menangkap perhatian penonton saat scrolling.',
    config: {
      themeName: 'OPSI 3: MIDNIGHT VIOLET & INDIGO (TRENDING)',
      bodyBg: 'radial-gradient(circle at 50% 15%, #2e1065 0%, #170736 60%, #0b021d 100%)',
      headerBg: 'rgba(30, 11, 64, 0.88)',
      headerBorder: '#a855f7',
      brandColor: '#c084fc',
      titleColor: '#ffffff',
      hookBg: 'linear-gradient(135deg, #ec4899 0%, #be185d 100%)',
      cardBg: 'rgba(23, 7, 54, 0.9)',
      cardBorder: '#4c1d95',
      fracBg: '#0f0326',
      fracBorder: '#a855f7',
      optBg: '#250d4f',
      optBorder: '#5b21b6',
      noteBg: 'rgba(244, 63, 94, 0.15)',
      noteBorder: '#e11d48',
      noteColor: '#fecdd3',
      ctaCardBg: 'rgba(23, 7, 54, 0.95)',
      ctaCardBorder: '#a855f7',
      ctaBtnBg: 'linear-gradient(135deg, #9333ea 0%, #7e22ce 100%)'
    }
  },
  {
    id: 'opsi4-emerald-dark',
    name: 'Opsi 4: Dark Emerald & Forest Green (Fresh & Psikologi Tenang)',
    desc: 'Warna hijau zamrud tua dipadukan dengan aksen mint cerah. Memberikan efek psikologis yang menenangkan pikiran, mengurangi kepanikan peserta yang takut matematika.',
    config: {
      themeName: 'OPSI 4: DARK EMERALD (TENANG & FRESH)',
      bodyBg: 'radial-gradient(circle at 50% 15%, #064e3b 0%, #022c22 60%, #01140e 100%)',
      headerBg: 'rgba(6, 78, 59, 0.85)',
      headerBorder: '#10b981',
      brandColor: '#34d399',
      titleColor: '#ffffff',
      hookBg: 'linear-gradient(135deg, #f59e0b 0%, #b45309 100%)',
      cardBg: 'rgba(2, 44, 34, 0.9)',
      cardBorder: '#065f46',
      fracBg: '#011c14',
      fracBorder: '#10b981',
      optBg: '#064e3b',
      optBorder: '#047857',
      noteBg: 'rgba(16, 185, 129, 0.15)',
      noteBorder: '#059669',
      noteColor: '#a7f3d0',
      ctaCardBg: 'rgba(2, 44, 34, 0.95)',
      ctaCardBorder: '#10b981',
      ctaBtnBg: 'linear-gradient(135deg, #059669 0%, #047857 100%)'
    }
  }
];

// Render HTML dan Screenshot PNG untuk masing-masing opsi
for (const opt of options) {
  const htmlContent = generateSlideHtml(opt.config);
  const htmlPath = path.join(outputDir, `${opt.id}.html`);
  const pngPath = path.join(outputDir, `${opt.id}.png`);

  fs.writeFileSync(htmlPath, htmlContent, 'utf-8');
  console.log(`📸 Merender screenshot: ${opt.id}...`);
  execSync(`"${edgeExe}" --headless --screenshot="${pngPath}" --window-size=1080,1920 --hide-scrollbars "${htmlPath}"`);
}

console.log('✅ Semua 4 Opsi Desain berhasil dirender dalam resolusi 1080x1920!');

// Buat HTML showcase untuk menampilkan perbandingan 4 opsi di browser
const showcaseHtml = `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Pilihan Opsi Desain Background Shorts - LolosUjian.com</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; }
    body {
      background: #090d16;
      color: #f8fafc;
      padding: 40px 24px;
      min-height: 100vh;
    }
    .header {
      text-align: center;
      max-width: 800px;
      margin: 0 auto 36px;
    }
    .header h1 {
      font-size: 30px;
      font-weight: 800;
      background: linear-gradient(135deg, #60a5fa 0%, #a855f7 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      margin-bottom: 10px;
    }
    .header p {
      font-size: 15px;
      color: #94a3b8;
      line-height: 1.6;
    }
    .badge-bar {
      display: inline-flex;
      gap: 10px;
      margin-top: 12px;
      background: #0f172a;
      padding: 6px 16px;
      border-radius: 50px;
      border: 1px solid #1e293b;
      font-size: 13px;
      color: #38bdf8;
      font-weight: 600;
    }
    .grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
      gap: 30px;
      max-width: 1500px;
      margin: 0 auto;
    }
    .card {
      background: #0f172a;
      border: 2px solid #1e293b;
      border-radius: 24px;
      overflow: hidden;
      display: flex;
      flex-direction: column;
      transition: all 0.3s ease;
      box-shadow: 0 15px 35px rgba(0,0,0,0.5);
    }
    .card:hover {
      transform: translateY(-6px);
      border-color: #38bdf8;
      box-shadow: 0 20px 45px rgba(56, 189, 248, 0.2);
    }
    .img-wrap {
      width: 100%;
      height: 520px;
      overflow: hidden;
      background: #000;
      display: flex;
      align-items: center;
      justify-content: center;
      position: relative;
    }
    .img-wrap img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      object-position: top;
      transition: transform 0.4s ease;
    }
    .card:hover .img-wrap img {
      transform: scale(1.03);
    }
    .info {
      padding: 24px;
      display: flex;
      flex-direction: column;
      flex-grow: 1;
      justify-content: space-between;
    }
    .tag {
      font-size: 11px;
      font-weight: 800;
      text-transform: uppercase;
      letter-spacing: 1.5px;
      color: #38bdf8;
      margin-bottom: 6px;
    }
    .title {
      font-size: 18px;
      font-weight: 800;
      color: white;
      margin-bottom: 10px;
    }
    .desc {
      font-size: 13px;
      color: #94a3b8;
      line-height: 1.5;
      margin-bottom: 18px;
    }
    .btn {
      background: #1e293b;
      color: white;
      text-decoration: none;
      padding: 10px 18px;
      border-radius: 12px;
      font-size: 13px;
      font-weight: 700;
      text-align: center;
      border: 1px solid #334155;
      display: block;
      transition: all 0.2s;
    }
    .btn:hover {
      background: #2563eb;
      border-color: #3b82f6;
    }
  </style>
</head>
<body>
  <div class="header">
    <h1>🎨 4 Opsi Desain Background Shorts</h1>
    <p>Disesuaikan dengan permintaan: <b>Header: "BEDAH SKD CPNS TIU DARI NOL"</b> (keterangan nilai rendah/pemula dihilangkan) dan <b>Footer: "lolosujian.com"</b>.</p>
    <div class="badge-bar">
      <span>✨ Format Vertikal 9:16</span>
      <span>•</span>
      <span>📐 Full HD 1080 × 1920</span>
      <span>•</span>
      <span>⭐ Branding LolosUjian.com</span>
    </div>
  </div>

  <div class="grid">
    ${options.map((opt, i) => `
      <div class="card">
        <div class="img-wrap">
          <img src="${opt.id}.png" alt="${opt.name}">
        </div>
        <div class="info">
          <div>
            <div class="tag">Opsi 0${i+1}</div>
            <div class="title">${opt.name}</div>
            <div class="desc">${opt.desc}</div>
          </div>
          <a href="${opt.id}.png" target="_blank" class="btn">🔍 Lihat Gambar Resolusi Penuh</a>
        </div>
      </div>
    `).join('')}
  </div>
</body>
</html>`;

const showcasePath = path.join(outputDir, 'index.html');
fs.writeFileSync(showcasePath, showcaseHtml, 'utf-8');
console.log(`💾 Showcase galeri perbandingan tersimpan di: ${showcasePath}`);
