import { execSync } from 'child_process';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const outputDir = path.resolve(__dirname, '../public/shorts');
if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

const outputPath = path.join(outputDir, 'pembahasan-tiu-aljabar.mp4');
console.log('🎬 Memulai pembuatan Video Shorts 1080x1920 (9:16) Pembahasan Soal TIU CPNS...');
console.log(`📁 Target File: ${outputPath}`);

// Filter Complex untuk Video 1080x1920, 30fps, Durasi 22 Detik
// Trik Kilat TIU CPNS 2026: Hitung K = (654^2 - 346^2) / (308 * 20)

const vf = [
  // 1. Base Dark Background
  `drawbox=x=0:y=0:w=1080:h=1920:color=#0b1120:t=fill`,

  // Gradient / Decorative Top Header
  `drawbox=x=40:y=60:w=1000:h=140:color=#1e293b:t=fill`,
  `drawbox=x=40:y=60:w=1000:h=140:color=#3b82f6:t=6`,
  `drawtext=font='Segoe UI':text='⭐ LOLOS UJIAN • CAT CPNS 2026 ⭐':fontsize=36:fontcolor=#60a5fa:x=(w-text_w)/2:y=85`,
  `drawtext=font='Segoe UI':text='BEDAH SOAL KILAT TIU (HOTS)':fontsize=44:fontcolor=white:x=(w-text_w)/2:y=135`,

  // Hook Badge (0 - 22s)
  `drawbox=x=80:y=240:w=920:h=80:color=#ef4444:t=fill`,
  `drawtext=font='Segoe UI':text='🔥 JANGAN DIHITUNG MANUAL! ❌':fontsize=40:fontcolor=white:x=(w-text_w)/2:y=260`,

  // Question Card (0 - 22s)
  `drawbox=x=60:y=350:w=960:h=340:color=#1e293b:t=fill`,
  `drawbox=x=60:y=350:w=960:h=340:color=#475569:t=4`,
  `drawtext=font='Segoe UI':text='Hitung nilai ekspresi berikut TANPA kalkulator:':fontsize=34:fontcolor=#cbd5e1:x=(w-text_w)/2:y=380`,

  // Math Expression Card
  `drawbox=x=160:y=450:w=760:h=190:color=#0f172a:t=fill`,
  `drawbox=x=160:y=450:w=760:h=190:color=#38bdf8:t=4`,
  `drawtext=font='Segoe UI':text='654² - 346²':fontsize=52:fontcolor=#f8fafc:x=(w-text_w)/2:y=475`,
  `drawbox=x=320:y=545:w=440:h=6:color=#f8fafc:t=fill`,
  `drawtext=font='Segoe UI':text='308 × 20':fontsize=52:fontcolor=#f8fafc:x=(w-text_w)/2:y=565`,

  // Options Section (0 - 10s)
  `drawbox=x=80:y=720:w=920:h=260:color=#0f172a@0.9:t=fill:enable='between(t,0,10)'`,
  `drawtext=font='Segoe UI':text='A. 25          B. 50          C. 100':fontsize=42:fontcolor=white:x=(w-text_w)/2:y=760:enable='between(t,0,10)'`,
  `drawtext=font='Segoe UI':text='D. 150                 E. 200':fontsize=42:fontcolor=white:x=(w-text_w)/2:y=840:enable='between(t,0,10)'`,

  // Countdown Section (T = 3.5s to 9.5s)
  `drawbox=x=160:y=1010:w=760:h=130:color=#f59e0b:t=fill:enable='between(t,3.5,9.5)'`,
  `drawtext=font='Segoe UI':text='⏱️ TEBAK DALAM 5 DETIK:':fontsize=40:fontcolor=black:x=(w-text_w)/2:y=1030:enable='between(t,3.5,9.5)'`,
  `drawtext=font='Segoe UI':text='5':fontsize=70:fontcolor=black:x=(w-text_w)/2:y=1070:enable='between(t,4.5,5.5)'`,
  `drawtext=font='Segoe UI':text='4':fontsize=70:fontcolor=black:x=(w-text_w)/2:y=1070:enable='between(t,5.5,6.5)'`,
  `drawtext=font='Segoe UI':text='3':fontsize=70:fontcolor=black:x=(w-text_w)/2:y=1070:enable='between(t,6.5,7.5)'`,
  `drawtext=font='Segoe UI':text='2':fontsize=70:fontcolor=black:x=(w-text_w)/2:y=1070:enable='between(t,7.5,8.5)'`,
  `drawtext=font='Segoe UI':text='1':fontsize=70:fontcolor=black:x=(w-text_w)/2:y=1070:enable='between(t,8.5,9.5)'`,

  // Reveal Section (T >= 9.5s to 22s)
  // Answer Highlight Card
  `drawbox=x=80:y=720:w=920:h=130:color=#15803d:t=fill:enable='gte(t,9.5)'`,
  `drawbox=x=80:y=720:w=920:h=130:color=#4ade80:t=6:enable='gte(t,9.5)'`,
  `drawtext=font='Segoe UI':text='✅ JAWABAN BENAR: B (50)':fontsize=52:fontcolor=white:x=(w-text_w)/2:y=760:enable='gte(t,9.5)'`,

  // Secret Formula Card
  `drawbox=x=60:y=880:w=960:h=680:color=#1e1b4b:t=fill:enable='gte(t,9.5)'`,
  `drawbox=x=60:y=880:w=960:h=680:color=#818cf8:t=4:enable='gte(t,9.5)'`,
  `drawtext=font='Segoe UI':text='⚡ RUMUS SAKTI ALJABAR BKN ⚡':fontsize=40:fontcolor=#fbbf24:x=(w-text_w)/2:y=910:enable='gte(t,9.5)'`,
  `drawtext=font='Segoe UI':text='a² - b² = (a - b)(a + b)':fontsize=50:fontcolor=white:x=(w-text_w)/2:y=980:enable='gte(t,9.5)'`,

  // Step 1
  `drawtext=font='Segoe UI':text='1. Hitung Selisih & Jumlah:':fontsize=36:fontcolor=#93c5fd:x=120:y=1070:enable='gte(t,11.0)'`,
  `drawtext=font='Segoe UI':text='   654 - 346 = 308':fontsize=42:fontcolor=#fef08a:x=160:y=1120:enable='gte(t,11.0)'`,
  `drawtext=font='Segoe UI':text='   654 + 346 = 1.000':fontsize=42:fontcolor=#fef08a:x=160:y=1180:enable='gte(t,11.0)'`,

  // Step 2 & 3
  `drawtext=font='Segoe UI':text='2. Masukkan ke Pecahan:':fontsize=36:fontcolor=#93c5fd:x=120:y=1260:enable='gte(t,13.0)'`,
  `drawtext=font='Segoe UI':text='   K = (308 × 1.000) / (308 × 20)':fontsize=40:fontcolor=white:x=160:y=1310:enable='gte(t,13.0)'`,

  // Step 4 Coret
  `drawbox=x=120:y=1380:w=840:h=90:color=#dc2626:t=fill:enable='gte(t,15.0)'`,
  `drawtext=font='Segoe UI':text='✂️ CORET 308 ATAS DENGAN 308 BAWAH!':fontsize=36:fontcolor=white:x=(w-text_w)/2:y=1405:enable='gte(t,15.0)'`,
  `drawtext=font='Segoe UI':text='Sisa: 1.000 / 20 = 50! Selesai 5 Detik!':fontsize=42:fontcolor=#86efac:x=(w-text_w)/2:y=1490:enable='gte(t,16.5)'`,

  // Call to Action Banner (0 - 22s)
  `drawbox=x=40:y=1600:w=1000:h=240:color=#0f172a:t=fill`,
  `drawbox=x=40:y=1600:w=1000:h=240:color=#38bdf8:t=4`,
  `drawtext=font='Segoe UI':text='Mau Kuasai 330+ Soal HOTS & Trik Kilat Lainnya?':fontsize=36:fontcolor=#e2e8f0:x=(w-text_w)/2:y=1640`,
  `drawbox=x=160:y=1700:w=760:h=100:color=#2563eb:t=fill`,
  `drawtext=font='Segoe UI':text='👉 LolosUjian.id':fontsize=52:fontcolor=white:x=(w-text_w)/2:y=1725`,
  `drawtext=font='Segoe UI':text='Tryout CAT Resmi BKN Terlengkap':fontsize=30:fontcolor=#cbd5e1:x=(w-text_w)/2:y=1810`
].join(',');

