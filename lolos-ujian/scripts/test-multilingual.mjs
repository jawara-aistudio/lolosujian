import { execSync } from 'child_process';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const sampleDir = path.resolve(__dirname, '../public/shorts/temp/voice-test');
if (!fs.existsSync(sampleDir)) fs.mkdirSync(sampleDir, { recursive: true });

const text = 'Halo pejuang NIP! Coba liat kasus ini deh. Ada seorang ASN disuruh atasannya buat rekayasa laporan pengadaan uang negara, tapi langsung ditolak tegas! Nah, tindakan ini masuk ke pengamalan Pancasila sila ke berapa hayo? Tiga, dua, satu... Yap, betul banget! Jawabannya opsi C, sila kelima! Gampang banget kan? Trik kilat lainnya ada di lolosujian.com!';

const testFile = path.join(sampleDir, 'copilot-test.txt');
fs.writeFileSync(testFile, text, 'utf8');

const voices = [
  { name: 'en-US-BrianMultilingualNeural', file: 'brian.mp3', label: 'Brian (Casual & Sincere Copilot)' },
  { name: 'en-US-EmmaMultilingualNeural', file: 'emma.mp3', label: 'Emma (Cheerful Conversational Copilot)' },
  { name: 'en-US-AndrewMultilingualNeural', file: 'andrew.mp3', label: 'Andrew (Warm & Authentic Copilot)' },
  { name: 'en-US-AvaMultilingualNeural', file: 'ava.mp3', label: 'Ava (Expressive & Friendly Copilot)' }
];

for (const v of voices) {
  try {
    console.log(`Generating ${v.label}...`);
    const out = path.join(sampleDir, v.file);
    execSync(`python -m edge_tts --voice "${v.name}" --rate="+2%" -f "${testFile}" --write-media "${out}"`);
    const sz = fs.statSync(out).size;
    console.log(`✅ ${v.file}: ${sz} bytes`);
  } catch (err) {
    console.log(`❌ Failed ${v.name}:`, err.message);
  }
}

console.log('Done!');
