import { getTryout4Twk } from './tryout4-twk.mjs';
import { getTryout4Tiu } from './tryout4-tiu.mjs';
import { getTryout4TkpPart1 } from './tryout4-tkp-1.mjs';
import { getTryout4TkpPart2 } from './tryout4-tkp-2.mjs';

const KEYS = ['A', 'B', 'C', 'D', 'E'];

/**
 * Menggeser huruf opsi A-E secara deterministik agar distribusi kunci jawaban
 * merata (A, B, C, D, E) tanpa merusak referensi huruf di dalam pembahasan.
 */
function rotateQuestionKeys(q, targetBestKey) {
  const bestOpt = q.options.find(o => o.score === 5);
  if (!bestOpt || bestOpt.key === targetBestKey) return q;

  const oldIdx = KEYS.indexOf(bestOpt.key);
  const newIdx = KEYS.indexOf(targetBestKey);
  const shift = (newIdx - oldIdx + 5) % 5;

  // Pemetaan lama -> baru
  const mapOldToNew = {};
  for (let i = 0; i < 5; i++) {
    mapOldToNew[KEYS[i]] = KEYS[(i + shift) % 5];
  }

  // Remap opsi dan urutkan ulang A..E
  const newOptions = q.options
    .map(o => ({ ...o, key: mapOldToNew[o.key] }))
    .sort((a, b) => KEYS.indexOf(a.key) - KEYS.indexOf(b.key));

  // Ganti referensi huruf opsi pada teks pembahasan dengan placeholder 2 tahap agar bebas tabrakan
  const remapText = (text) => {
    if (!text || typeof text !== 'string') return text;
    let out = text;

    // Pola referensi opsi: "Pilihan X", "Opsi X", "Pilihan **X**", "Opsi **X**"
    out = out.replace(/\b(Pilihan|Opsi)\s+(\*\*)?([A-E])(\*\*)?\b/g, (match, word, b1, letter, b2) => {
      return `${word} ${b1 || ''}__KEY_${mapOldToNew[letter]}__${b2 || ''}`;
    });
    // Pola tanda kurung pengecoh khusus seperti "(A) analisa", "(B) efektifitas" pada pembahasan TWK
    out = out.replace(/\(([A-E])\)(?=\s+[a-z])/g, (match, letter) => {
      return `(__KEY_${mapOldToNew[letter]}__)`;
    });

    // Kembalikan placeholder ke huruf baru
    out = out.replace(/__KEY_([A-E])__/g, '$1');
    return out;
  };

  return {
    ...q,
    options: newOptions,
    generalExplanation: remapText(q.generalExplanation),
    tieredExplanation: q.tieredExplanation
      ? {
          basic: remapText(q.tieredExplanation.basic),
          medium: remapText(q.tieredExplanation.medium),
          advanced: remapText(q.tieredExplanation.advanced),
        }
      : q.tieredExplanation,
  };
}

export function getPackage4Questions() {
  // Pola target kunci merata tapi tampak alami (non-berulang monoton)
  const twkTargetKeys = [
    'C', 'A', 'D', 'B', 'E', 'B', 'E', 'C', 'A', 'D',
    'B', 'D', 'A', 'E', 'C', 'D', 'A', 'C', 'B', 'E',
    'A', 'C', 'E', 'B', 'D', 'C', 'E', 'A', 'D', 'B',
  ];

  const tkpTargetKeys = [
    'C', 'E', 'B', 'A', 'D', 'A', 'C', 'E', 'B', 'D',
    'E', 'A', 'D', 'C', 'B', 'D', 'B', 'A', 'E', 'C',
    'B', 'D', 'E', 'C', 'A', 'E', 'A', 'C', 'D', 'B',
    'C', 'B', 'D', 'E', 'A', 'D', 'C', 'B', 'A', 'E',
    'A', 'E', 'C', 'B', 'D',
  ];

  const twk = getTryout4Twk().map((q, idx) => rotateQuestionKeys(q, twkTargetKeys[idx]));
  const tiu = getTryout4Tiu();
  const tkp = [...getTryout4TkpPart1(), ...getTryout4TkpPart2()].map((q, idx) =>
    rotateQuestionKeys(q, tkpTargetKeys[idx])
  );

  return [...twk, ...tiu, ...tkp];
}