// Audio synthesizer via FFmpeg:
// Background ambient + beeps at 5s, 6s, 7s, 8s, 9s + victory chords at 10s
const af = [
  // Ambient chord pad
  `aevalsrc=exprs='0.03*sin(220*2*PI*t)+0.02*sin(330*2*PI*t)':d=22[amb]`,
  // 5 Beeps: 4.5, 5.5, 6.5, 7.5, 8.5
  `aevalsrc=exprs='0.15*sin(880*2*PI*t)*between(t,4.5,4.7)+0.15*sin(880*2*PI*t)*between(t,5.5,5.7)+0.15*sin(880*2*PI*t)*between(t,6.5,6.7)+0.15*sin(880*2*PI*t)*between(t,7.5,7.7)+0.22*sin(1320*2*PI*t)*between(t,8.5,8.8)':d=22[beeps]`,
  // Success Fanfare at 9.5s
  `aevalsrc=exprs='0.15*sin(523*2*PI*t)*between(t,9.5,10.2)+0.15*sin(659*2*PI*t)*between(t,9.7,10.4)+0.20*sin(1046*2*PI*t)*between(t,9.9,11.0)':d=22[chime]`,
  // Mix audio
  `[amb][beeps][chime]amix=inputs=3:duration=first[aout]`
].join(';');

const ffmpegCmd = `ffmpeg -y -f lavfi -i color=c=#0b1120:s=1080x1920:d=22 -filter_complex "${vf};${af}" -map 0:v -map "[aout]" -c:v libx264 -preset fast -pix_fmt yuv420p -c:a aac -b:a 192k "${outputPath}"`;

console.log('⚡ Menjalankan FFmpeg rendering video shorts...');
try {
  execSync(ffmpegCmd, { stdio: 'inherit' });
  const stat = fs.statSync(outputPath);
  console.log(`\n🎉 SUKSES! Video Shorts berhasil dibuat!`);
  console.log(`📹 Ukuran File: ${(stat.size / (1024 * 1024)).toFixed(2)} MB`);
  console.log(`📍 Lokasi: ${outputPath}`);
} catch (err) {
  console.error('❌ Gagal merender video shorts:', err.message);
  process.exit(1);
}
