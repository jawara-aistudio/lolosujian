import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

/**
 * Validator Engine untuk Soal SKD CAT CPNS & Ujian Berstandar BKN
 * Memvalidasi:
 * 1. Struktur soal & pilihan jawaban (A-E, kelengkapan teks, keunikan)
 * 2. Skoring & kunci jawaban (TWK/TIU: 1x skor 5, 4x skor 0; TKP: permutasi [1,2,3,4,5])
 * 3. Kualitas & tingkatan pembahasan (basic, medium, advanced)
 * 4. Kalibrasi tingkat kesulitan (estimasi kognitif HOTS vs LOTS)
 */

export function validateQuestion(q, index = 0) {
  const issues = [];
  const warnings = [];

  const qNum = q.number || q.id || index + 1;
  const category = (q.category || '').toUpperCase();
  const subCategory = q.subCategory || q.topic || 'Umum';

  // 1. Validasi Kategori
  if (!['TWK', 'TIU', 'TKP'].includes(category)) {
    issues.push(`Kategori tidak valid: '${q.category}'. Wajib 'TWK', 'TIU', atau 'TKP'.`);
  }

  // 2. Validasi Teks Soal
  if (!q.questionText || typeof q.questionText !== 'string' || q.questionText.trim().length < 15) {
    issues.push(`Teks soal terlalu pendek atau kosong (minimal 15 karakter).`);
  }

  // 3. Validasi Pilihan Jawaban
  const options = q.options;
  if (!Array.isArray(options) || options.length !== 5) {
    issues.push(`Jumlah opsi jawaban harus tepat 5 (ditemukan: ${Array.isArray(options) ? options.length : 0}).`);
  } else {
    const expectedKeys = ['A', 'B', 'C', 'D', 'E'];
    const foundKeys = options.map(o => o.key);
    const uniqueKeys = new Set(foundKeys);

    if (uniqueKeys.size !== 5 || !expectedKeys.every(k => uniqueKeys.has(k))) {
      issues.push(`Label opsi harus unik dan mencakup A, B, C, D, E. Ditemukan: [${foundKeys.join(', ')}]`);
    }

    const optionTexts = new Set();
    options.forEach(opt => {
      if (!opt.text || opt.text.trim().length === 0) {
        issues.push(`Opsi ${opt.key} memiliki teks kosong.`);
      } else {
        const normalized = opt.text.trim().toLowerCase();
        if (optionTexts.has(normalized)) {
          issues.push(`Opsi ${opt.key} memiliki teks duplikat dengan opsi lain.`);
        }
        optionTexts.add(normalized);
      }
    });

    // 4. Validasi Skoring & Kunci Jawaban
    if (category === 'TWK' || category === 'TIU') {
      const correctOpts = options.filter(o => o.score === 5);
      const zeroOpts = options.filter(o => o.score === 0);

      if (correctOpts.length !== 1) {
        issues.push(`Soal ${category} harus memiliki TEPAT SATU opsi dengan skor 5 (ditemukan: ${correctOpts.length}).`);
      }
      if (zeroOpts.length !== 4) {
        issues.push(`Soal ${category} harus memiliki TEPAT 4 opsi dengan skor 0 (ditemukan: ${zeroOpts.length}).`);
      }

      // Cek field correct_answer jika ada
      if (q.correct_answer && correctOpts.length === 1) {
        if (q.correct_answer !== correctOpts[0].key) {
          issues.push(`Ketidakcocokan kunci: field correct_answer='${q.correct_answer}' tetapi skor 5 berada pada opsi '${correctOpts[0].key}'.`);
        }
      }
    } else if (category === 'TKP') {
      const scores = options.map(o => o.score).sort((a, b) => a - b);
      const isPermutation1To5 = JSON.stringify(scores) === JSON.stringify([1, 2, 3, 4, 5]);

      if (!isPermutation1To5) {
        issues.push(`Soal TKP harus memiliki gradasi skor lengkap [1, 2, 3, 4, 5]. Ditemukan: [${scores.join(', ')}].`);
      }

      // Validasi explanationPolaPikir per opsi TKP
      options.forEach(opt => {
        if (!opt.explanationPolaPikir && !opt.p) {
          warnings.push(`Opsi ${opt.key} pada soal TKP belum memiliki 'explanationPolaPikir' / rasionalisasi BerAKHLAK.`);
        }
      });
    }
  }

  // 5. Validasi Pembahasan (General & Tiered Explanations)
  let tiered = q.tieredExplanation;
  if (!tiered && typeof q.explanation === 'string') {
    try {
      tiered = JSON.parse(q.explanation);
    } catch {
      // Bukan JSON string
    }
  }

  const hasGeneralExp = q.generalExplanation && q.generalExplanation.trim().length > 20;
  if (!hasGeneralExp && !tiered) {
    issues.push(`Pembahasan tidak ditemukan atau terlalu pendek (minimal 20 karakter).`);
  }

  if (!tiered) {
    warnings.push(`Soal belum memiliki 'tieredExplanation' 3 versi (basic, medium, advanced).`);
  } else {
    // Validasi basic explanation
    if (!tiered.basic || tiered.basic.trim().length < 30) {
      issues.push(`Pembahasan 'basic' (fondasi pemula) kosong atau terlalu singkat (< 30 karakter).`);
    }

    // Validasi medium explanation
    if (!tiered.medium || tiered.medium.trim().length < 30) {
      issues.push(`Pembahasan 'medium' (konsep & eliminasi jebakan) kosong atau terlalu singkat (< 30 karakter).`);
    }

    // Validasi advanced explanation
    if (!tiered.advanced || tiered.advanced.trim().length < 25) {
      issues.push(`Pembahasan 'advanced' (trik kilat & heuristik) kosong atau terlalu singkat (< 25 karakter).`);
    }
  }

  // 6. Kalibrasi Tingkat Kesulitan (Difficulty Calibration)
  const textLength = (q.questionText || '').length;
  let estimatedDifficulty = 'Medium';

  if (category === 'TWK') {
    // Analisis HOTS: Teks narasi panjang + studi kasus konstitusi/integritas
    if (textLength > 250 && /kasus|sikap|cerminan|pelanggaran|dilema|konflik|analisis/i.test(q.questionText)) {
      estimatedDifficulty = 'Hard / HOTS';
    } else if (textLength < 120 && /tahun|tanggal|siapakah|apa nama/i.test(q.questionText)) {
      estimatedDifficulty = 'Easy (LOTS - Hafalan)';
      warnings.push(`Soal TWK bertipe hafalan dangkal (LOTS). Standar BKN mewajibkan penalaran HOTS aplikatif.`);
    }
  } else if (category === 'TIU') {
    if (/deret|pecahan|analogi/i.test(subCategory) && textLength < 100) {
      estimatedDifficulty = 'Easy to Medium';
    } else if (/silogisme|analitis|posisi|perbandingan berbalik/i.test(q.questionText + subCategory)) {
      estimatedDifficulty = 'Hard / HOTS';
    }
  } else if (category === 'TKP') {
    if (textLength > 200) {
      estimatedDifficulty = 'Medium to Hard (Dilema Kasus)';
    } else {
      warnings.push(`Narasi TKP relatif pendek (${textLength} karakter). Standar BKN memerlukan dilema situasional yang realistis.`);
    }
  }

  return {
    number: qNum,
    category,
    subCategory,
    isValid: issues.length === 0,
    issues,
    warnings,
    estimatedDifficulty
  };
}

