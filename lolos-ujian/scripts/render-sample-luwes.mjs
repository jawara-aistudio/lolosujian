import { execSync } from 'child_process';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const tempDir = path.resolve(__dirname, '../public/shorts/temp');
const qTempDir = path.join(tempDir, 'q1');
const voiceArdi = path.resolve(__dirname, '../public/shorts/temp/voice-test/sample-twk-ardi.mp3');
const voiceGadis = path.resolve(__dirname, '../public/shorts/temp/voice-test/sample-twk-gadis.mp3');
const bgmFile = path.resolve(__dirname, '../public/shorts/temp/monkeys.mp3');

const outArdi = path.resolve(__dirname, '../public/shorts/videos/twk-q001-ardi-luwes.mp4');
const outGadis = path.resolve(__dirname, '../public/shorts/videos/twk-q001-gadis-luwes.mp4');

const img1 = path.join(qTempDir, 'slide1.png');
const img2 = path.join(qTempDir, 'slide2.png');
const img3 = path.join(qTempDir, 'slide3.png');

function renderVideo(voiceFile, targetMp4, totalDur, name) {
  console.log(`🎬 Rendering ${name}...`);
  const fps = 30;
  const d1 = Math.round(totalDur * 0.40);
  const d2 = Math.round(totalDur * 0.42);
  const d3 = Math.max(5, Math.round(totalDur - d1 - d2));

  const f1 = d1 * fps;
  const f2 = d2 * fps;
  const f3 = d3 * fps;

  const vf = `[0:v]loop=loop=${f1}:size=1:start=0,setpts=PTS-STARTPTS[v0];` +
    `[1:v]loop=loop=${f2}:size=1:start=0,setpts=PTS-STARTPTS[v1];` +
    `[2:v]loop=loop=${f3}:size=1:start=0,setpts=PTS-STARTPTS[v2];` +
    `[v0][v1][v2]concat=n=3:v=1:a=0[vout]`;

  const fadeStart = Math.max(0, totalDur - 2.5);
  const af = `[3:a]volume=1.45[voice];` +
    `[4:a]atrim=0:${totalDur},volume=0.15,afade=t=out:st=${fadeStart}:d=2.5[bgm];` +
    `[voice][bgm]amix=inputs=2:duration=first:dropout_transition=2[aout]`;

  const cmd = `ffmpeg -y -i "${img1}" -i "${img2}" -i "${img3}" -i "${voiceFile}" -i "${bgmFile}" -filter_complex "${vf};${af}" -map "[vout]" -map "[aout]" -c:v libx264 -preset veryfast -crf 20 -pix_fmt yuv420p -c:a aac -b:a 192k -r 30 -t ${totalDur} "${targetMp4}"`;

  execSync(cmd, { stdio: 'inherit' });
  const stat = fs.statSync(targetMp4);
  console.log(`✅ Success ${name}: ${(stat.size / (1024 * 1024)).toFixed(2)} MB (${totalDur}s)`);
}

// 1. Render Ardi Luwes (~39.0s)
renderVideo(voiceArdi, outArdi, 39.0, 'Ardi (Mentor Santai Pria)');

// 2. Render Gadis Luwes (~41.5s)
renderVideo(voiceGadis, outGadis, 41.5, 'Gadis (Edu-Creator Ceria Wanita)');

console.log('🎉 Selesai merender kedua perbandingan audio luwes!');
