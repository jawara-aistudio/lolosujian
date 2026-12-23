import { execSync } from 'child_process';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Paths
const questionsFile = path.resolve(__dirname, '../src/data/tryout-skd-akbar-01.json');
const outputDir = path.resolve(__dirname, '../public/shorts/videos');
const tempDir = path.resolve(__dirname, '../public/shorts/temp');
const bgmFile = path.resolve(__dirname, '../public/shorts/temp/monkeys.mp3');
const edgeExe = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';

if (!fs.existsSync(outputDir)) fs.mkdirSync(outputDir, { recursive: true });
if (!fs.existsSync(tempDir)) fs.mkdirSync(tempDir, { recursive: true });

// Load Questions
const allQuestions = JSON.parse(fs.readFileSync(questionsFile, 'utf8'));

// Theme Configuration per Category
const themes = {
  TWK: {
    category: 'TWK',
    title: 'BEDAH SKD CPNS TWK DARI NOL',
    badge: '⭐ TES WAWASAN KEBANGSAAN ⭐',
    hookText: '🚨 SOAL SERING KELUAR SKD CPNS!',
    accentColor: '#fbbf24', // Gold
    bodyBg: 'radial-gradient(circle at 50% 12%, #5c081e 0%, #2e040f 55%, #130106 100%)',
    headerBg: 'rgba(76, 5, 25, 0.92)',
    headerBorder: '#f59e0b',
    brandColor: '#fbbf24',
    titleColor: '#ffffff',
    hookBg: 'linear-gradient(135deg, #e11d48 0%, #9f1239 100%)',
    cardBg: 'rgba(30, 4, 12, 0.94)',
    cardBorder: '#881337',
    optBg: '#20060d',
    optBorder: '#4c0519',
    correctBg: '#14532d',
    correctBorder: '#22c55e',
    correctBadgeBg: '#15803d',
    btnBg: 'linear-gradient(135deg, #e11d48 0%, #b91c1c 100%)',
    btnBorder: '#f43f5e'
  },
  TIU: {
    category: 'TIU',
    title: 'BEDAH SKD CPNS TIU DARI NOL',
    badge: '⚡ TES INTELIGENSIA UMUM ⚡',
    hookText: '⚡ JANGAN HITUNG MANUAL! PAKAI TRIK INI!',
    accentColor: '#38bdf8', // Cyan
    bodyBg: 'radial-gradient(circle at 50% 12%, #0f172a 0%, #090d16 55%, #020617 100%)',
    headerBg: 'rgba(15, 23, 42, 0.92)',
    headerBorder: '#0284c7',
    brandColor: '#38bdf8',
    titleColor: '#ffffff',
    hookBg: 'linear-gradient(135deg, #0284c7 0%, #0369a1 100%)',
    cardBg: 'rgba(15, 23, 42, 0.94)',
    cardBorder: '#1e293b',
    optBg: '#0f172a',
    optBorder: '#334155',
    correctBg: '#064e3b',
    correctBorder: '#10b981',
    correctBadgeBg: '#059669',
    btnBg: 'linear-gradient(135deg, #0284c7 0%, #0369a1 100%)',
    btnBorder: '#38bdf8'
  },
  TKP: {
    category: 'TKP',
    title: 'BEDAH SKD CPNS TKP DARI NOL',
    badge: '🎯 TES KARAKTERISTIK PRIBADI 🎯',
    hookText: '🎯 CORE VALUES ASN BERAKHLAK (SKOR 5)!',
    accentColor: '#34d399', // Mint
    bodyBg: 'radial-gradient(circle at 50% 12%, #064e3b 0%, #022c22 55%, #01140f 100%)',
    headerBg: 'rgba(6, 78, 59, 0.92)',
    headerBorder: '#10b981',
    brandColor: '#34d399',
    titleColor: '#ffffff',
    hookBg: 'linear-gradient(135deg, #059669 0%, #047857 100%)',
    cardBg: 'rgba(3, 44, 34, 0.94)',
    cardBorder: '#065f46',
    optBg: '#032e23',
    optBorder: '#064e3b',
    correctBg: '#022c22',
    correctBorder: '#34d399',
    correctBadgeBg: '#047857',
    btnBg: 'linear-gradient(135deg, #059669 0%, #047857 100%)',
    btnBorder: '#34d399'
  }
};

