import { execSync } from 'child_process';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const sampleDir = path.resolve(__dirname, '../public/shorts/temp/voice-test');
if (!fs.existsSync(sampleDir)) fs.mkdirSync(sampleDir, { recursive: true });

// Text Luwes Ardi
const luwesArdi = `Halo pejuang NIP! Coba liat kasus ini deh. Ada seorang ASN disuruh atasannya buat rekayasa laporan pengadaan uang negara, tapi langsung ditolak mentah-mentah! Nah, tindakan tegas ini masuk ke pengamalan Pancasila sila ke berapa hayo? Coba tebak... Tiga, dua, satu... Yap, betul banget! Jawabannya opsi C, sila kelima! Karena menjaga uang negara dari korupsi itu wujud keadilan sosial buat rakyat. Jangan sampai kejebak ya guys! Mau latihan soal gratis? Langsung gas ke lolosujian.com!`;

// Text Luwes Gadis
const luwesGadis = `Hai pejuang CPNS! Hati-hati ya, soal TWK kayak gini sering banget ngejebak! Ceritanya ada ASN yang berani nolak perintah atasan buat manipulasi anggaran. Nah, sikap berintegritas ini mencerminkan sila ke berapa hayo? Tiga, dua, satu... Jawabannya tepat banget opsi C, sila kelima! Inget ya, menolak korupsi itu demi kepentingan umum dan keadilan sosial. Keren kan? Yuk simpan video ini dan kepoin ratusan soal lainnya di lolosujian.com!`;

// TIU Luwes Ardi
const luwesTiu = `Pejuang CPNS, jangan panik dulu liat analogi ini ya! Mobil berbanding bensin, sama dengan kuda berbanding apa hayo? Gampang banget, logikanya bensin itu sumber energi buat mobil jalan. Berarti kuda butuh apa buat bergerak? Yap, rumput! Jawabannya opsi C. Simpel banget kan? Trik kilat lainnya ada di lolosujian.com!`;

// TKP Luwes Gadis
const luwesTkp = `Teman-teman pejuang ASN, di soal TKP jangan sampai salah pilih opsi ya! Kalau ada pemohon lansia tunarungu yang kebingungan di loket, tindakan terbaik yang dapat poin lima penuh adalah menyediakan kertas dan pena untuk nulis dengan sabar dan ramah! Bukan disuruh pulang atau diteriakin ya. Inget, orientasi pelayanan publik itu nomor satu. Latihan simulasi TKP lengkapnya langsung di lolosujian.com!`;

const t1 = path.join(sampleDir, 't1.txt');
const t2 = path.join(sampleDir, 't2.txt');
const t3 = path.join(sampleDir, 't3.txt');
const t4 = path.join(sampleDir, 't4.txt');

fs.writeFileSync(t1, luwesArdi, 'utf8');
fs.writeFileSync(t2, luwesGadis, 'utf8');
fs.writeFileSync(t3, luwesTiu, 'utf8');
fs.writeFileSync(t4, luwesTkp, 'utf8');

console.log('Generating voice samples...');
execSync(`python -m edge_tts --voice id-ID-ArdiNeural --rate="+2%" -f "${t1}" --write-media "${path.join(sampleDir, 'sample-twk-ardi.mp3')}"`);
execSync(`python -m edge_tts --voice id-ID-GadisNeural --rate="+3%" -f "${t2}" --write-media "${path.join(sampleDir, 'sample-twk-gadis.mp3')}"`);
execSync(`python -m edge_tts --voice id-ID-ArdiNeural --rate="+2%" -f "${t3}" --write-media "${path.join(sampleDir, 'sample-tiu-ardi.mp3')}"`);
execSync(`python -m edge_tts --voice id-ID-GadisNeural --rate="+3%" -f "${t4}" --write-media "${path.join(sampleDir, 'sample-tkp-gadis.mp3')}"`);

console.log('Done! All samples generated in public/shorts/temp/voice-test/');