/**
 * Runner audit paket soal
 */
export function validateQuestionBatch(questions) {
  const results = questions.map((q, idx) => validateQuestion(q, idx));
  const validCount = results.filter(r => r.isValid).length;
  const invalidCount = results.filter(r => !r.isValid).length;
  const totalWarnings = results.reduce((acc, r) => acc + r.warnings.length, 0);

  return {
    total: questions.length,
    validCount,
    invalidCount,
    totalWarnings,
    results
  };
}

// CLI Runner jika dijalankan mandiri
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const rawTarget = (process.argv[2] || 'all').toLowerCase();

  const aliases = {
    '1': 'tryout-1',
    'tryout-1': 'tryout-1',
    'tryout1': 'tryout-1',
    'mock': 'tryout-1',
    '2': 'tryout-2',
    'tryout-2': 'tryout-2',
    'tryout2': 'tryout-2',
    'package-a': 'tryout-2',
    '3': 'tryout-3',
    'tryout-3': 'tryout-3',
    'tryout3': 'tryout-3',
    'package-b': 'tryout-3',
    '4': 'tryout-4',
    'tryout-4': 'tryout-4',
    'tryout4': 'tryout-4',
    'kedinasan': 'tryout-4',
    'all': 'all'
  };

  const target = aliases[rawTarget] || rawTarget;

  function loadQuestionsForTarget(t) {
    if (t === 'tryout-1') {
      const p = path.resolve(__dirname, '../src/data/tryout-skd-akbar-01.json');
      return { title: 'Tryout 1', questions: JSON.parse(fs.readFileSync(p, 'utf-8')) };
    } else if (t === 'tryout-2') {
      const p = path.resolve(__dirname, '../src/data/tryout-prediksi-a.json');
      return { title: 'Tryout 2', questions: JSON.parse(fs.readFileSync(p, 'utf-8')) };
    } else if (t === 'tryout-3') {
      const p = path.resolve(__dirname, '../src/data/tryout-prediksi-b.json');
      return { title: 'Tryout 3', questions: JSON.parse(fs.readFileSync(p, 'utf-8')) };
    } else if (t === 'tryout-4') {
      const p = path.resolve(__dirname, '../src/data/tryout-kedinasan-vip.json');
      return { title: 'Tryout 4', questions: JSON.parse(fs.readFileSync(p, 'utf-8')) };
    } else if (fs.existsSync(t)) {
      return { title: path.basename(t), questions: JSON.parse(fs.readFileSync(t, 'utf-8')) };
    }
    throw new Error(`Target '${t}' tidak dikenali. Gunakan: tryout-1, tryout-2, tryout-3, tryout-4, all, atau path file JSON.`);
  }

  const targetsToRun = target === 'all' ? ['tryout-1', 'tryout-2', 'tryout-3', 'tryout-4'] : [target];

  console.log(`\n🔍 MENJALANKAN AUDIT VALIDASI SOAL (${target === 'all' ? 'SEMUA PAKET: Tryout 1, 2, 3, 4' : target})...\n`);

  for (const t of targetsToRun) {
    let pkgData;
    try {
      pkgData = loadQuestionsForTarget(t);
    } catch (err) {
      console.error(err.message);
      process.exit(1);
    }

    const audit = validateQuestionBatch(pkgData.questions);

    console.log(`====================================================`);
    console.log(`📊 HASIL AUDIT KELAYAKAN SOAL: ${pkgData.title.toUpperCase()}`);
    console.log(`====================================================`);
    console.log(`Total Soal Diperiksa : ${audit.total}`);
    console.log(`✅ Lolos Validasi    : ${audit.validCount}`);
    console.log(`❌ Ditemukan Masalah : ${audit.invalidCount}`);
    console.log(`⚠️  Total Peringatan : ${audit.totalWarnings}`);
    console.log(`====================================================`);

    if (audit.invalidCount > 0) {
      console.log(`🚨 DETAIL BUTIR SOAL TIDAK VALID:`);
      audit.results.filter(r => !r.isValid).forEach(r => {
        console.log(`\n[Soal #${r.number}] (${r.category} - ${r.subCategory})`);
        r.issues.forEach(iss => console.log(`  ❌ ${iss}`));
        r.warnings.forEach(w => console.log(`  ⚠️  ${w}`));
      });
    }

    if (audit.totalWarnings > 0 && audit.invalidCount === 0) {
      console.log(`💡 CATATAN PERINGATAN (Saran Kalibrasi):`);
      audit.results.filter(r => r.warnings.length > 0).slice(0, 5).forEach(r => {
        console.log(`[Soal #${r.number}] (${r.category}): ${r.warnings.join('; ')}`);
      });
    }

    if (audit.invalidCount === 0 && audit.totalWarnings === 0) {
      console.log(`🎉 100% VALID & SIAP DIGUNAKAN DALAM SIMULASI! ✨\n`);
    } else {
      console.log('');
    }
  }
}