// Helper: Escape HTML
function escapeHtml(str) {
  if (!str) return '';
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

// Generate Narration Text (Gaya Luwes & Storytelling Konten Kreator Sosmed)
function generateNarration(q, voicePersona = 'ardi') {
  const isTkp = q.category === 'TKP';
  const bestOption = q.options.find(o => o.score === 5) || q.options[0];
  let cleanQ = q.questionText
    .replace(/\r?\n/g, ' ')
    .replace(/\s+/g, ' ')
    .replace(/\//g, ' atau ')
    .trim();

  // Bersihkan kata kaku di awal jika ada
  cleanQ = cleanQ.replace(/^(Berdasarkan|Menurut|Dalam rangka|Seorang)\s+/i, '');

  let narratedQ = cleanQ;
  if (narratedQ.length > 170) {
    const cut = narratedQ.slice(0, 165);
    const lastSpace = cut.lastIndexOf(' ');
    narratedQ = (lastSpace > 90 ? cut.slice(0, lastSpace) : cut) + '...';
  }

  // Ringkas alasan agar santai
  let reason = '';
  if (isTkp) {
    reason = bestOption.explanationPolaPikir || 'tindakan ini paling proaktif dan solutif bagi pelayanan warga.';
  } else {
    reason = q.generalExplanation || 'pembahasan ini sesuai materi resmi kisi-kisi SKD.';
    reason = reason
      .replace(/[*_#`]/g, '')
      .replace(/\//g, ' atau ')
      .replace(/^(Jawaban terbaik|Penjelasan|Kunci jawaban).*?adalah\s+/i, '')
      .slice(0, 150);
    if (reason.length >= 150) {
      const lastSpace = reason.lastIndexOf(' ');
      reason = (lastSpace > 80 ? reason.slice(0, lastSpace) : reason) + '...';
    }
  }

  let text = '';
  if (q.category === 'TWK') {
    if (voicePersona === 'ardi') {
      text = `Halo pejuang NIP! Coba liat kasus soal TWK nomor ${q.number} ini deh. Kasusnya: ${narratedQ}. Nah, kira-kira ini masuk ke pengamalan sila atau aturan yang mana hayo? Coba tebak... Tiga, dua, satu... Yap, betul banget! Jawabannya opsi ${bestOption.key}! Karena ${reason}. Inget ya, jangan sampai kejebak! Mau latihan soal gratis? Langsung gas ke lolosujian.com!`;
    } else {
      text = `Hai pejuang CPNS! Hati-hati ya, soal TWK nomor ${q.number} kayak gini sering banget ngejebak! Kasusnya: ${narratedQ}. Nah, sikap ini mencerminkan sila atau dasar hukum apa hayo? Tiga, dua, satu... Tepat banget! Jawabannya opsi ${bestOption.key}! ${reason}. Keren kan? Yuk simpan video ini dan kepoin ratusan soal lainnya di lolosujian.com!`;
    }
  } else if (q.category === 'TIU') {
    if (voicePersona === 'ardi') {
      text = `Pejuang CPNS, jangan panik dulu ya liat soal TIU nomor ${q.number} ini! Soalnya: ${narratedQ}. Jangan ngitung panjang-panjang, tebak dalam tiga detik... Tiga, dua, satu... Yap, kunci jawabannya tepat di opsi ${bestOption.key}! Triknya: ${reason}. Simpel dan cepet kan? Trik kilat lainnya ada di lolosujian.com!`;
    } else {
      text = `Hai pejuang CPNS! Stop jangan panik dulu ya! Soal TIU nomor ${q.number} ini bisa selesai dalam 15 detik. Soalnya: ${narratedQ}. Coba tebak jawabannya dalam tiga detik... Tiga, dua, satu... Yup! Kuncinya adalah opsi ${bestOption.key}! Logikanya: ${reason}. Gampang banget kan? Ratusan trik kilat lainnya udah siap di lolosujian.com!`;
    }
  } else {
    if (voicePersona === 'ardi') {
      text = `Teman-teman pejuang ASN, di soal TKP nomor ${q.number} jangan sampai salah pilih opsi ya! Kita wajib cari tindakan yang dapet nilai lima poin penuh. Situasinya: ${narratedQ}. Mana tindakan yang paling tepat? Tiga, dua, satu... Opsi dengan skor maksimal lima poin adalah pilihan ${bestOption.key}! Karena ${reason}. Mantap kan? Latihan simulasi TKP lengkapnya langsung ke lolosujian.com!`;
    } else {
      text = `Hai pejuang ASN! Inget ya, di soal TKP kita harus ambil sudut pandang birokrat berakhlak skor lima! Kasusnya: ${narratedQ}. Mana opsi terbaik menurut kamu? Tiga, dua, satu... Jawabannya jelas opsi ${bestOption.key}! Karena ${reason}. Keren banget kan? Yuk gas latihan simulasi gratis di lolosujian.com!`;
    }
  }

  return text.replace(/\s+/g, ' ').trim();
}

// Generate HTML Slides
function generateSlide1Html(q, theme) {
  const qLen = q.questionText.length;
  const qFontSize = qLen > 300 ? '25px' : (qLen > 180 ? '29px' : '34px');
  const qLineHeight = qLen > 300 ? '1.38' : '1.45';

  const maxOptLen = Math.max(...q.options.map(o => (o.text || '').length));
  const optFontSize = maxOptLen > 120 ? '22px' : (maxOptLen > 70 ? '25px' : '28px');
  const optPadding = maxOptLen > 120 ? '12px 18px' : '15px 22px';

  const optionsHtml = q.options.map(opt => `
    <div class="opt-row">
      <div class="opt-key">${opt.key}</div>
      <div class="opt-text">${escapeHtml(opt.text)}</div>
    </div>
  `).join('');

  return `<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif; }
    body {
      width: 1080px;
      height: 1920px;
      background: ${theme.bodyBg};
      padding: 55px 45px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      overflow: hidden;
      color: white;
    }
    .header-card {
      background: ${theme.headerBg};
      border: 3px solid ${theme.headerBorder};
      border-radius: 28px;
      padding: 22px 28px;
      text-align: center;
      box-shadow: 0 15px 35px rgba(0,0,0,0.45);
    }
    .brand-tag {
      font-size: 26px;
      font-weight: 800;
      color: ${theme.brandColor};
      letter-spacing: 2px;
      text-transform: uppercase;
      margin-bottom: 5px;
    }
    .title-tag {
      font-size: 40px;
      font-weight: 900;
      color: ${theme.titleColor};
      letter-spacing: -0.5px;
    }
    .hook-badge {
      margin: 18px auto 0;
      background: ${theme.hookBg};
      color: white;
      font-size: 30px;
      font-weight: 900;
      padding: 12px 34px;
      border-radius: 40px;
      text-align: center;
      box-shadow: 0 10px 25px rgba(0,0,0,0.4);
      letter-spacing: 0.5px;
    }
    .question-card {
      background: ${theme.cardBg};
      border: 3px solid ${theme.cardBorder};
      border-radius: 32px;
      padding: 34px 32px;
      box-shadow: 0 20px 45px rgba(0,0,0,0.4);
      flex: 1;
      margin: 20px 0;
      display: flex;
      flex-direction: column;
      justify-content: flex-start;
    }
    .q-meta {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 18px;
      padding-bottom: 14px;
      border-bottom: 2px solid rgba(255,255,255,0.1);
    }
    .q-number-pill {
      background: ${theme.btnBg};
      color: white;
      font-size: 26px;
      font-weight: 900;
      padding: 7px 20px;
      border-radius: 18px;
      letter-spacing: 1px;
    }
    .q-subcat {
      font-size: 25px;
      font-weight: 700;
      color: ${theme.accentColor};
    }
    .q-text {
      font-size: ${qFontSize};
      line-height: ${qLineHeight};
      font-weight: 600;
      color: #f8fafc;
      margin-bottom: 20px;
    }
    .options-list {
      display: flex;
      flex-direction: column;
      gap: 12px;
    }
    .opt-row {
      display: flex;
      align-items: center;
      background: ${theme.optBg};
      border: 2px solid ${theme.optBorder};
      border-radius: 18px;
      padding: ${optPadding};
    }
    .opt-key {
      background: ${theme.cardBorder};
      color: white;
      width: 44px;
      height: 44px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 24px;
      font-weight: 900;
      margin-right: 16px;
      flex-shrink: 0;
    }
    .opt-text {
      font-size: ${optFontSize};
      font-weight: 600;
      color: #e2e8f0;
      line-height: 1.35;
    }
    .countdown-bar {
      background: rgba(255,255,255,0.08);
      border: 2px dashed ${theme.accentColor};
      border-radius: 22px;
      padding: 16px 20px;
      text-align: center;
      font-size: 28px;
      font-weight: 800;
      color: ${theme.accentColor};
      margin-bottom: 18px;
    }
    .footer-card {
      background: ${theme.headerBg};
      border: 3px solid ${theme.headerBorder};
      border-radius: 26px;
      padding: 18px 22px;
      text-align: center;
      box-shadow: 0 15px 35px rgba(0,0,0,0.3);
    }
    .footer-site {
      font-size: 36px;
      font-weight: 900;
      color: white;
      letter-spacing: 1px;
    }
    .footer-desc {
      font-size: 21px;
      color: #94a3b8;
      font-weight: 600;
      margin-top: 3px;
    }
  </style>
</head>
<body>
  <div class="header-card">
    <div class="brand-tag">${theme.badge}</div>
    <div class="title-tag">${theme.title}</div>
    <div class="hook-badge">${theme.hookText}</div>
  </div>

  <div class="question-card">
    <div class="q-meta">
      <div class="q-number-pill">SOAL #${q.number}</div>
      <div class="q-subcat">${escapeHtml(q.subCategory)}</div>
    </div>
    <div class="q-text">${escapeHtml(q.questionText)}</div>
    <div class="options-list">
      ${optionsHtml}
    </div>
  </div>

  <div class="countdown-bar">
    ⏱️ Tebak jawabanmu dalam 3.. 2.. 1.. Tulis di komentar!
  </div>

  <div class="footer-card">
    <div class="footer-site">lolosujian.com</div>
    <div class="footer-desc">Platform Latihan Tryout SKD CPNS Mandiri</div>
  </div>
</body>
</html>`;
}

function generateSlide2Html(q, theme) {
  const isTkp = q.category === 'TKP';
  const bestOption = q.options.find(o => o.score === 5) || q.options[0];

  const maxOptLen = Math.max(...q.options.map(o => (o.text || '').length));
  const optFontSize = maxOptLen > 120 ? '20px' : (maxOptLen > 70 ? '23px' : '26px');
  const optPadding = maxOptLen > 120 ? '10px 16px' : '13px 18px';

  const optionsHtml = q.options.map(opt => {
    const isCorrect = opt.key === bestOption.key;
    const badgeText = isTkp ? `+${opt.score} POIN` : (isCorrect ? 'BENAR (5 POIN)' : '0 POIN');
    return `
      <div class="opt-row ${isCorrect ? 'correct' : ''}">
        <div class="opt-key ${isCorrect ? 'correct-key' : ''}">${opt.key}</div>
        <div class="opt-text ${isCorrect ? 'correct-text' : ''}">${escapeHtml(opt.text)}</div>
        <div class="opt-badge ${isCorrect ? 'correct-badge' : ''}">${badgeText}</div>
      </div>
    `;
  }).join('');

  // Short clean reason
  let reason = q.generalExplanation || '';
  reason = reason.replace(/[*_#`]/g, '');

  return `<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif; }
    body {
      width: 1080px;
      height: 1920px;
      background: ${theme.bodyBg};
      padding: 55px 45px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      overflow: hidden;
      color: white;
    }
    .header-card {
      background: ${theme.headerBg};
      border: 3px solid ${theme.headerBorder};
      border-radius: 28px;
      padding: 22px 28px;
      text-align: center;
      box-shadow: 0 15px 35px rgba(0,0,0,0.45);
    }
    .brand-tag {
      font-size: 26px;
      font-weight: 800;
      color: ${theme.brandColor};
      letter-spacing: 2px;
      text-transform: uppercase;
      margin-bottom: 5px;
    }
    .title-tag {
      font-size: 40px;
      font-weight: 900;
      color: ${theme.titleColor};
      letter-spacing: -0.5px;
    }
    .reveal-badge {
      margin: 18px auto 0;
      background: linear-gradient(135deg, #10b981 0%, #059669 100%);
      color: white;
      font-size: 32px;
      font-weight: 900;
      padding: 14px 38px;
      border-radius: 40px;
      text-align: center;
      box-shadow: 0 10px 30px rgba(16, 185, 129, 0.4);
      letter-spacing: 1px;
    }
    .main-card {
      background: ${theme.cardBg};
      border: 3px solid ${theme.cardBorder};
      border-radius: 32px;
      padding: 32px;
      box-shadow: 0 20px 45px rgba(0,0,0,0.4);
      flex: 1;
      margin: 20px 0;
      display: flex;
      flex-direction: column;
      justify-content: flex-start;
    }
    .options-list {
      display: flex;
      flex-direction: column;
      gap: 11px;
      margin-bottom: 20px;
    }
    .opt-row {
      display: flex;
      align-items: center;
      background: ${theme.optBg};
      border: 2px solid ${theme.optBorder};
      border-radius: 18px;
      padding: ${optPadding};
    }
    .opt-row.correct {
      background: ${theme.correctBg};
      border: 3px solid ${theme.correctBorder};
      box-shadow: 0 0 25px rgba(34, 197, 94, 0.35);
    }
    .opt-key {
      background: ${theme.cardBorder};
      color: white;
      width: 42px;
      height: 42px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 23px;
      font-weight: 900;
      margin-right: 14px;
      flex-shrink: 0;
    }
    .opt-key.correct-key {
      background: #22c55e;
      color: #022c22;
    }
    .opt-text {
      font-size: ${optFontSize};
      font-weight: 600;
      color: #94a3b8;
      line-height: 1.35;
      flex: 1;
    }
    .opt-text.correct-text {
      color: #ffffff;
      font-weight: 800;
      font-size: calc(${optFontSize} + 2px);
    }
    .opt-badge {
      font-size: 19px;
      font-weight: 800;
      color: #64748b;
      margin-left: 10px;
      padding: 4px 10px;
      border-radius: 10px;
      background: rgba(255,255,255,0.06);
    }
    .opt-badge.correct-badge {
      background: #22c55e;
      color: #022c22;
      font-size: 21px;
    }
    .explanation-box {
      background: rgba(0,0,0,0.3);
      border: 2px solid ${theme.accentColor};
      border-radius: 22px;
      padding: 22px 26px;
      margin-top: auto;
    }
    .exp-title {
      font-size: 25px;
      font-weight: 900;
      color: ${theme.accentColor};
      margin-bottom: 8px;
      display: flex;
      align-items: center;
      gap: 10px;
    }
    .exp-content {
      font-size: 26px;
      line-height: 1.48;
      color: #f1f5f9;
      font-weight: 500;
    }
    .footer-card {
      background: ${theme.headerBg};
      border: 3px solid ${theme.headerBorder};
      border-radius: 26px;
      padding: 18px 22px;
      text-align: center;
      box-shadow: 0 15px 35px rgba(0,0,0,0.3);
    }
    .footer-site {
      font-size: 36px;
      font-weight: 900;
      color: white;
      letter-spacing: 1px;
    }
    .footer-desc {
      font-size: 21px;
      color: #94a3b8;
      font-weight: 600;
      margin-top: 3px;
    }
  </style>
</head>
<body>
  <div class="header-card">
    <div class="brand-tag">${theme.badge}</div>
    <div class="title-tag">${theme.title}</div>
    <div class="reveal-badge">✅ KUNCI JAWABAN: PILIHAN ${bestOption.key}</div>
  </div>

  <div class="main-card">
    <div class="options-list">
      ${optionsHtml}
    </div>

    <div class="explanation-box">
      <div class="exp-title">💡 BEDAH KONSEP & ANALISIS:</div>
      <div class="exp-content">${escapeHtml(reason)}</div>
    </div>
  </div>

  <div class="footer-card">
    <div class="footer-site">lolosujian.com</div>
    <div class="footer-desc">Platform Latihan Tryout SKD CPNS Mandiri</div>
  </div>
</body>
</html>`;
}

function generateSlide3Html(q, theme) {
  let trikTitle = '⚡ TRIK KILAT & HEURISTIK CEPAT';
  let trikBody = '';

  if (q.category === 'TWK') {
    trikTitle = '🏛️ KATA KUNCI PEMICU BUTIR PANCASILA';
    trikBody = `Fokus pada kata kerja operasional dan subjek kewenangan. Singkirkan pilihan yang sekadar terdengar sopan tanpa landasan konstitusional yang presisi.`;
  } else if (q.category === 'TIU') {
    trikTitle = '⚡ TRIK MENTAL MATH & ELIMINASI';
    trikBody = `Gunakan sifat aljabar, rasio perbandingan, atau digit terakhir. Jangan habiskan waktu menghitung manual secara panjang lebar!`;
  } else {
    trikTitle = '🎯 FORMULA EMAS ASN BERAKHLAK';
    trikBody = `[Proaktif Tanpa Ragu] + [Solutif Tuntas] + [Kepatuhan SOP/Etika]. Singkirkan opsi yang menunggu perintah, pasrah, atau melempar masalah!`;
  }

  return `<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif; }
    body {
      width: 1080px;
      height: 1920px;
      background: ${theme.bodyBg};
      padding: 55px 45px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      overflow: hidden;
      color: white;
    }
    .header-card {
      background: ${theme.headerBg};
      border: 3px solid ${theme.headerBorder};
      border-radius: 28px;
      padding: 22px 28px;
      text-align: center;
      box-shadow: 0 15px 35px rgba(0,0,0,0.45);
    }
    .brand-tag {
      font-size: 26px;
      font-weight: 800;
      color: ${theme.brandColor};
      letter-spacing: 2px;
      text-transform: uppercase;
      margin-bottom: 5px;
    }
    .title-tag {
      font-size: 40px;
      font-weight: 900;
      color: ${theme.titleColor};
      letter-spacing: -0.5px;
    }
    .center-card {
      background: ${theme.cardBg};
      border: 3px solid ${theme.cardBorder};
      border-radius: 36px;
      padding: 46px 36px;
      box-shadow: 0 25px 55px rgba(0,0,0,0.45);
      text-align: center;
      margin: 24px 0;
      flex: 1;
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
    }
    .trik-badge {
      background: rgba(255,255,255,0.08);
      border: 2px solid ${theme.accentColor};
      color: ${theme.accentColor};
      font-size: 27px;
      font-weight: 900;
      padding: 12px 30px;
      border-radius: 30px;
      margin-bottom: 26px;
      letter-spacing: 1px;
    }
    .trik-box {
      font-size: 34px;
      line-height: 1.55;
      font-weight: 700;
      color: #f8fafc;
      margin-bottom: 36px;
      max-width: 880px;
    }
    .cta-banner {
      background: rgba(0,0,0,0.35);
      border: 3px solid rgba(255,255,255,0.15);
      border-radius: 28px;
      padding: 34px 28px;
      width: 100%;
    }
    .cta-heading {
      font-size: 36px;
      font-weight: 900;
      color: #ffffff;
      margin-bottom: 10px;
    }
    .cta-sub {
      font-size: 26px;
      color: #94a3b8;
      font-weight: 600;
      margin-bottom: 22px;
    }
    .cta-btn {
      background: ${theme.btnBg};
      border: 2px solid ${theme.btnBorder};
      color: white;
      font-size: 50px;
      font-weight: 900;
      padding: 20px 56px;
      border-radius: 60px;
      display: inline-block;
      box-shadow: 0 15px 40px rgba(0,0,0,0.5);
      letter-spacing: 1px;
    }
    .social-note {
      font-size: 27px;
      font-weight: 700;
      color: ${theme.accentColor};
      margin-top: 22px;
    }
    .footer-card {
      background: ${theme.headerBg};
      border: 3px solid ${theme.headerBorder};
      border-radius: 26px;
      padding: 18px 22px;
      text-align: center;
      box-shadow: 0 15px 35px rgba(0,0,0,0.3);
    }
    .footer-site {
      font-size: 36px;
      font-weight: 900;
      color: white;
      letter-spacing: 1px;
    }
    .footer-desc {
      font-size: 21px;
      color: #94a3b8;
      font-weight: 600;
      margin-top: 3px;
    }
  </style>
</head>
<body>
  <div class="header-card">
    <div class="brand-tag">${theme.badge}</div>
    <div class="title-tag">${theme.title}</div>
  </div>

  <div class="center-card">
    <div class="trik-badge">${trikTitle}</div>
    <div class="trik-box">${escapeHtml(trikBody)}</div>

    <div class="cta-banner">
      <div class="cta-heading">🔥 SIAP TEMBUS SKD CPNS 2026?</div>
      <div class="cta-sub">Simulasi Latihan Mandiri & Ribuan Bank Soal Gratis di:</div>
      <div class="cta-btn">lolosujian.com</div>
      <div class="social-note">❤️ Simpan & Bagikan video ini ke teman seperjuanganmu!</div>
    </div>
  </div>

  <div class="footer-card">
    <div class="footer-site">lolosujian.com</div>
    <div class="footer-desc">Platform Latihan Tryout SKD CPNS Mandiri</div>
  </div>
</body>
</html>`;
}

// Get Audio Duration helper
function getAudioDuration(filePath) {
  try {
    execSync(`ffmpeg -i "${filePath}"`, { stdio: 'pipe' });
    return 45.0;
  } catch (err) {
    const output = (err.stderr || err.stdout || '').toString();
    const match = output.match(/Duration:\s*(\d+):(\d+):(\d+\.\d+)/);
    if (match) {
      return parseFloat(match[1]) * 3600 + parseFloat(match[2]) * 60 + parseFloat(match[3]);
    }
    return 45.0;
  }
}

// Render Single Video Function
async function renderQuestionShort(q, options = {}) {
  const qNum = q.number;
  const cat = q.category.toLowerCase();
  const theme = themes[q.category] || themes.TWK;
  const numPadded = String(qNum).padStart(3, '0');
  const targetMp4 = path.join(outputDir, `${cat}-q${numPadded}.mp4`);

  if (fs.existsSync(targetMp4) && !options.force) {
    try {
      const st = fs.statSync(targetMp4);
      if (st.size > 500000) {
        console.log(`⏩ [SKIP] Soal #${qNum} (${q.category}) sudah ada: ${path.basename(targetMp4)} (${(st.size / 1024 / 1024).toFixed(2)} MB)`);
        return targetMp4;
      }
    } catch (e) {}
  }

  console.log(`🎬 [RENDER] Soal #${qNum} (${q.category}) - ${q.subCategory}`);

  const qTempDir = path.join(tempDir, `q${qNum}`);
  if (!fs.existsSync(qTempDir)) fs.mkdirSync(qTempDir, { recursive: true });

  // 1. Write HTML Slides
  const html1 = path.join(qTempDir, 'slide1.html');
  const html2 = path.join(qTempDir, 'slide2.html');
  const html3 = path.join(qTempDir, 'slide3.html');

  fs.writeFileSync(html1, generateSlide1Html(q, theme));
  fs.writeFileSync(html2, generateSlide2Html(q, theme));
  fs.writeFileSync(html3, generateSlide3Html(q, theme));

  // 2. Take Screenshots with Headless Edge
  const img1 = path.join(qTempDir, 'slide1.png');
  const img2 = path.join(qTempDir, 'slide2.png');
  const img3 = path.join(qTempDir, 'slide3.png');

  execSync(`"${edgeExe}" --headless=new --screenshot="${img1}" --window-size=1080,1920 "file:///${html1.replace(/\\/g, '/')}"`);
  execSync(`"${edgeExe}" --headless=new --screenshot="${img2}" --window-size=1080,1920 "file:///${html2.replace(/\\/g, '/')}"`);
  execSync(`"${edgeExe}" --headless=new --screenshot="${img3}" --window-size=1080,1920 "file:///${html3.replace(/\\/g, '/')}"`);

  // 3. Generate Voiceover (Gemini 3.8 Flash TTS dari Google AI Studio atau Edge TTS fallback)
  const voicePersona = options.voice || 'podcaster';
  const geminiPresets = ['podcaster', 'storyteller', 'assistant', 'tutor', 'puck', 'sulafat'];
  const cleanGeminiVoice = voicePersona.replace(/^gemini-/, '');
  const isGeminiVoice =
    geminiPresets.includes(cleanGeminiVoice) ||
    voicePersona.startsWith('gemini-') ||
    voicePersona.startsWith('id-id-') ||
    voicePersona.startsWith('voice_');

  let voiceText = generateNarration(q, voicePersona === 'gadis' || cleanGeminiVoice === 'storyteller' || cleanGeminiVoice === 'tutor' ? 'gadis' : 'ardi');
  if (isGeminiVoice) {
    voiceText = voiceText
      .replace(/\blolosujian\.com\b/gi, 'lolosujian dot com')
      .replace(/Tiga, dua, satu\.\.\./g, '<short pause> Tiga, dua, satu!');
  }

  const textFile = path.join(qTempDir, 'voice.txt');
  fs.writeFileSync(textFile, voiceText, 'utf8');

  let voiceFile;
  if (isGeminiVoice) {
    voiceFile = path.join(qTempDir, 'voice.wav');
    const geminiScript = path.resolve(__dirname, 'generate-voice-gemini.py');
    execSync(`python "${geminiScript}" --text-file "${textFile}" --output "${voiceFile}" --voice "${cleanGeminiVoice}"`, {
      env: { ...process.env, PYTHONUTF8: '1' }
    });
  } else {
    const voiceName = voicePersona === 'gadis' ? 'id-ID-GadisNeural' : 'id-ID-ArdiNeural';
    const voiceRate = voicePersona === 'gadis' ? '+3%' : '+2%';
    voiceFile = path.join(qTempDir, 'voice.mp3');
    execSync(`python -m edge_tts --voice ${voiceName} --rate="${voiceRate}" -f "${textFile}" --write-media "${voiceFile}"`);
  }

  // 4. Calculate Timing
  const totalAudioDuration = getAudioDuration(voiceFile);
  const totalDuration = Math.max(25, totalAudioDuration + 1.5);

  const fps = 30;
  const d1 = Math.round(totalDuration * 0.38);
  const d2 = Math.round(totalDuration * 0.42);
  const d3 = Math.max(5, Math.round(totalDuration - d1 - d2));

  const f1 = d1 * fps;
  const f2 = d2 * fps;
  const f3 = d3 * fps;

  // 5. FFmpeg Video Compositing with BGM
  const vf = `[0:v]loop=loop=${f1}:size=1:start=0,setpts=PTS-STARTPTS[v0];` +
    `[1:v]loop=loop=${f2}:size=1:start=0,setpts=PTS-STARTPTS[v1];` +
    `[2:v]loop=loop=${f3}:size=1:start=0,setpts=PTS-STARTPTS[v2];` +
    `[v0][v1][v2]concat=n=3:v=1:a=0[vout]`;

  const fadeStart = Math.max(0, totalDuration - 2.5);
  const af = `[3:a]volume=1.35[voice];` +
    `[4:a]atrim=0:${totalDuration},volume=0.16,afade=t=out:st=${fadeStart}:d=2.5[bgm];` +
    `[voice][bgm]amix=inputs=2:duration=first:dropout_transition=2[aout]`;

  const cmd = `ffmpeg -y -i "${img1}" -i "${img2}" -i "${img3}" -i "${voiceFile}" -i "${bgmFile}" -filter_complex "${vf};${af}" -map "[vout]" -map "[aout]" -c:v libx264 -preset veryfast -crf 20 -pix_fmt yuv420p -c:a aac -b:a 192k -r 30 -t ${totalDuration} "${targetMp4}"`;

  execSync(cmd, { stdio: 'pipe' });

  const stat = fs.statSync(targetMp4);
  console.log(`✅ [SELESAI] Soal #${qNum}: ${path.basename(targetMp4)} (${(stat.size / (1024 * 1024)).toFixed(2)} MB, ${totalDuration.toFixed(1)}s)`);

  return targetMp4;
}

// Generate Manifest JSON for Frontend
function updateManifest() {
  const manifest = allQuestions.map(q => {
    const qNum = q.number;
    const cat = q.category.toLowerCase();
    const numPadded = String(qNum).padStart(3, '0');
    const filename = `${cat}-q${numPadded}.mp4`;
    const fullPath = path.join(outputDir, filename);
    const exists = fs.existsSync(fullPath);
    let sizeStr = null;
    if (exists) {
      try {
        sizeStr = (fs.statSync(fullPath).size / (1024 * 1024)).toFixed(2) + ' MB';
      } catch (e) {}
    }
    const bestOption = q.options.find(o => o.score === 5) || q.options[0];

    return {
      number: q.number,
      category: q.category,
      subCategory: q.subCategory,
      questionText: q.questionText,
      correctKey: bestOption.key,
      videoFilename: filename,
      videoUrl: `/shorts/videos/${filename}`,
      isRendered: exists && sizeStr !== null && !sizeStr.startsWith('0.00'),
      fileSize: sizeStr
    };
  });

  const manifestPath = path.join(outputDir, 'manifest.json');
  fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 2));
  console.log(`📋 Manifest video disinkronkan (${manifest.filter(m => m.isRendered).length}/${manifest.length} siap)`);
}

// CLI Argument Handler & Batch Pool
async function main() {
  const args = process.argv.slice(2);
  const voiceIndex = args.indexOf('--voice');
  const voice = voiceIndex !== -1 ? args[voiceIndex + 1].toLowerCase() : 'podcaster';
  const options = {
    force: args.includes('--force'),
    voice: voice
  };

  const numberIndex = args.indexOf('--number');
  const catIndex = args.indexOf('--category');
  const rangeIndex = args.indexOf('--range');
  const concurrencyIndex = args.indexOf('--concurrency');
  const concurrency = concurrencyIndex !== -1 ? parseInt(args[concurrencyIndex + 1]) || 2 : 2;
  const isAll = args.includes('--all');

  let queue = [];

  if (numberIndex !== -1 && args[numberIndex + 1]) {
    const n = parseInt(args[numberIndex + 1]);
    const q = allQuestions.find(item => item.number === n);
    if (q) queue.push(q);
  } else if (catIndex !== -1 && args[catIndex + 1]) {
    const cat = args[catIndex + 1].toUpperCase();
    queue = allQuestions.filter(item => item.category === cat);
  } else if (rangeIndex !== -1 && args[rangeIndex + 1]) {
    const [start, end] = args[rangeIndex + 1].split('-').map(Number);
    queue = allQuestions.filter(item => item.number >= start && item.number <= end);
  } else if (isAll) {
    queue = allQuestions;
  } else {
    console.log(`ℹ️ Tidak ada argumen spesifik. Untuk render semua 110 soal, jalankan dengan argumen --all.`);
    queue = allQuestions;
  }

  console.log(`🚀 Menjalankan pipeline video batch untuk ${queue.length} soal (Konkurensi: ${concurrency} worker)...`);

  let currentIndex = 0;
  let completedCount = 0;
  const total = queue.length;

  async function worker(workerId) {
    while (currentIndex < total) {
      const idx = currentIndex++;
      const q = queue[idx];
      console.log(`\n[W${workerId}][${idx + 1}/${total}] Memproses Soal #${q.number} (${q.category})...`);
      try {
        await renderQuestionShort(q, options);
      } catch (err) {
        console.error(`❌ [W${workerId}] Gagal Soal #${q.number}:`, err.message);
      }
      completedCount++;
      if (completedCount % 5 === 0 || completedCount === total) {
        updateManifest();
      }
    }
  }

  const workers = Array.from({ length: Math.min(concurrency, queue.length) }, (_, i) => worker(i + 1));
  await Promise.all(workers);

  updateManifest();
  console.log(`\n🎉 SELESAI SEMPURNA! Seluruh proses batch video shorts telah tuntas.`);
}

main().catch(console.error);
