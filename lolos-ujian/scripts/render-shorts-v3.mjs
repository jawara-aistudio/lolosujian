import { execSync } from 'child_process';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const tempDir = path.resolve(__dirname, '../public/shorts/temp');
const outputDir = path.resolve(__dirname, '../public/shorts');

const edgeExe = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const voiceFile = path.join(tempDir, 'voice-gadis-57s.mp3');
const bgmFile = path.join(tempDir, 'monkeys.mp3');
const finalMp4 = path.join(outputDir, 'pembahasan-tiu-pemula.mp4');

console.log('🎬 Memulai Produksi Video Shorts V3 (Dengan Background Musik Ceria "Monkeys Spinning Monkeys" + Gadis Voiceover)...');

// 1. Render 4 Slide Visual
const img1 = path.join(tempDir, 'p1.png');
const img2 = path.join(tempDir, 'p2.png');
const img3 = path.join(tempDir, 'p3.png');
const img4 = path.join(tempDir, 'p4.png');

// 2. Durasi Total: 57.5 Detik
// Slide 1: 0.0s - 13.0s (390 frames @ 30fps)
// Slide 2: 13.0s - 26.0s (390 frames @ 30fps)
// Slide 3: 26.0s - 39.0s (390 frames @ 30fps)
// Slide 4: 39.0s - 57.5s (555 frames @ 30fps)
// Total: 1725 frames = 57.5s

const vf = `[0:v]loop=loop=390:size=1:start=0,setpts=PTS-STARTPTS[v0];` +
  `[1:v]loop=loop=390:size=1:start=0,setpts=PTS-STARTPTS[v1];` +
  `[2:v]loop=loop=390:size=1:start=0,setpts=PTS-STARTPTS[v2];` +
  `[3:v]loop=loop=555:size=1:start=0,setpts=PTS-STARTPTS[v3];` +
  `[v0][v1][v2][v3]concat=n=4:v=1:a=0[vout]`;

// Audio Mixing: Voiceover (Loud & Clear) + BGM Ceria (Bouncy Soft 18% volume + slight ducking)
const af = `[4:a]volume=1.35[voice];` +
  `[5:a]atrim=0:57.5,volume=0.18,afade=t=out:st=54.5:d=3.0[bgm];` +
  `[voice][bgm]amix=inputs=2:duration=first:dropout_transition=2[aout]`;

const cmd = `ffmpeg -y -i "${img1}" -i "${img2}" -i "${img3}" -i "${img4}" -i "${voiceFile}" -i "${bgmFile}" -filter_complex "${vf};${af}" -map "[vout]" -map "[aout]" -c:v libx264 -preset medium -crf 19 -pix_fmt yuv420p -c:a aac -b:a 192k -r 30 -t 57.5 "${finalMp4}"`;

console.log('⚡ Merender MP4 dengan FFmpeg...');
execSync(cmd, { stdio: 'inherit' });

const stat = fs.statSync(finalMp4);
console.log(`\n🎉 SUKSES BESAR! Video Shorts Baru berhasil dibuat!`);
console.log(`📹 File: ${finalMp4}`);
console.log(`📊 Ukuran: ${(stat.size / (1024 * 1024)).toFixed(2)} MB`);
console.log(`⏱️ Durasi: 57.5 Detik (1080 x 1920 Vertikal 9:16)`);
console.log(`🎵 Musik: Bouncy & Playful (Monkeys Spinning Monkeys) + Friendly Female Voice`);
