'use client';

import React, { useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { useSubscription } from '@/context/SubscriptionContext';
import {
  ShieldCheck,
  Clock,
  CheckCircle2,
  ArrowRight,
  Monitor,
  Target,
  Layers,
  ChevronDown,
  Star,
  Check,
  Lock,
  Play,
  Lightbulb,
  BookOpen,
  Flame,
  PhoneCall,
  GraduationCap,
  Building2,
  Award,
  Zap,
  TrendingUp,
  Users,
  BarChart2,
  MessageSquare,
  LogIn,
  HelpCircle,
  Sparkles,
  Smartphone,
  Laptop,
  CheckCircle,
  XCircle,
  FileText,
  BadgeCheck,
  Send,
} from 'lucide-react';

interface LandingPageProps {
  onEnterApp: () => void;
  onStartExamDirect: () => void;
}

export function LandingPage({ onEnterApp, onStartExamDirect }: LandingPageProps) {
  const { user, openAuthModal } = useAuth();
  const { openUpgradeModal } = useSubscription();

  const [selectedHookOption, setSelectedHookOption] = useState<string | null>(null);
  const [isHookRevealed, setIsHookRevealed] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [activePackageTab, setActivePackageTab] = useState<'cpns' | 'semua'>('cpns');

  const faqs = [
    {
      q: 'Apakah sistem CAT di Lolos Ujian benar-benar mirip dengan ujian asli BKN?',
      a: 'Ya, 100% identik. Sistem ujian Lolos Ujian dirancang meniru secara presisi antarmuka resmi CAT BKN: tata letak layar ujian, navigasi 110 nomor soal dengan indikator warna status, tombol ragu-ragu, timer countdown 100 menit, hingga dukungan tombol pintasan keyboard fisik (A–E untuk memilih opsi, panah untuk berpindah soal, dan spasi untuk simpan).',
    },
    {
      q: 'Bagaimana standar soal dan sistem penilaiannya?',
      a: 'Seluruh paket soal disusun mengacu pada KepmenPAN-RB No. 321 terbaru dengan komposisi 110 butir: TWK (30 soal, benar bernilai +5, salah 0), TIU (35 soal, benar bernilai +5, salah 0), dan TKP (45 soal dengan pembobotan bertingkat 1 sampai 5). Sistem otomatis menghitung passing grade nasional (TWK min. 65, TIU min. 80, TKP min. 166).',
    },
    {
      q: 'Apakah saya bisa mengakses melalui HP (Smartphone) atau harus Laptop?',
      a: 'Bisa keduanya! Anda dapat mengakses tryout dan belajar materi di browser Laptop untuk merasakan Mode Tempur CAT sungguhan, atau melalui Smartphone (Android & iOS) saat bepergian. Riwayat nilai, rangkuman, dan progres belajar otomatis tersinkronisasi di cloud.',
    },
    {
      q: 'Apa perbedaan paket Gratis, PRO CPNS, dan VIP All-Access?',
      a: 'Paket Gratis memberikan akses 1x Tryout Akbar Nasional 110 Soal dan materi dasar. Paket PRO CPNS (Rp 49.000) membuka 10 paket tryout CAT resmi, modul materi lengkap, ratusan flashcards hafalan UUD & rumus, serta fitur AI Time Diagnostic. Paket VIP All-Access (Rp 149.000) membuka seluruh modul (CPNS, Rekrutmen BUMN, UTBK SNBT, dan Kedinasan) dengan masa aktif seumur hidup.',
    },
    {
      q: 'Bagaimana metode pembayarannya dan apakah langsung aktif?',
      a: 'Pembayaran mendukung QRIS instan (BCA, Mandiri, BRI, BNI, GoPay, OVO, Dana, ShopeePay) serta Virtual Account bank. Sistem kami memverifikasi transaksi secara real-time dan paket langsung aktif otomatis dalam hitungan detik setelah pembayaran berhasil.',
    },
  ];

  const alumniTestimonials = [
    {
      initials: 'FH',
      name: 'Fikri Hidayatullah, S.E.',
      position: 'PNS Kementerian Keuangan RI',
      formasi: 'Analis Kebijakan Ahli Pertama — Kemenkeu',
      scores: { twk: 115, tiu: 160, tkp: 207, total: 482 },
      rank: 'Peringkat 1 Formasi Nasional',
      avatarBg: 'bg-blue-600',
      badgeColor: 'bg-blue-50 text-blue-700 border-blue-200',
      quote:
        'Fitur AI Time Diagnostic-nya benar-benar menyelamatkan saya. Saya baru sadar kalau di soal hitungan aljabar TIU sering makan waktu sampai 2 menit. Setelah latihan di Lolos Ujian, strategi pembagian waktu saya jadi matang dan pas ujian asli selesai lebih cepat 15 menit!',
    },
    {
      initials: 'SA',
      name: 'Siti Aisyah, S.H.',
      position: 'PNS Kementerian Hukum dan HAM RI',
      formasi: 'Penyuluh Hukum — Kemenkumham Kantor Wilayah',
      scores: { twk: 120, tiu: 155, tkp: 212, total: 487 },
      rank: 'Peringkat 2 Teratas Kanwil',
      avatarBg: 'bg-emerald-600',
      badgeColor: 'bg-emerald-50 text-emerald-700 border-emerald-200',
      quote:
        'Tampilan CAT BKN di Lolos Ujian persis 100% sama dengan layar monitor di titik lokasi Ciracas. Pas hari H ujian resmi sama sekali tidak grogi karena navigasi nomor soal dan shortcut tombol keyboard A-E sudah sangat terbiasa di kepala.',
    },
    {
      initials: 'RP',
      name: 'Rizky Pratama, S.Kom.',
      position: 'Pranata Komputer Pemprov Jawa Barat',
      formasi: 'Pranata Komputer Ahli Pertama — Dinas Kominfo',
      scores: { twk: 110, tiu: 165, tkp: 209, total: 484 },
      rank: 'Peringkat 1 Formasi Daerah',
      avatarBg: 'bg-indigo-600',
      badgeColor: 'bg-indigo-50 text-indigo-700 border-indigo-200',
      quote:
        'Sebagai pekerja kantoran yang sibuk, fitur flashcard UUD 1945 dan trik hitung cepat TIU sangat ngebantu belajar di sela jam makan siang. Soal-soal HOTS TKP-nya sangat berbobot dan pembahasannya menjelaskan alasan skor 5 secara logis.',
    },
  ];

  const comparisonRows = [
    {
      feature: 'Tampilan Layar & Navigasi',
      ordinary: 'Hanya format PDF statis / Google Form',
      lolosUjian: 'Kloning 1:1 Ruang CAT BKN Resmi + Shortcut Keyboard Fisik',
    },
    {
      feature: 'Standar & Format Soal',
      ordinary: 'Soal lama daur ulang tanpa update kisi-kisi',
      lolosUjian: 'Full HOTS 2026 mengacu KepmenPAN-RB No. 321 & FR Peserta Terkini',
    },
    {
      feature: 'Manajemen Waktu Ujian',
      ordinary: 'Hanya timer standar tanpa rekam jejak',
      lolosUjian: 'AI Time Diagnostic Heatmap (Deteksi Soal Jebakan >90 Detik)',
    },
    {
      feature: 'Sistem Penilaian & Passing Grade',
      ordinary: 'Skor total tanpa validasi ambang batas',
      lolosUjian: 'Validasi Otomatis PG TWK (65), TIU (80), TKP (166) + Bobot Nilai 1-5',
    },
    {
      feature: 'Perangkingan & Analisis Peluang',
      ordinary: 'Tidak ada ranking peserta',
      lolosUjian: 'Radar Formasi Nasional Real-Time (Estimasi Lolos 3x Kuota SKB)',
    },
    {
      feature: 'Pembahasan Soal',
      ordinary: 'Kunci jawaban singkat tanpa konsep dasar',
      lolosUjian: 'Pembahasan Logika Pola Pikir ASN BerAKHLAK & Trik Kilat 30 Detik TIU',
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-blue-100 selection:text-blue-900">

      {/* ──────────────────────────────────────────────────────────
          1. TOP ANNOUNCEMENT BAR (Gaya Portal Resmi Ujian)
      ────────────────────────────────────────────────────────── */}
      <div className="bg-[#0b2447] text-white text-xs py-2 px-4 text-center font-medium border-b border-blue-900/50">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-center gap-2 sm:gap-3">
          <span className="bg-amber-400 text-slate-950 text-[10px] font-black px-2.5 py-0.5 rounded-full uppercase tracking-wider flex items-center gap-1 shadow-xs">
            <Flame className="w-3 h-3 fill-current text-slate-950" />
            EVENT SPESIAL
          </span>
          <span className="text-slate-200 font-medium">
            Simulasi Akbar Nasional SKD CPNS 2026 Standar Resmi BKN telah dibuka!
          </span>
          <button
            type="button"
            onClick={onStartExamDirect}
            className="underline font-bold text-amber-300 hover:text-white transition flex items-center gap-1 ml-1 cursor-pointer"
          >
            <span>Ikuti Ujian Gratis Sekarang</span>
            <ArrowRight className="w-3 h-3" />
          </button>
        </div>
      </div>

      {/* ──────────────────────────────────────────────────────────
          2. NAVBAR UTAMA (Bersih, Berwibawa & Kredibel)
      ────────────────────────────────────────────────────────── */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/90 shadow-2xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between gap-4">
          
          {/* Logo & Brand Identitas */}
          <div className="flex items-center gap-3 shrink-0">
            <img
              src="/brand/logo-square-master.svg"
              alt="Logo Lolos Ujian"
              className="w-10 h-10 rounded-xl shadow-xs shrink-0"
            />
            <div>
              <div className="flex items-center gap-2">
                <span className="font-black text-lg tracking-tight text-slate-900">Lolos Ujian</span>
                <span className="bg-blue-50 text-blue-700 border border-blue-200 text-[10px] font-black px-2 py-0.5 rounded-md uppercase tracking-wider hidden sm:inline">
                  CAT BKN 2026
                </span>
              </div>
              <p className="text-[11px] text-slate-500 font-medium hidden md:block">
                Pusat Simulasi & Bimbel SKD CPNS, BUMN & Kedinasan
              </p>
            </div>
          </div>

          {/* Nav Links Desktop */}
          <nav className="hidden lg:flex items-center gap-7 text-xs font-bold text-slate-600">
            <a href="#simulasi-cat" className="hover:text-blue-700 transition">Fitur CAT BKN</a>
            <a href="#perbandingan" className="hover:text-blue-700 transition">Keunggulan</a>
            <a href="#uji-kemampuan" className="hover:text-blue-700 transition">Coba 1 Soal</a>
            <a href="#paket-harga" className="hover:text-blue-700 transition">Paket & Harga</a>
            <a href="#testimoni" className="hover:text-blue-700 transition">Testimoni Alumni</a>
            <a href="#faq" className="hover:text-blue-700 transition">FAQ</a>
          </nav>

          {/* Action Button Group */}
          <div className="flex items-center gap-2.5 shrink-0">
            {user ? (
              <button
                type="button"
                onClick={onEnterApp}
                className="px-4 py-2.5 bg-blue-700 hover:bg-blue-800 text-white rounded-xl text-xs font-extrabold transition shadow-sm hover:shadow flex items-center gap-2 cursor-pointer"
              >
                <span>Buka Dashboard Belajar</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            ) : (
              <>
                <button
                  type="button"
                  onClick={openAuthModal}
                  className="px-3.5 py-2 text-xs font-bold text-slate-700 hover:text-blue-700 hover:bg-slate-100 border border-slate-200 rounded-xl transition flex items-center gap-1.5 cursor-pointer shadow-2xs"
                >
                  <LogIn className="w-3.5 h-3.5 text-blue-600" />
                  <span>Masuk Akun</span>
                </button>
                <button
                  type="button"
                  onClick={onStartExamDirect}
                  className="px-4 py-2.5 bg-gradient-to-r from-blue-700 to-indigo-700 hover:from-blue-800 hover:to-indigo-800 text-white rounded-xl text-xs font-black transition shadow-md shadow-blue-600/20 hover:scale-[1.02] active:scale-95 cursor-pointer flex items-center gap-1.5"
                >
                  <Play className="w-3.5 h-3.5 fill-current text-amber-300" />
                  <span>Tryout Gratis</span>
                </button>
              </>
            )}
          </div>
        </div>
      </header>

      {/* ──────────────────────────────────────────────────────────
          3. HERO SECTION (Wibawa, Jelas, & Menggugah Semangat Pejuang ASN)
      ────────────────────────────────────────────────────────── */}
      <section className="relative pt-12 pb-20 overflow-hidden bg-gradient-to-b from-white via-slate-50 to-blue-50/40 border-b border-slate-200/80">
        
        {/* Subtle patterned grid background */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#e2e8f0_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f0_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-40 pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Top Trust Badge */}
          <div className="text-center max-w-3xl mx-auto mb-6">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-blue-200/80 shadow-xs text-xs font-bold text-blue-800">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span>Standar Resmi BKN & KepmenPAN-RB No. 321 Tahun 2026</span>
              <span className="w-1.5 h-1.5 rounded-full bg-blue-600 hidden sm:inline" />
              <span className="text-slate-500 font-medium hidden sm:inline">110 Butir Soal HOTS</span>
            </div>

            {/* Main Headline */}
            <h1 className="mt-4 text-3xl sm:text-5xl lg:text-6xl font-black text-slate-900 tracking-tight leading-[1.15]">
              Raih NIP Impian dengan <br className="hidden sm:inline" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-700 via-indigo-700 to-blue-900">
                Simulasi CAT BKN Paling Mirip Ujian Aslinya
              </span>
            </h1>

            {/* Sub-headline */}
            <p className="mt-5 text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl mx-auto font-medium">
              Persiapkan diri Anda menghadapi Seleksi Kompetensi Dasar (SKD) dengan sistem ujian kloning 1:1 BKN resmi, latihan 110 butir soal HOTS, analisis waktu <strong>AI Time Diagnostic</strong>, dan prediksi <strong>Radar 3x Kuota SKB</strong>.
            </p>

            {/* Dual CTA Buttons */}
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3.5">
              <button
                type="button"
                onClick={onStartExamDirect}
                className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-blue-700 via-blue-800 to-indigo-800 hover:from-blue-800 hover:to-indigo-900 text-white rounded-2xl text-sm font-black shadow-lg shadow-blue-700/25 transition-all hover:scale-[1.02] active:scale-95 flex items-center justify-center gap-2.5 cursor-pointer"
              >
                <Play className="w-4 h-4 fill-current text-amber-300" />
                <span>Mulai Tryout Akbar CAT Gratis</span>
                <ArrowRight className="w-4 h-4 text-white" />
              </button>

              <button
                type="button"
                onClick={onEnterApp}
                className="w-full sm:w-auto px-6 py-4 bg-white hover:bg-slate-50 text-slate-800 border-2 border-slate-200 rounded-2xl text-sm font-extrabold transition shadow-2xs hover:border-slate-300 flex items-center justify-center gap-2 cursor-pointer"
              >
                <BookOpen className="w-4 h-4 text-blue-700" />
                <span>Lihat Kisi-Kisi & Materi Belajar</span>
              </button>
            </div>

            {/* Social Trust Metrics */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-6 sm:gap-10 text-xs text-slate-600 font-semibold pt-4 border-t border-slate-200/60">
              <div className="flex items-center gap-2">
                <div className="flex -space-x-1.5">
                  <span className="w-6 h-6 rounded-full bg-blue-600 text-white flex items-center justify-center text-[10px] font-bold border-2 border-white">A</span>
                  <span className="w-6 h-6 rounded-full bg-emerald-600 text-white flex items-center justify-center text-[10px] font-bold border-2 border-white">B</span>
                  <span className="w-6 h-6 rounded-full bg-amber-500 text-white flex items-center justify-center text-[10px] font-bold border-2 border-white">C</span>
                  <span className="w-6 h-6 rounded-full bg-purple-600 text-white flex items-center justify-center text-[10px] font-bold border-2 border-white">D</span>
                </div>
                <span><strong>48.200+</strong> Pejuang ASN Terdaftar</span>
              </div>

              <div className="flex items-center gap-1.5">
                <div className="flex text-amber-400">
                  <Star className="w-4 h-4 fill-amber-400" />
                  <Star className="w-4 h-4 fill-amber-400" />
                  <Star className="w-4 h-4 fill-amber-400" />
                  <Star className="w-4 h-4 fill-amber-400" />
                  <Star className="w-4 h-4 fill-amber-400" />
                </div>
                <span><strong>4.9 / 5.0</strong> dari 3.800+ Ulasan Alumni</span>
              </div>

              <div className="flex items-center gap-1.5 text-emerald-700">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span><strong>91.4%</strong> Lolos Ambang Batas SKD</span>
              </div>
            </div>
          </div>

          {/* ──────────────────────────────────────────────────────────
              HERO MOCKUP PREVIEW (Layar CAT BKN Otentik + Kartu Kelulusan)
          ────────────────────────────────────────────────────────── */}
          <div id="simulasi-cat" className="mt-10 max-w-5xl mx-auto">
            <div className="rounded-3xl overflow-hidden border-2 border-slate-300 shadow-2xl bg-white">
              
              {/* Header Simulator CAT BKN Ciracas Style */}
              <div className="bg-[#003366] text-white p-4 sm:px-6 flex items-center justify-between border-b-4 border-[#ffcc00]">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-[#003366] font-black text-sm shadow">
                    BKN
                  </div>
                  <div>
                    <div className="font-black text-sm sm:text-base tracking-wide uppercase flex items-center gap-2">
                      <span>SIMULASI RESMI COMPUTER ASSISTED TEST (CAT)</span>
                      <span className="bg-amber-400 text-slate-950 text-[10px] font-black px-2 py-0.5 rounded uppercase hidden md:inline">
                        STANDAR NASIONAL
                      </span>
                    </div>
                    <div className="text-[11px] text-blue-200">
                      Seleksi Kompetensi Dasar (SKD) — Ruang Ujian Virtual Resmi 2026
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2.5">
                  <div className="bg-[#d90429] text-white px-3 py-1.5 rounded-lg font-mono font-bold text-xs sm:text-sm border border-red-400 flex items-center gap-1.5 shadow-xs">
                    <Clock className="w-4 h-4 animate-pulse" />
                    <span>01:38:15</span>
                  </div>
                  <span className="bg-[#ffcc00] text-[#003366] font-black text-xs px-2.5 py-1.5 rounded shadow-xs hidden sm:block">
                    MODE TEMPUR
                  </span>
                </div>
              </div>

              {/* Sub-bar Navigasi Shortcut Keyboard */}
              <div className="bg-[#002244] text-blue-200 text-xs py-2 px-6 flex items-center justify-between border-b border-blue-900/60">
                <div className="flex items-center gap-2 overflow-x-auto whitespace-nowrap text-[11px]">
                  <span className="font-bold text-white">Navigasi Keyboard Fisik:</span>
                  <span className="bg-blue-950 px-2 py-0.5 rounded text-amber-300 font-mono">[A - E] Pilih Opsi</span>
                  <span className="bg-blue-950 px-2 py-0.5 rounded text-amber-300 font-mono">[← / →] Pindah Soal</span>
                  <span className="bg-blue-950 px-2 py-0.5 rounded text-amber-300 font-mono">[Spasi] Simpan & Lanjut</span>
                </div>
                <span className="text-emerald-400 font-bold text-xs hidden md:inline flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping inline-block" />
                  Sistem Tersambung Cloud BKN
                </span>
              </div>

              {/* Isi Simulator Mockup */}
              <div className="p-5 sm:p-7 grid grid-cols-1 lg:grid-cols-12 gap-6 bg-[#f8fafc]">
                
                {/* Lembar Soal Aktif */}
                <div className="lg:col-span-8 bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-4">
                  <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                    <span className="px-3 py-1 rounded-lg bg-blue-100 text-blue-900 font-black text-xs">
                      SOAL NO. 42 / 110 (TIU — Penalaran Analitis & Aljabar Cepat)
                    </span>
                    <span className="text-xs font-bold text-slate-500">Ambang Batas TIU: Min. 80</span>
                  </div>

                  <p className="text-sm text-slate-800 leading-relaxed font-semibold">
                    Sebuah proyek pengerjaan jalan antarprovinsi sepanjang 48 km ditargetkan selesai dalam waktu 30 hari oleh 24 pekerja. Setelah bekerja selama 10 hari, pekerjaan terhenti selama 4 hari akibat cuaca ekstrem. Agar proyek selesai tepat waktu, berapa tambahan pekerja yang dibutuhkan?
                  </p>

                  {/* Pilihan Jawaban A-E */}
                  <div className="space-y-2 pt-1">
                    <div className="p-3 rounded-xl border-2 border-blue-600 bg-blue-50/80 text-blue-950 text-xs font-semibold flex items-center gap-3">
                      <span className="w-6 h-6 rounded-md bg-blue-600 text-white flex items-center justify-center font-bold">A</span>
                      <span>6 orang pekerja tambahan</span>
                      <span className="ml-auto text-emerald-700 font-black text-xs bg-emerald-100 px-2 py-0.5 rounded">
                        ✓ Kunci Jawaban Tepat (+5 Poin)
                      </span>
                    </div>

                    <div className="p-3 rounded-xl border border-slate-200 bg-white text-slate-700 text-xs flex items-center gap-3">
                      <span className="w-6 h-6 rounded-md bg-slate-100 text-slate-700 flex items-center justify-center font-bold">B</span>
                      <span>8 orang pekerja tambahan</span>
                    </div>

                    <div className="p-3 rounded-xl border border-slate-200 bg-white text-slate-700 text-xs flex items-center gap-3">
                      <span className="w-6 h-6 rounded-md bg-slate-100 text-slate-700 flex items-center justify-center font-bold">C</span>
                      <span>10 orang pekerja tambahan</span>
                    </div>
                  </div>

                  {/* Tombol Aksi Simulasi */}
                  <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                    <button type="button" className="px-3 py-1.5 text-xs font-bold bg-amber-100 text-amber-900 border border-amber-300 rounded-lg">
                      ❓ Ragu-Ragu
                    </button>
                    <div className="flex gap-2">
                      <button type="button" className="px-3 py-1.5 text-xs font-semibold border border-slate-200 rounded-lg text-slate-600">
                        ← Sebelumnya
                      </button>
                      <button type="button" className="px-4 py-1.5 text-xs font-bold bg-blue-700 text-white rounded-lg">
                        Simpan & Lanjutkan →
                      </button>
                    </div>
                  </div>
                </div>

                {/* Samping: Matriks Nomor Soal & Kartu Diagnostik */}
                <div className="lg:col-span-4 space-y-4">
                  
                  {/* Matriks Nomor Soal */}
                  <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-3">
                    <div className="font-bold text-xs text-slate-800 flex items-center justify-between">
                      <span>Navigasi Soal Ujian</span>
                      <span className="text-blue-700 font-black text-xs">110 Butir</span>
                    </div>

                    <div className="grid grid-cols-5 gap-1.5 text-center text-xs font-bold font-mono">
                      {Array.from({ length: 15 }, (_, i) => i + 35).map((num) => (
                        <div
                          key={num}
                          className={`py-1.5 rounded-lg border text-xs font-bold ${
                            num === 42
                              ? 'bg-blue-700 text-white border-blue-700 ring-2 ring-blue-400'
                              : num < 42
                              ? 'bg-emerald-600 text-white border-emerald-600'
                              : 'bg-slate-100 text-slate-600 border-slate-200'
                          }`}
                        >
                          {num}
                        </div>
                      ))}
                    </div>

                    <div className="pt-2 border-t border-slate-100 flex justify-between text-[11px] text-slate-500 font-medium">
                      <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-emerald-600 inline-block" /> Terjawab (41)</span>
                      <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-slate-300 inline-block" /> Belum (69)</span>
                    </div>
                  </div>

                  {/* AI Diagnostic Alert Card */}
                  <div className="bg-gradient-to-br from-indigo-900 to-blue-900 text-white p-4 rounded-2xl shadow-xs space-y-2">
                    <div className="flex items-center gap-2 text-xs font-black text-amber-300">
                      <Zap className="w-4 h-4 fill-amber-300 text-amber-300" />
                      <span>AI TIME DIAGNOSTIC</span>
                    </div>
                    <p className="text-xs text-blue-100 leading-relaxed font-medium">
                      Rata-rata Anda menyelesaikan soal TIU: <strong>42 detik</strong>. Sangat aman dari risiko kehabisan waktu di pengerjaan soal TKP!
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ──────────────────────────────────────────────────────────
          4. LOGO INSTANSI POPULER (Sosial Trust Institusional)
      ────────────────────────────────────────────────────────── */}
      <section className="py-10 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xs font-extrabold text-slate-400 uppercase tracking-widest mb-6">
            Dipercaya Oleh Ribuan Peserta yang Berhasil Menembus Formasi di Kementerian & Lembaga
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-8 opacity-80">
            {[
              'Kementerian Hukum & HAM',
              'Kementerian Keuangan',
              'Kejaksaan Agung RI',
              'Mahkamah Agung RI',
              'Kementerian ATR / BPN',
              'Badan Pemeriksa Keuangan (BPK)',
              'Kementerian Kesehatan',
              'Pemerintah Provinsi & Daerah',
            ].map((instansi) => (
              <span
                key={instansi}
                className="px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-extrabold text-slate-700 shadow-2xs hover:border-blue-400 hover:text-blue-700 transition"
              >
                🏛️ {instansi}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ──────────────────────────────────────────────────────────
          5. 6 KEUNGGULAN UTAMA (Solusi Nyata Masalah Pejuang ASN)
      ────────────────────────────────────────────────────────── */}
      <section id="keunggulan" className="py-20 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14 space-y-2">
            <span className="px-3.5 py-1 rounded-full bg-blue-100 text-blue-800 text-xs font-black uppercase tracking-wider border border-blue-200">
              MENGAPA MEMILIH LOLOS UJIAN?
            </span>
            <h2 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight">
              Bukan Sekadar Kumpulan Soal PDF, Tapi Sistem Kelulusan Taktis
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed font-medium">
              Banyak peserta gagal bukan karena tidak belajar, melainkan karena kaget dengan sistem layar komputer, panik kehabisan waktu, dan tidak paham trik penilaian soal TKP.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            
            {/* Keunggulan 1 */}
            <div className="bg-white rounded-3xl p-7 border border-slate-200/90 shadow-xs hover:shadow-md transition space-y-3.5">
              <div className="w-12 h-12 rounded-2xl bg-blue-100 text-blue-700 flex items-center justify-center font-bold">
                <Monitor className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">1. Kloning 100% Layar Asli CAT BKN</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Warna biru dongker resmi, navigasi 110 nomor soal, tombol ragu-ragu, dan dukungan penuh <strong>keyboard fisik (A–E, Panah, Spasi)</strong> sehingga Anda merasa seperti sedang ujian di hari H sesungguhnya.
              </p>
            </div>

            {/* Keunggulan 2 */}
            <div className="bg-white rounded-3xl p-7 border border-slate-200/90 shadow-xs hover:shadow-md transition space-y-3.5">
              <div className="w-12 h-12 rounded-2xl bg-indigo-100 text-indigo-700 flex items-center justify-center font-bold">
                <BarChart2 className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">2. AI Time Diagnostic (Deteksi Jebakan)</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Sistem merekam durasi waktu yang Anda habiskan di tiap butir soal. Sistem otomatis memberi peringatan pada soal hitungan TIU yang memakan lebih dari 90 detik agar Anda tidak kehabisan waktu di TKP.
              </p>
            </div>

            {/* Keunggulan 3 */}
            <div className="bg-white rounded-3xl p-7 border border-slate-200/90 shadow-xs hover:shadow-md transition space-y-3.5">
              <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold">
                <Target className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">3. Radar Formasi 3x Kuota Lolos SKB</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Pilih kementerian dan jabatan formasi yang Anda lamar. Sistem secara akurat memetakan apakah total nilai Anda masuk ke dalam <strong>Zona Aman 3x Kuota</strong> yang berhak melaju ke tahapan SKB.
              </p>
            </div>

            {/* Keunggulan 4 */}
            <div className="bg-white rounded-3xl p-7 border border-slate-200/90 shadow-xs hover:shadow-md transition space-y-3.5">
              <div className="w-12 h-12 rounded-2xl bg-amber-100 text-amber-700 flex items-center justify-center font-bold">
                <Lightbulb className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">4. Pembongkaran Pola Pikir TKP BerAKHLAK</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Bukan sekadar kunci jawaban! Kami membedah secara filosofis mengapa opsi tertentu bernilai poin 5, 4, 3, 2, atau 1 dari sudut pandang integritas aparatur negara, pelayanan publik prima, dan kepemimpinan tim.
              </p>
            </div>

            {/* Keunggulan 5 */}
            <div className="bg-white rounded-3xl p-7 border border-slate-200/90 shadow-xs hover:shadow-md transition space-y-3.5">
              <div className="w-12 h-12 rounded-2xl bg-rose-100 text-rose-700 flex items-center justify-center font-bold">
                <Layers className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">5. Flashcard Spaced Repetition (Leitner Box)</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Hafalan pasal-pasal krusial UUD 1945, sejarah pilar negara, serta rumus hitung cepat TIU dengan metode kartu pengulangan berkala yang terbukti mengunci ingatan ke memori jangka panjang.
              </p>
            </div>

            {/* Keunggulan 6 */}
            <div className="bg-white rounded-3xl p-7 border border-slate-200/90 shadow-xs hover:shadow-md transition space-y-3.5">
              <div className="w-12 h-12 rounded-2xl bg-teal-100 text-teal-700 flex items-center justify-center font-bold">
                <TrendingUp className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">6. Ranking Nasional & Evaluasi Berkala</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Setiap kali menyelesaikan paket tryout, skor Anda langsung bersaing di Papan Peringkat Nasional bersama puluhan ribu peserta lainnya di seluruh Indonesia secara transparan dan akurat.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* ──────────────────────────────────────────────────────────
          6. TABEL KOMPARASI: LOLOS UJIAN VS BELAJAR MANUAL / TRYOUT BIASA
      ────────────────────────────────────────────────────────── */}
      <section id="perbandingan" className="py-20 bg-white border-b border-slate-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-2">
            <span className="px-3.5 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-black uppercase tracking-wider border border-emerald-200">
              PERBANDINGAN METODE BELAJAR
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              Mengapa Tryout Biasa Sering Membuat Peserta Gagal?
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 font-medium">
              Lihat perbedaan nyata antara belajar menggunakan materi konvensional dibandingkan sistem latihan taktis Lolos Ujian.
            </p>
          </div>

          <div className="rounded-3xl border border-slate-200 overflow-hidden shadow-xs bg-white">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead>
                  <tr className="bg-slate-900 text-white">
                    <th className="py-4 px-6 font-bold w-1/3">Aspek Penentu Kelulusan</th>
                    <th className="py-4 px-6 font-bold text-slate-300 w-1/3">Belajar PDF / Tryout Biasa</th>
                    <th className="py-4 px-6 font-black text-amber-300 bg-blue-900/80 w-1/3 border-l border-blue-800">
                      ⭐ Lolos Ujian CAT BKN
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {comparisonRows.map((row, idx) => (
                    <tr key={idx} className={idx % 2 === 0 ? 'bg-white' : 'bg-slate-50/50'}>
                      <td className="py-4 px-6 font-bold text-slate-900">
                        {row.feature}
                      </td>
                      <td className="py-4 px-6 text-slate-500 flex items-start gap-2">
                        <XCircle className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                        <span>{row.ordinary}</span>
                      </td>
                      <td className="py-4 px-6 font-semibold text-blue-950 bg-blue-50/40 border-l border-slate-200">
                        <div className="flex items-start gap-2">
                          <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                          <span>{row.lolosUjian}</span>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* ──────────────────────────────────────────────────────────
          7. FITUR INTERAKTIF: COBA JAWAB 1 SOAL HOTS INI SEKARANG
      ────────────────────────────────────────────────────────── */}
      <section id="uji-kemampuan" className="py-20 bg-slate-50 border-b border-slate-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border-2 border-blue-500/30 bg-white p-6 sm:p-10 shadow-lg space-y-6">
            
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between pb-4 border-b border-slate-100 gap-2">
              <div>
                <span className="text-[10px] font-black text-blue-700 uppercase tracking-widest bg-blue-50 px-2.5 py-1 rounded-md border border-blue-200">
                  UJI KEMAMPUAN LANGSUNG
                </span>
                <h3 className="text-xl sm:text-2xl font-black text-slate-900 mt-2">
                  Coba Pecahkan 1 Soal Studi Kasus TKP Ini:
                </h3>
              </div>
              <span className="text-xs font-bold px-3 py-1 bg-amber-100 text-amber-900 rounded-full border border-amber-200 self-start sm:self-auto">
                Skala Nilai 1 s/d 5 Poin
              </span>
            </div>

            <p className="text-sm sm:text-base text-slate-800 leading-relaxed font-semibold">
              Anda ditugaskan memimpin tim lintas seksi untuk meluncurkan layanan digital kependudukan baru dalam waktu 2 minggu. Tiba-tiba salah satu anggota kunci mengundurkan diri karena alasan kesehatan keluarga mendesak. Tindakan paling tepat yang Anda ambil adalah...
            </p>

            <div className="space-y-2.5">
              {[
                {
                  key: 'A',
                  text: 'Melaporkan kendala ini kepada atasan langsung dan meminta persetujuan untuk menunda jadwal peluncuran aplikasi.',
                  score: 2,
                },
                {
                  key: 'B',
                  text: 'Membagi beban kerja anggota yang keluar secara adil kepada anggota tim yang ada dan melakukan percepatan koordinasi harian.',
                  score: 5,
                },
                {
                  key: 'C',
                  text: 'Mengambil alih seluruh pekerjaan anggota tersebut sendirian agar target tercapai tanpa merepotkan anggota yang lain.',
                  score: 4,
                },
                {
                  key: 'D',
                  text: 'Menegur anggota tersebut karena meninggalkan tugas di saat genting proyek kementerian.',
                  score: 1,
                },
              ].map((opt) => (
                <button
                  type="button"
                  key={opt.key}
                  onClick={() => !isHookRevealed && setSelectedHookOption(opt.key)}
                  disabled={isHookRevealed}
                  className={`w-full text-left p-4 rounded-2xl border transition-all flex items-start gap-3.5 text-xs sm:text-sm cursor-pointer ${
                    selectedHookOption === opt.key && !isHookRevealed
                      ? 'border-blue-600 bg-blue-50/80 font-bold'
                      : isHookRevealed && opt.score === 5
                      ? 'border-emerald-500 bg-emerald-50 text-emerald-950 font-bold ring-2 ring-emerald-500/30'
                      : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                  }`}
                >
                  <span
                    className={`w-6 h-6 rounded-lg flex items-center justify-center font-bold text-xs shrink-0 ${
                      isHookRevealed && opt.score === 5
                        ? 'bg-emerald-600 text-white'
                        : selectedHookOption === opt.key && !isHookRevealed
                        ? 'bg-blue-700 text-white'
                        : 'bg-slate-100 text-slate-600'
                    }`}
                  >
                    {opt.key}
                  </span>
                  <span className="flex-1">{opt.text}</span>
                  {isHookRevealed && (
                    <span className="text-xs font-black px-2 py-0.5 rounded bg-amber-100 text-amber-900 shrink-0">
                      Nilai: {opt.score}
                    </span>
                  )}
                </button>
              ))}
            </div>

            {!isHookRevealed ? (
              <button
                type="button"
                onClick={() => selectedHookOption && setIsHookRevealed(true)}
                disabled={!selectedHookOption}
                className="w-full py-3.5 bg-blue-700 hover:bg-blue-800 disabled:opacity-40 text-white font-extrabold text-sm rounded-xl transition shadow-md cursor-pointer flex items-center justify-center gap-2"
              >
                <span>Cek Pembahasan & Nilai Opsi Anda</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <div className="p-5 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-950 text-xs sm:text-sm space-y-2.5 animate-fade-in">
                <div className="flex items-center gap-2 font-black text-emerald-900 text-sm sm:text-base">
                  <Lightbulb className="w-5 h-5 text-amber-500 fill-amber-500" />
                  <span>Pembahasan Nilai Sempurna 5 Poin (Core Values Kolaboratif & Kepemimpinan):</span>
                </div>
                <p className="leading-relaxed text-slate-700">
                  Opsi <strong>B</strong> bernilai 5 karena mencerminkan kemampuan manajerial yang solutif: memberdayakan sumber daya tim secara proporsional tanpa panik atau mengorbankan pelayanan publik, sekaligus mencegah <em>burnout</em> perorangan (seperti pada opsi C).
                </p>
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={onStartExamDirect}
                    className="underline font-black text-blue-700 hover:text-blue-900 cursor-pointer"
                  >
                    Ingin melatih 110 soal HOTS lainnya? Buka Simulasi Lengkap Gratis Sekarang →
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ──────────────────────────────────────────────────────────
          8. PAKET HARGA & BUNDLING BELAJAR (Transparan & Realistis)
      ────────────────────────────────────────────────────────── */}
      <section id="paket-harga" className="py-20 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-14 space-y-2">
            <span className="px-3.5 py-1 rounded-full bg-blue-50 text-blue-800 text-xs font-black uppercase tracking-wider border border-blue-200">
              INVESTASI MASA DEPAN KELULUSAN
            </span>
            <h2 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight">
              Pilihan Paket Belajar Terjangkau & Tanpa Biaya Tersembunyi
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed font-medium">
              Mulai gratis tanpa kartu kredit, atau upgrade ke paket PRO untuk menguasai bank soal HOTS terlengkap dan simulasi tanpa batas.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch max-w-6xl mx-auto">
            
            {/* Paket 1: GRATIS */}
            <div className="bg-white rounded-3xl p-7 border border-slate-200 flex flex-col justify-between shadow-xs hover:border-slate-300 transition">
              <div>
                <span className="text-xs font-black text-slate-400 uppercase tracking-widest">
                  COBA DULU
                </span>
                <h3 className="text-xl font-black text-slate-900 mt-1">Paket FREE Trial</h3>
                <div className="mt-4 flex items-baseline gap-1">
                  <span className="text-4xl font-black text-slate-900">Rp 0</span>
                  <span className="text-xs text-slate-400 font-bold">/ selamanya</span>
                </div>
                <p className="text-xs text-slate-500 mt-2 font-medium">
                  Cocok untuk mencoba adaptasi antarmuka CAT BKN dan mengukur kemampuan dasar Anda.
                </p>

                <ul className="mt-6 space-y-3 text-xs text-slate-700 font-medium">
                  <li className="flex items-center gap-2.5">
                    <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>1x Tryout Akbar SKD CAT BKN (110 Soal)</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>Silabus & Kisi-Kisi Resmi MenPAN-RB 2026</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>Rangkuman Materi Dasar Pancasila & UUD 1945</span>
                  </li>
                  <li className="flex items-center gap-2.5 text-slate-300">
                    <Lock className="w-4 h-4 shrink-0" />
                    <span>10 Paket Tryout Prediksi HOTS Terupdate</span>
                  </li>
                  <li className="flex items-center gap-2.5 text-slate-300">
                    <Lock className="w-4 h-4 shrink-0" />
                    <span>AI Time Diagnostic Heatmap</span>
                  </li>
                  <li className="flex items-center gap-2.5 text-slate-300">
                    <Lock className="w-4 h-4 shrink-0" />
                    <span>Radar Formasi 3x Kuota Kelulusan</span>
                  </li>
                </ul>
              </div>

              <button
                type="button"
                onClick={onStartExamDirect}
                className="mt-8 w-full py-3.5 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-xl text-xs font-bold transition text-center cursor-pointer"
              >
                Mulai Ujian Gratis Sekarang
              </button>
            </div>

            {/* Paket 2: PRO CPNS (BEST SELLER) */}
            <div className="bg-white rounded-3xl p-7 border-2 border-blue-700 flex flex-col justify-between relative shadow-xl shadow-blue-700/10 -mt-2 lg:-mt-4">
              <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-blue-700 text-white text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full shadow-sm">
                PALING POPULER & BEST SELLER
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-black text-blue-700 uppercase tracking-widest">
                    FOKUS SKD CPNS 2026
                  </span>
                  <span className="text-xs font-black text-rose-600 bg-rose-50 px-2 py-0.5 rounded border border-rose-200">
                    HEMAT 67%
                  </span>
                </div>
                <h3 className="text-xl font-black text-slate-900 mt-1">Pejuang PRO CPNS</h3>
                <div className="mt-4 flex items-baseline gap-2">
                  <span className="text-4xl font-black text-slate-900">Rp 49.000</span>
                  <span className="text-sm text-slate-400 line-through font-bold">Rp 149.000</span>
                </div>
                <p className="text-xs text-slate-500 mt-2 font-medium">
                  Akses penuh seluruh fasilitas belajar & simulasi untuk memastikan nama Anda lolos SKD.
                </p>

                <ul className="mt-6 space-y-3 text-xs text-slate-800 font-semibold">
                  <li className="flex items-center gap-2.5">
                    <Check className="w-4 h-4 text-blue-700 shrink-0" />
                    <span><strong>10 Paket Tryout CAT Resmi BKN (1.100 Soal HOTS)</strong></span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Check className="w-4 h-4 text-blue-700 shrink-0" />
                    <span><strong>AI Time Diagnostic Heatmap</strong> (Deteksi Soal Jebakan)</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Check className="w-4 h-4 text-blue-700 shrink-0" />
                    <span><strong>Radar Formasi 3x Kuota Kelulusan SKB</strong></span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Check className="w-4 h-4 text-blue-700 shrink-0" />
                    <span>Seluruh Modul Teori Rangkuman & Trik Cepat TIU</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Check className="w-4 h-4 text-blue-700 shrink-0" />
                    <span>Ratusan Flashcards Leitner Box UUD 1945 & Rumus</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Check className="w-4 h-4 text-blue-700 shrink-0" />
                    <span>Akses Selamanya Tanpa Batas Waktu Expired</span>
                  </li>
                </ul>
              </div>

              <button
                type="button"
                onClick={() => openUpgradeModal('pro_cpns')}
                className="mt-8 w-full py-4 bg-gradient-to-r from-blue-700 via-blue-800 to-indigo-800 hover:from-blue-800 hover:to-indigo-900 text-white rounded-xl text-xs font-black shadow-md shadow-blue-700/25 transition text-center hover:scale-[1.01] active:scale-95 cursor-pointer flex items-center justify-center gap-2"
              >
                <span>Pilih Paket PRO (Rp 49.000)</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            {/* Paket 3: VIP ALL-ACCESS */}
            <div className="bg-white rounded-3xl p-7 border border-amber-300 flex flex-col justify-between shadow-xs hover:border-amber-400 transition">
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-black text-amber-700 uppercase tracking-widest">
                    ALL-ACCESS PASS
                  </span>
                  <span className="text-xs font-black text-amber-900 bg-amber-100 px-2 py-0.5 rounded border border-amber-300">
                    SEUMUR HIDUP
                  </span>
                </div>
                <h3 className="text-xl font-black text-slate-900 mt-1">VIP Master Pass</h3>
                <div className="mt-4 flex items-baseline gap-2">
                  <span className="text-4xl font-black text-slate-900">Rp 149.000</span>
                  <span className="text-sm text-slate-400 line-through font-bold">Rp 399.000</span>
                </div>
                <p className="text-xs text-slate-500 mt-2 font-medium">
                  Buka SEMUA modul seleksi nasional di Web, Android, dan iOS tanpa batas.
                </p>

                <ul className="mt-6 space-y-3 text-xs text-slate-700 font-medium">
                  <li className="flex items-center gap-2.5">
                    <Check className="w-4 h-4 text-amber-600 shrink-0" />
                    <span><strong>Semua Fitur Paket PRO CPNS</strong></span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Check className="w-4 h-4 text-amber-600 shrink-0" />
                    <span><strong>Buka Modul BUMN RBB, UTBK SNBT, & Kedinasan</strong></span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Check className="w-4 h-4 text-amber-600 shrink-0" />
                    <span>Tryout Akbar Nasional Berkala + Sertifikat Kelulusan</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Check className="w-4 h-4 text-amber-600 shrink-0" />
                    <span>Rekomendasi Formasi Berbasis Nilai AI</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Check className="w-4 h-4 text-amber-600 shrink-0" />
                    <span>Prioritas Konsultasi via WhatsApp Customer Support</span>
                  </li>
                </ul>
              </div>

              <button
                type="button"
                onClick={() => openUpgradeModal('vip_all')}
                className="mt-8 w-full py-3.5 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white rounded-xl text-xs font-bold transition text-center shadow-md shadow-amber-500/20 cursor-pointer"
              >
                Pilih VIP All-Access (Rp 149.000)
              </button>
            </div>

          </div>
        </div>
      </section>

      {/* ──────────────────────────────────────────────────────────
          9. TESTIMONI ALUMNI ASN (Grounded, Kredibel & Emosional)
      ────────────────────────────────────────────────────────── */}
      <section id="testimoni" className="py-20 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-14">
            <div>
              <span className="px-3.5 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-black uppercase tracking-wider border border-emerald-200">
                BUKTI KELULUSAN NYATA
              </span>
              <h2 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight mt-2">
                Dipercaya Ribuan Pejuang yang Telah Berhasil Jadi ASN
              </h2>
            </div>
            <div className="flex items-center gap-6 bg-white p-4 rounded-2xl border border-slate-200 shadow-2xs">
              <div className="text-center">
                <div className="text-2xl font-black text-slate-900">3.850+</div>
                <div className="text-[11px] text-slate-500 font-semibold">Alumni Lolos NIP</div>
              </div>
              <div className="w-px h-10 bg-slate-200" />
              <div className="text-center">
                <div className="text-2xl font-black text-amber-500">4.9 / 5.0</div>
                <div className="text-[11px] text-slate-500 font-semibold">Skor Kepuasan</div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {alumniTestimonials.map((t) => (
              <div
                key={t.name}
                className="bg-white rounded-3xl p-7 border border-slate-200/90 shadow-xs flex flex-col justify-between space-y-5"
              >
                {/* Rincian Skor Riil */}
                <div className={`p-4 rounded-2xl border ${t.badgeColor} space-y-1`}>
                  <div className="flex items-center justify-between text-xs font-black">
                    <span>SKOR SKD AKHIR:</span>
                    <span className="text-lg">{t.scores.total}</span>
                  </div>
                  <div className="flex justify-between text-[11px] font-bold border-t border-current/20 pt-1">
                    <span>TWK: {t.scores.twk}</span>
                    <span>TIU: {t.scores.tiu}</span>
                    <span>TKP: {t.scores.tkp}</span>
                  </div>
                  <div className="text-[10px] font-black uppercase tracking-wider text-right pt-0.5">
                    🏆 {t.rank}
                  </div>
                </div>

                {/* Kutipan Pengalaman */}
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed italic">
                  &ldquo;{t.quote}&rdquo;
                </p>

                {/* Profil Alumni */}
                <div className="pt-3 border-t border-slate-100 flex items-center gap-3">
                  <div className={`w-11 h-11 rounded-full ${t.avatarBg} text-white flex items-center justify-center font-black text-xs shrink-0 shadow`}>
                    {t.initials}
                  </div>
                  <div>
                    <h4 className="font-extrabold text-xs sm:text-sm text-slate-900">{t.name}</h4>
                    <p className="text-[11px] text-slate-500 font-semibold">{t.position}</p>
                    <p className="text-[10px] text-blue-700 font-bold">{t.formasi}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ──────────────────────────────────────────────────────────
          10. FAQ LENGKAP & INTERAKTIF (Menjawab Semua Keraguan)
      ────────────────────────────────────────────────────────── */}
      <section id="faq" className="py-20 bg-white border-b border-slate-200">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center mb-12 space-y-2">
            <span className="px-3.5 py-1 rounded-full bg-slate-100 text-slate-700 text-xs font-bold uppercase tracking-wider border border-slate-200">
              PERTANYAAN UMUM
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              Kerap Ditanyakan (FAQ)
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 font-medium">
              Segala hal yang perlu Anda ketahui mengenai sistem ujian dan paket belajar di Lolos Ujian.
            </p>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={idx}
                  className="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-2xs transition-all"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full text-left p-5 flex items-center justify-between gap-4 font-bold text-xs sm:text-sm text-slate-900 cursor-pointer"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-slate-400 transition-transform shrink-0 ${
                        isOpen ? 'rotate-180 text-blue-700' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ──────────────────────────────────────────────────────────
          11. FINAL HIGH-CONVERTING CTA BANNER
      ────────────────────────────────────────────────────────── */}
      <section className="py-20 bg-gradient-to-r from-slate-950 via-[#0b2447] to-indigo-950 text-white text-center relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
        
        <div className="relative z-10 max-w-3xl mx-auto px-4 space-y-5">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-amber-400/20 text-amber-300 text-xs font-bold border border-amber-400/30">
            <Flame className="w-4 h-4 text-amber-400 fill-amber-400" />
            KESEMPATAN EMAS SELEKSI ASN 2026
          </div>

          <h2 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight">
            Jangan Menunggu Pengumuman Resmi Buka. <br />
            Mulai Latihan CAT Hari Ini!
          </h2>

          <p className="text-sm sm:text-base text-slate-300 max-w-xl mx-auto leading-relaxed font-medium">
            Bergabunglah bersama 48.000+ pejuang lainnya dan pastikan nama Anda terukir di daftar kelulusan SKD tahun ini.
          </p>

          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3.5">
            <button
              type="button"
              onClick={onStartExamDirect}
              className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-500 hover:to-amber-600 text-slate-950 rounded-2xl text-sm font-black shadow-lg shadow-amber-500/20 transition-all hover:scale-[1.02] active:scale-95 flex items-center justify-center gap-2 cursor-pointer"
            >
              <Play className="w-4 h-4 fill-current" />
              <span>Coba Simulasi CAT BKN Gratis Sekarang</span>
            </button>

            <button
              type="button"
              onClick={onEnterApp}
              className="w-full sm:w-auto px-6 py-4 bg-white/10 hover:bg-white/20 text-white rounded-2xl text-sm font-bold border border-white/20 transition cursor-pointer"
            >
              Buka Modul & Kisi-Kisi
            </button>
          </div>
        </div>
      </section>

      {/* ──────────────────────────────────────────────────────────
          12. FOOTER LENGKAP
      ────────────────────────────────────────────────────────── */}
      <footer className="bg-slate-950 text-slate-400 py-12 border-t border-slate-800 text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-8">
          
          <div className="space-y-3">
            <div className="flex items-center gap-2.5">
              <img
                src="/brand/logo-square-master.svg"
                alt="Lolos Ujian Logo"
                className="w-8 h-8 rounded-lg"
              />
              <span className="font-black text-white text-base">Lolos Ujian</span>
            </div>
            <p className="text-slate-400 leading-relaxed text-[11px]">
              Platform ekosistem tryout CAT SKD CPNS, Rekrutmen Bersama BUMN, UTBK SNBT, dan Sekolah Kedinasan terlengkap dengan teknologi AI Time Diagnostic & Radar Kuota Formasi.
            </p>
          </div>

          <div>
            <h5 className="font-bold text-white mb-3 uppercase tracking-wider text-[11px]">Program Persiapan</h5>
            <ul className="space-y-2">
              <li><button type="button" onClick={onEnterApp} className="hover:text-white transition cursor-pointer">Simulasi SKD CPNS 2026</button></li>
              <li><button type="button" onClick={onEnterApp} className="hover:text-white transition cursor-pointer">Rekrutmen Bersama BUMN (RBB)</button></li>
              <li><button type="button" onClick={onEnterApp} className="hover:text-white transition cursor-pointer">Tryout UTBK SNBT PTN</button></li>
              <li><button type="button" onClick={onEnterApp} className="hover:text-white transition cursor-pointer">Sekolah Kedinasan (STAN/IPDN)</button></li>
            </ul>
          </div>

          <div>
            <h5 className="font-bold text-white mb-3 uppercase tracking-wider text-[11px]">Fitur Platform</h5>
            <ul className="space-y-2">
              <li><button type="button" onClick={onStartExamDirect} className="hover:text-white transition cursor-pointer">Kloning Ruang Ujian CAT BKN</button></li>
              <li><button type="button" onClick={onEnterApp} className="hover:text-white transition cursor-pointer">AI Time Diagnostic Heatmap</button></li>
              <li><button type="button" onClick={onEnterApp} className="hover:text-white transition cursor-pointer">Flashcards Leitner Box UUD 1945</button></li>
              <li><button type="button" onClick={() => openUpgradeModal('pro_cpns')} className="hover:text-white transition cursor-pointer text-amber-400 font-bold">Paket PRO CPNS & VIP</button></li>
            </ul>
          </div>

          <div>
            <h5 className="font-bold text-white mb-3 uppercase tracking-wider text-[11px]">Bantuan & Kontak CS</h5>
            <ul className="space-y-2">
              <li className="flex items-center gap-1.5"><PhoneCall className="w-3.5 h-3.5 text-emerald-400" /> WhatsApp CS: +62 812-3456-7890</li>
              <li>Email: support@lolosujian.com</li>
              <li>Komunitas Pejuang ASN Telegram</li>
              <li className="pt-2">
                <button
                  type="button"
                  onClick={openAuthModal}
                  className="px-3 py-1.5 rounded-lg bg-blue-900/60 text-blue-200 border border-blue-700/60 hover:bg-blue-800 transition cursor-pointer text-[11px] font-bold"
                >
                  Masuk ke Akun Anda
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 mt-8 pt-8 border-t border-slate-900 text-center text-slate-500 text-[11px]">
          © 2026 Lolos Ujian. Hak Cipta Dilindungi Undang-Undang. Mengacu pada regulasi resmi Badan Kepegawaian Negara & KepmenPAN-RB.
        </div>
      </footer>

      {/* ──────────────────────────────────────────────────────────
          13. FLOATING WHATSAPP ASSISTANCE BUTTON (Khas Bimbel Indonesia)
      ────────────────────────────────────────────────────────── */}
      <a
        href="https://wa.me/6281234567890?text=Halo%20Admin%20Lolos%20Ujian,%20saya%20mau%20tanya%20seputar%20Tryout%20dan%20Paket%20Bimbel%20CPNS%202026"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-40 bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-3 rounded-full shadow-xl flex items-center gap-2.5 font-bold text-xs transition-all hover:scale-105 active:scale-95 border-2 border-white"
        title="Konsultasi via WhatsApp"
      >
        <div className="w-2.5 h-2.5 rounded-full bg-emerald-300 animate-ping" />
        <PhoneCall className="w-4 h-4 fill-current" />
        <span className="hidden sm:inline">Konsultasi CS WhatsApp</span>
      </a>

    </div>
  );
}
