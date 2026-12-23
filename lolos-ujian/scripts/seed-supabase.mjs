import { createClient } from '@supabase/supabase-js';
import { fileURLToPath } from 'url';
import { dirname, resolve } from 'path';
import fs from 'fs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Load .env.local natively in Node 20+
const envLocalPath = resolve(__dirname, '../.env.local');
if (fs.existsSync(envLocalPath)) {
  if (typeof process.loadEnvFile === 'function') {
    process.loadEnvFile(envLocalPath);
  }
}

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !serviceRoleKey) {
  console.error('❌ Gagal: NEXT_PUBLIC_SUPABASE_URL atau SUPABASE_SERVICE_ROLE_KEY belum diisi di .env.local!');
  console.log('💡 Silakan isi kredensial Supabase Anda di .env.local terlebih dahulu.');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, serviceRoleKey, {
  auth: { autoRefreshToken: false, persistSession: false },
});

async function seed() {
  console.log('🚀 Memulai proses seeding database Supabase...');

  // 1. Seed Exam Module (CPNS)
  console.log('📦 1. Memasukkan Modul CPNS...');
  const { error: errModule } = await supabase.from('exam_modules').upsert({
    id: 'cpns',
    name: 'Seleksi Kompetensi Dasar (SKD) CPNS 2026',
    description: 'Modul resmi persiapan SKD CPNS dan Sekolah Kedinasan standar BKN.',
    scoring_engine: 'bkn_skd',
    passing_grade_rules: {
      twk: 65,
      tiu: 80,
      tkp: 166,
      total_min: 311,
      max_score: 550,
      duration_minutes: 100,
    },
    is_active: true,
  });
  if (errModule) console.error('Error seeding module:', errModule);

  // 2. Seed Exam Packages
  console.log('📦 2. Memasukkan Paket Tryout CAT...');
  const packages = [
    {
      id: 'tryout-akbar-01',
      module_id: 'cpns',
      title: 'Tryout Akbar Nasional SKD CPNS 2026 (Paket Terbuka)',
      subtitle: 'Standar Resmi CAT BKN 110 Butir Soal dengan Timer 100 Menit.',
      total_questions: 110,
      duration_minutes: 100,
      difficulty: 'Standar BKN',
      required_tier: 'free',
      total_participants: 42819,
      passing_rate: '28.4%',
      is_published: true,
    },
    {
      id: 'tryout-prediksi-a',
      module_id: 'cpns',
      title: 'Tryout Prediksi SKD 2026 - Paket A (HOTS Tingkat Tinggi)',
      subtitle: 'Kombinasi soal penalaran TWK terintegrasi studi kasus dan deret aljabar TIU.',
      total_questions: 110,
      duration_minutes: 100,
      difficulty: 'HOTS Tinggi',
      required_tier: 'pro',
      total_participants: 18450,
      passing_rate: '19.2%',
      is_published: true,
    },
    {
      id: 'tryout-prediksi-b',
      module_id: 'cpns',
      title: 'Tryout Prediksi SKD 2026 - Paket B (Fokus TKP BerAKHLAK)',
      subtitle: 'Dilengkapi analisis rasionalitas opsi TKP skor 1 s/d 5 dan deteksi durasi pengerjaan AI.',
      total_questions: 110,
      duration_minutes: 100,
      difficulty: 'Standar BKN',
      required_tier: 'pro',
      total_participants: 12100,
      passing_rate: '24.7%',
      is_published: true,
    },
    {
      id: 'tryout-kedinasan-vip',
      module_id: 'cpns',
      title: 'Tryout Master SKD Khusus Sekolah Kedinasan & STAN',
      subtitle: 'Persaingan kuota formasi super ketat dengan perankingan nasional real-time.',
      total_questions: 110,
      duration_minutes: 100,
      difficulty: 'HOTS Tinggi',
      required_tier: 'vip',
      total_participants: 9320,
      passing_rate: '14.8%',
      is_published: true,
    },
  ];

  for (const pkg of packages) {
    const { error: errPkg } = await supabase.from('exam_packages').upsert(pkg);
    if (errPkg) console.error(`Error package ${pkg.id}:`, errPkg);
  }

  // 3. Seed Learning Materials
  console.log('📦 3. Memasukkan Modul Materi Pembelajaran...');
  const materials = [
    {
      id: 'mat-twk-01',
      module_id: 'cpns',
      category: 'TWK',
      title: 'Pengamalan Butir-Butir Pancasila & Kasus Nyata ASN',
      summary: 'Pemetaan 45 butir Pancasila yang paling sering keluar dalam bentuk studi kasus dilematis pada tes SKD resmi.',
      required_tier: 'free',
      read_time_minutes: 7,
      tags: ['Pancasila', 'Studi Kasus', 'TWK HOTS'],
      content_markdown: '### 1. Sila Pertama: Ketuhanan Yang Maha Esa\n- Konsep kunci: Toleransi dan kebebasan beragama...',
    },
    {
      id: 'mat-twk-02',
      module_id: 'cpns',
      category: 'TWK',
      title: 'Garis Besar UUD 1945 & Rangkuman Amendemen I–IV',
      summary: 'Rangkuman pasal-pasal krusial UUD 1945 mengenai Lembaga Negara, HAM (Pasal 28A–J), dan Warga Negara.',
      required_tier: 'free',
      read_time_minutes: 8,
      tags: ['UUD 1945', 'Amendemen', 'Lembaga Negara'],
      content_markdown: '### Sejarah 4 Kali Amendemen UUD 1945...',
    },
    {
      id: 'mat-tiu-01',
      module_id: 'cpns',
      category: 'TIU',
      title: 'Trik Kilat Aljabar, Persentase & Deret Bilangan HOTS',
      summary: 'Teknik mengerjakan soal numerik kurang dari 40 detik tanpa mencoret kertas panjang lebar.',
      required_tier: 'pro',
      read_time_minutes: 10,
      tags: ['Hitung Cepat', 'Deret Angka', 'Trik Rumus'],
      content_markdown: '### 1. Trik Pola Pecahan Istimewa...',
    },
    {
      id: 'mat-tkp-01',
      module_id: 'cpns',
      category: 'TKP',
      title: 'Mindset Core Values ASN BerAKHLAK (Kunci Skor 5 TKP)',
      summary: 'Metode bedah opsi TKP untuk selalu memilih tindakan paling solutif, etis, dan berintegritas tinggi.',
      required_tier: 'pro',
      read_time_minutes: 9,
      tags: ['TKP Skor 5', 'BerAKHLAK', 'Pelayanan Publik'],
      content_markdown: '### 7 Prinsip ASN BerAKHLAK...',
    },
  ];

  for (const mat of materials) {
    const { error: errMat } = await supabase.from('materials').upsert(mat);
    if (errMat) console.error(`Error material ${mat.id}:`, errMat);
  }

  console.log('✅ Seeding selesai dengan sukses!');
}

seed().catch(console.error);
