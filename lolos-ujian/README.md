# 🚀 Lolos Ujian (`lolosujian.com`)

> **Platform Simulasi Ujian CAT CPNS, Kedinasan & Seleksi Nasional Standar Resmi BKN**  
> Mendukung Web (Desktop & Mobile PWA), Android (.aab/.apk), dan iOS (.ipa) via Capacitor.

---

## 🌟 6 Sisi Pembeda Utama (Game-Changers)

1. **Dual Engine Interface**:
   - **Mode Tempur (Desktop BKN Clone)**: Kloning 1:1 layar ruang ujian asli BKN dengan palet warna resmi, timer 100 menit, navigasi 110 nomor soal (TWK 1–30, TIU 31–65, TKP 66–110), penanda ragu-ragu, dan **pintasan keyboard fisik** (`A`–`E` pilih opsi, `Panah` pindah soal, `Spasi` simpan).
   - **Mode Micro-Learning (Mobile-First)**: Kuis kilat 5 soal per sesi dengan umpan balik instan untuk latihan cepat di ponsel.
2. **AI Time-Management Diagnostic**:
   - Heatmap visualisasi waktu per butir soal: Hijau (&lt;45s), Kuning (45–75s), Merah (&gt;90s - *Jebakan Waktu!*).
   - Analisis personal AI mendeteksi soal perhitungan TIU yang menguras waktu dan menyarankan strategi prioritas TKP.
3. **Radar Persaingan Formasi Real-Time (Prediksi 3x Kuota)**:
   - Pilih instansi dan formasi yang dilamar.
   - Sistem memetakan peringkat peserta di antara pelamar lain lengkap dengan garis batas kuota 3x SKB (Zona Hijau vs Zona Merah).
4. **Pembahasan Berbasis Pola Pikir TKP**:
   - Menjabarkan rasionalitas di balik mengapa setiap opsi bernilai 5, 4, 3, 2, atau 1 dari kacamata ASN BerAKHLAK (Integritas, Pelayanan Publik, Jejaring Kerja).
5. **Spaced Repetition Flashcards (Leitner Box)**:
   - Modul hafalan kartu bolak-balik untuk pasal UUD 1945, pilar negara, dan trik cepat aljabar TIU dengan algoritma pengulangan terjadwal.
6. **Resilience & Offline-First**:
   - Seluruh jawaban dan progres waktu tersimpan otomatis di `localStorage`. Ujian tetap aman dan tidak hilang jika peramban ter-refresh atau koneksi terputus.

---

## 🛠️ Stack Teknologi

- **Frontend Framework**: Next.js 16 (App Router), React 19, TypeScript
- **Styling**: Tailwind CSS v4, Lucide React Icons
- **Formula Matematika**: `KaTeX` (ringan, render teks TeX murni tanpa aset gambar berat)
- **Multiplatform Packaging**: PWA Manifest + Capacitor Config (Android & iOS)
- **Efek Visual**: Canvas Confetti

---

## 🚀 Cara Menjalankan

### 1. Mode Pengembangan (Development)
```bash
npm install
npm run dev
```
Buka [http://localhost:3000](http://localhost:3000) di browser Anda.

### 2. Mode Produksi (Production Build)
```bash
npm run build
npm start
```

### 3. Packaging ke Android (Capacitor)
```bash
# Tambahkan platform Android
npx cap add android

# Salin aset web dan buka di Android Studio
npm run build
npx cap copy android
npx cap open android
```

---

## 📁 Struktur Direktori

```
src/
├── app/
│   ├── layout.tsx             # Root layout, metadata & KaTeX CSS
│   ├── page.tsx               # Orchestrator halaman utama
│   └── globals.css            # Styling Tailwind v4
├── components/
│   ├── cat-bkn/
│   │   ├── CatBknScreen.tsx   # Layar Ujian Kloning BKN + Keyboard listener
│   │   ├── ExamResultModal.tsx# Kartu Hasil Skor SKD & Passing Grade
│   │   └── ReviewExplanationModal.tsx # Pembahasan Pola Pikir TKP & KaTeX
│   ├── analytics/
│   │   ├── TimeDiagnosticModal.tsx # Heatmap AI durasi per butir soal
│   │   └── FormationRadarModal.tsx # Radar perankingan formasi 3x kuota
│   ├── micro-learning/
│   │   └── MicroLearningScreen.tsx # Kuis kilat 5 soal mobile-first
│   ├── flashcards/
│   │   └── FlashcardDeck.tsx  # Kartu hafalan spaced repetition
│   └── ui/
│       └── KaTeXRenderer.tsx  # Parser inline & block formula matematika
├── data/
│   ├── mockExam.ts            # Bank 110 butir soal SKD standar resmi
│   ├── mockFormations.ts      # Data instansi, formasi, kuota & leaderboard
│   └── mockFlashcards.ts      # Kartu pasal UUD & trik cepat TIU
├── lib/
│   ├── scoring.ts             # Logika penilaian TWK/TIU/TKP & passing grade
│   └── storage.ts             # Persistence offline local storage
└── types/
    └── exam.ts                # TypeScript interfaces & types
```
