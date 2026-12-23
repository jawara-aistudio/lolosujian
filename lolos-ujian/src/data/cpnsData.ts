export interface SubtestPassingGrade {
  code: string;
  name: string;
  questionCount: number;
  durationMinutes?: number;
  passingGradeGeneral: number;
  maxScore: number;
  scoringRule: string;
  description: string;
  subtopics: string[];
}

export interface CpnsMaterialTopic {
  id: string;
  title: string;
  category: 'TWK' | 'TIU' | 'TKP';
  summary: string;
  requiredTier: 'free' | 'pro' | 'vip';
  readTimeMinutes: number;
  contentMarkdown: string;
  tags: string[];
}

export interface CpnsPracticeQuestion {
  id: number;
  subtest: 'TWK' | 'TIU' | 'TKP';
  topic: string;
  requiredTier: 'free' | 'pro' | 'vip';
  question: string;
  options: { key: string; text: string; score?: number }[];
  correctAnswer: string;
  explanation: string;
  tips: string;
}

export interface CpnsExamPackage {
  id: string;
  title: string;
  subtitle: string;
  totalQuestions: number;
  durationMinutes: number;
  difficulty: 'Mudah' | 'Standar BKN' | 'HOTS Tinggi';
  requiredTier: 'free' | 'pro' | 'vip';
  totalParticipants: number;
  passingRate: string;
  badge: string;
}

export const CPNS_PASSING_GRADES: SubtestPassingGrade[] = [
  {
    code: 'TWK',
    name: 'Tes Wawasan Kebangsaan',
    questionCount: 30,
    passingGradeGeneral: 65,
    maxScore: 150,
    scoringRule: 'Benar = +5, Salah/Kosong = 0',
    description: 'Menilai penguasaan pengetahuan dan kemampuan mengimplementasikan nasionalisme, integritas, bela negara, pilar negara, dan bahasa Indonesia.',
    subtopics: [
      'Nasionalisme (Kepentingan nasional di atas kepentingan pribadi/golongan)',
      'Integritas (Kejujuran, ketangguhan, komitmen etika publik)',
      'Bela Negara (Peran aktif mempertahankan eksistensi bangsa)',
      'Pilar Negara (Pancasila, UUD 1945, NKRI, Bhinneka Tunggal Ika)',
      'Bahasa Indonesia (PUEBI, kalimat efektif, ide pokok paragraf)',
    ],
  },
  {
    code: 'TIU',
    name: 'Tes Inteligensia Umum',
    questionCount: 35,
    passingGradeGeneral: 80,
    maxScore: 175,
    scoringRule: 'Benar = +5, Salah/Kosong = 0',
    description: 'Menilai kemampuan verbal, numerik, dan figural dalam memecahkan masalah secara logis dan analitis.',
    subtopics: [
      'Kemampuan Verbal: Analogi kata, Silogisme (penarikan kesimpulan logis), Soal Analitis',
      'Kemampuan Numerik: Berhitung cepat, Deret angka, Perbandingan kuantitatif, Soal cerita aljabar',
      'Kemampuan Figural: Analogi gambar, Ketidaksamaan pola, Serial kelanjutan gambar',
    ],
  },
  {
    code: 'TKP',
    name: 'Tes Karakteristik Pribadi',
    questionCount: 45,
    passingGradeGeneral: 166,
    maxScore: 225,
    scoringRule: 'Skala bertingkat 1 s/d 5 (Kosong = 0)',
    description: 'Menilai kepribadian, integritas emosional, dan kesiapan perilaku sesuai standar Core Values ASN BerAKHLAK.',
    subtopics: [
      'Pelayanan Publik (Keramahan, ketepatan, mengutamakan kepuasan masyarakat)',
      'Jejaring Kerja (Kolaborasi lintas divisi, komunikasi positif)',
      'Sosial Budaya (Toleransi tinggi, adaptasi keberagaman suku/agama)',
      'Teknologi Informasi & Komunikasi (Pemanfaatan digitalisasi pelayanan)',
      'Profesionalisme (Fokus target, objektivitas, kedisiplinan kerja)',
      'Anti Radikalisme (Komitmen setia pada Pancasila dan kedaulatan NKRI)',
    ],
  },
];

export const CPNS_KISI_KISI_SUMMARY = {
  totalQuestions: 110,
  durationMinutes: 100,
  maxCumulativeScore: 550,
  passingGradeTotalMinimum: 311, // 65 + 80 + 166
  specialCategories: [
    { category: 'Formasi Umum', twk: 65, tiu: 80, tkp: 166, total: 311 },
    { category: 'Lulusan Terbaik (Cumlaude)', twk: '-', tiu: 85, tkp: '-', total: 311 },
    { category: 'Penyandang Disabilitas', twk: '-', tiu: 60, tkp: '-', total: 286 },
    { category: 'Putra/Putri Papua & Daerah Tertinggal', twk: '-', tiu: 60, tkp: '-', total: 286 },
  ],
  strategicTimeManagement: [
    { phase: 'Menit 00 - 35 (35 Menit)', task: 'Kerjakan TKP (Soal No. 66–110)', note: 'Bobot nilai pasti ada (1-5). Jangan sampai ada yang kosong.' },
    { phase: 'Menit 35 - 60 (25 Menit)', task: 'Kerjakan TWK (Soal No. 01–30)', note: 'Soal hafalan & pemahaman teks. Jawaban cepat atau lewati jika ragu.' },
    { phase: 'Menit 60 - 95 (35 Menit)', task: 'Kerjakan TIU (Soal No. 31–65)', note: 'Kerjakan verbal & figural dahulu, hitungan deret di akhir.' },
    { phase: 'Menit 95 - 100 (5 Menit)', task: 'Review Soal Kuning / Ragu-ragu', note: 'Pastikan seluruh 110 nomor terisi jawaban (tidak ada nilai minus).' },
  ],
};

export const CPNS_MATERIALS: CpnsMaterialTopic[] = [
  {
    id: 'mat-twk-01',
    title: 'Pengamalan Butir-Butir Pancasila & Kasus Nyata ASN',
    category: 'TWK',
    summary: 'Pemetaan 45 butir Pancasila yang paling sering keluar dalam bentuk studi kasus dilematis pada tes SKD resmi.',
    requiredTier: 'free',
    readTimeMinutes: 7,
    tags: ['Pancasila', 'Studi Kasus', 'TWK HOTS'],
    contentMarkdown: `### 1. Sila Pertama: Ketuhanan Yang Maha Esa
- **Kunci Konsep**: Menghormati kebebasan beragama, tidak memaksakan agama/kepercayaan kepada orang lain, dan toleransi antarumat beragama.
- **Contoh Kasus**: Seorang pegawai ASN menolak melayani warga yang berbeda keyakinan -> Pelanggaran Sila Ke-1 & Ke-2.

### 2. Sila Kedua: Kemanusiaan Yang Adil dan Beradab
- **Kunci Konsep**: Mengakui persamaan derajat, hak, dan kewajiban setiap manusia tanpa membeda-bedakan suku, keturunan, dan status sosial. Gemar melakukan kegiatan kemanusiaan dan menjunjung tinggi HAM.

### 3. Sila Ketiga: Persatuan Indonesia
- **Kunci Konsep**: Menempatkan persatuan, kesatuan, kepentingan serta keselamatan bangsa di atas kepentingan pribadi atau golongan. Cinta tanah air dan bangga menggunakan produk dalam negeri.

### 4. Sila Keempat: Kerakyatan yang Dipimpin oleh Hikmat Kebijaksanaan...
- **Kunci Konsep**: Musyawarah mufakat, tidak memaksakan kehendak kepada orang lain, menghormati dan menjunjung tinggi setiap keputusan musyawarah.

### 5. Sila Kelima: Keadilan Sosial bagi Seluruh Rakyat Indonesia
- **Kunci Konsep**: Menjaga keseimbangan antara hak dan kewajiban, menghormati hak orang lain, tidak bersikap boros atau bergaya hidup mewah, dan menghargai hasil karya orang lain.`
  },
  {
    id: 'mat-twk-02',
    title: 'Garis Besar UUD 1945 & Rangkuman Amendemen I–IV',
    category: 'TWK',
    summary: 'Rangkuman pasal-pasal krusial UUD 1945 mengenai Lembaga Negara, HAM (Pasal 28A–J), dan Warga Negara.',
    requiredTier: 'free',
    readTimeMinutes: 8,
    tags: ['UUD 1945', 'Amendemen', 'Lembaga Negara'],
    contentMarkdown: `### 📜 Sejarah 4 Kali Amendemen UUD 1945
1. **Amendemen I (19–10–1999)**: Pembatasan kekuasaan Presiden (Maksimal 2 periode, Pasal 7).
2. **Amendemen II (18–08–2000)**: Hak Asasi Manusia (Pasal 28A s/d 28J), Otonomi Daerah (Pasal 18).
3. **Amendemen III (09–11–2001)**: Pembentukan Mahkamah Konstitusi (MK), Komisi Yudisial (KY), dan DPD.
4. **Amendemen IV (10–08–2002)**: Penghapusan DPA, aturan Bank Sentral (Pasal 23D), dan Pendidikan 20% APBN (Pasal 31).

### 🏛️ Pasal Penting yang Sering Keluar:
- **Pasal 1 Ayat (3)**: Negara Indonesia adalah negara hukum.
- **Pasal 27 Ayat (3)**: Hak dan kewajiban setiap warga negara dalam upaya pembelaan negara.
- **Pasal 30 Ayat (1)**: Hak dan kewajiban pertahanan dan keamanan negara (Sishankamrata).
- **Pasal 33**: Sistem perekonomian nasional berasas kekeluargaan dan penguasaan cabang produksi vital oleh negara.`
  },
  {
    id: 'mat-tiu-01',
    title: 'Trik Kilat Aljabar, Persentase & Deret Bilangan HOTS',
    category: 'TIU',
    summary: 'Teknik mengerjakan soal numerik kurang dari 40 detik tanpa mencoret kertas panjang lebar.',
    requiredTier: 'pro',
    readTimeMinutes: 10,
    tags: ['Hitung Cepat', 'Deret Angka', 'Trik Rumus'],
    contentMarkdown: `### ⚡ 1. Trik Pola Pecahan Istimewa
Hafalkan nilai desimal pecahan berikut untuk mempercepat perhitungan:
- $\\frac{1}{8} = 0.125$ ($12.5\\%$)
- $\\frac{3}{8} = 0.375$ ($37.5\\%$)
- $\\frac{1}{6} = 0.1667$ ($16.67\\%$)
- $\\frac{1}{7} \\approx 0.1428$ ($14.28\\%$)

### ⚡ 2. Trik Cepat Perbandingan Berbalik Nilai (Pekerja & Waktu)
Jika $n$ pekerja menyelesaikan pekerjaan dalam $t$ hari, lalu pekerjaan terhenti $s$ hari:
$$\\text{Pekerja Tambahan} = \\frac{\\text{Pekerja Awal} \\times \\text{Hari Terhenti}}{\\text{Sisa Hari Tersedia}}$$

### ⚡ 3. Pola Deret Angka Multitingkat & Larik Fibonacci
- Perhatikan pola loncat 2 atau loncat 3 terlebih dahulu jika deret tampak naik-turun tak beraturan.
- Uji selisih bertingkat: Jika selisih baris pertama bukan konstanta, hitung selisih dari selisih tersebut (tingkat 2).`
  },
  {
    id: 'mat-tkp-01',
    title: 'Mindset Core Values ASN BerAKHLAK (Kunci Skor 5 TKP)',
    category: 'TKP',
    summary: 'Metode bedah opsi TKP untuk selalu memilih tindakan paling solutif, etis, dan berintegritas tinggi.',
    requiredTier: 'pro',
    readTimeMinutes: 9,
    tags: ['TKP Skor 5', 'BerAKHLAK', 'Pelayanan Publik'],
    contentMarkdown: `### 🧭 7 Prinsip ASN BerAKHLAK:
1. **Berorientasi Pelayanan**: Opsi bernilai 5 selalu mendahulukan kebutuhan masyarakat/klien secara cepat, ramah, dan tuntas tanpa komplain.
2. **Akuntabel**: Bertanggung jawab atas tugas, tidak melempar kesalahan kepada bawahan/rekan, menolak gratifikasi/suap sekecil apa pun.
3. **Kompeten**: Mau terus belajar meningkatkan keterampilan diri dan senang membantu orang lain belajar.
4. **Harmonis**: Menghargai setiap orang apapun latar belakangnya, suka menolong, dan membangun lingkungan kerja kondusif.
5. **Loyal**: Memegang teguh ideologi Pancasila, UUD 1945, setia kepada NKRI dan pemerintahan sah, menjaga rahasia jabatan.
6. **Adaptif**: Cepat menyesuaikan diri menghadapi perubahan, antusias terhadap inovasi digital dan teknologi baru.
7. **Kolaboratif**: Terbuka bekerja sama dengan berbagai pihak untuk menghasilkan nilai tambah bagi institusi.`
  },
];

export const CPNS_PRACTICE_QUESTIONS: CpnsPracticeQuestion[] = [
  {
    id: 1,
    subtest: 'TWK',
    topic: 'Integritas & Anti-Korupsi',
    requiredTier: 'free',
    question: 'Seorang pejabat pengadaan barang menerima bingkisan parsel mewah dari salah satu vendor pemenang tender menjelang hari raya keagamaan. Berdasarkan prinsip integritas ASN dan regulasi KPK, tindakan yang paling tepat adalah...',
    options: [
      { key: 'A', text: 'Menerima parsel tersebut karena dikirim saat hari raya keagamaan sebagai wujud silaturahmi.' },
      { key: 'B', text: 'Menolak secara sopan atau melaporkannya ke Unit Pengendalian Gratifikasi (UPG) dalam kurun waktu 30 hari kerja.' },
      { key: 'C', text: 'Membagikan isi parsel kepada staf dan tenaga honorer di kantor agar bermanfaat.' },
      { key: 'D', text: 'Menerima parsel namun meminta vendor tersebut untuk tidak memberi tahu pimpinan kantor.' },
      { key: 'E', text: 'Menyimpan parsel di gudang kantor sampai proses tender selesai seutuhnya.' },
    ],
    correctAnswer: 'B',
    explanation: 'Sesuai UU No. 20 Tahun 2001 tentang Pemberantasan Tindak Pidana Korupsi, setiap penerimaan hadiah/parsel yang berhubungan dengan jabatan dianggap gratifikasi dan wajib ditolak atau dilaporkan ke KPK/UPG maksimal 30 hari kerja.',
    tips: 'Setiap kali ada opsi "Melaporkan ke Unit Pengendalian Gratifikasi (UPG) / KPK", opsi tersebut hampir selalu merupakan jawaban dengan integritas tertinggi.',
  },
  {
    id: 2,
    subtest: 'TIU',
    topic: 'Kemampuan Numerik - Aljabar & Perbandingan',
    requiredTier: 'free',
    question: 'Suatu proyek pembangunan jembatan ditargetkan selesai dalam waktu 40 hari oleh 15 orang pekerja. Setelah bekerja selama 10 hari, pekerjaan terhenti selama 6 hari karena cuaca ekstrem. Berapa tambahan pekerja yang dibutuhkan agar proyek selesai tepat waktu?',
    options: [
      { key: 'A', text: '3 orang' },
      { key: 'B', text: '4 orang' },
      { key: 'C', text: '5 orang' },
      { key: 'D', text: '6 orang' },
      { key: 'E', text: '8 orang' },
    ],
    correctAnswer: 'B',
    explanation: 'Sisa hari rencana = 40 - 10 = 30 hari. Pekerjaan terhenti = 6 hari. Maka sisa hari riil = 30 - 6 = 24 hari.\n\nDengan rumus cepat:\nTambahan Pekerja = (Pekerja Awal * Hari Terhenti) / Sisa Hari Riil\nTambahan Pekerja = (15 * 6) / 24 = 90 / 24 = 3.75 -> dibulatkan menjadi 4 pekerja agar target tercapai.',
    tips: 'Gunakan rumus cepat: Tambahan = (P * Terhenti) / Sisa Waktu.',
  },
  {
    id: 3,
    subtest: 'TKP',
    topic: 'Jejaring Kerja & Kolaborasi',
    requiredTier: 'free',
    question: 'Dalam suatu tim kerja lintas divisi, seorang rekan kerja yang berasal dari daerah yang berbeda seringkali mengalami kesulitan memahami istilah teknis sistem digital yang baru diterapkan. Sikap Anda adalah...',
    options: [
      { key: 'A', text: 'Membiarkannya belajar sendiri karena setiap ASN dituntut mandiri.', score: 1 },
      { key: 'B', text: 'Melaporkan ketidakmampuannya kepada atasan agar posisinya digantikan oleh orang lain.', score: 2 },
      { key: 'C', text: 'Menyuruh rekan lain yang satu daerah dengannya untuk membimbingnya.', score: 3 },
      { key: 'D', text: 'Menyediakan waktu khusus di sela istirahat untuk mendampingi dan membuatkan ringkasan istilah sederhana yang mudah dipahami.', score: 5 },
      { key: 'E', text: 'Mengambil alih seluruh pekerjaannya agar proyek tim tetap selesai tepat waktu.', score: 4 },
    ],
    correctAnswer: 'D',
    explanation: 'Opsi D mendapatkan skor 5 karena mencerminkan Core Values Harmonis dan Kolaboratif: proaktif mendampingi rekan kerja tanpa merampas tanggung jawabnya (seperti pada opsi E).',
    tips: 'Jawaban bernilai 5 pada aspek jejaring kerja adalah solusi kolaboratif yang memberdayakan rekan, bukan menggurui atau mengambil alih pekerjaannya.',
  },
  {
    id: 4,
    subtest: 'TWK',
    topic: 'Bela Negara & Pertahanan',
    requiredTier: 'pro',
    question: 'Di era transformasi digital saat ini, ancaman kedaulatan negara tidak hanya berupa agresi militer bersenjata melainkan ancaman asimetris non-militer. Bentuk bela negara yang paling relevan dilakukan oleh seorang pranata komputer ASN adalah...',
    options: [
      { key: 'A', text: 'Mengikuti pelatihan wajib militer selama satu tahun penuh.' },
      { key: 'B', text: 'Memperkuat benteng siber data kependudukan dan menolak penyebaran hoaks di media sosial.' },
      { key: 'C', text: 'Menghindari penggunaan software dari luar negeri.' },
      { key: 'D', text: 'Mengisolasi jaringan komputer instansi dari koneksi internet publik.' },
      { key: 'E', text: 'Membatasi akses internet hanya untuk keperluan administratif surat-menyurat.' },
    ],
    correctAnswer: 'B',
    explanation: 'Bela negara profesi (UU No. 23 Tahun 2019 tentang Pengelolaan Sumber Daya Nasional untuk Pertahanan Negara) mengharuskan setiap profesi berkontribusi sesuai keahliannya. Bagi bidang IT, menjaga keamanan siber nasional dan melawan perang informasi/hoaks adalah wujud bela negara nyata.',
    tips: 'Pilih aksi profesi nyata yang relevan dengan tugas dan kompetensi.',
  },
];

export const CPNS_EXAM_PACKAGES: CpnsExamPackage[] = [
  {
    id: 'tryout-akbar-01',
    title: 'Tryout 1',
    subtitle: 'Simulasi Akbar SKD CPNS 2026 - 110 Butir Standar Resmi CAT BKN (TWK 30, TIU 35, TKP 45) dengan Timer 100 Menit.',
    totalQuestions: 110,
    durationMinutes: 100,
    difficulty: 'Standar BKN',
    requiredTier: 'free',
    totalParticipants: 42819,
    passingRate: '28.4%',
    badge: 'GRATIS / FREE',
  },
  {
    id: 'tryout-prediksi-a',
    title: 'Tryout 2',
    subtitle: 'Prediksi SKD CPNS 2026 - 110 Butir Soal HOTS Penalaran Analitis, Numerik Lanjut, dan TKP BerAKHLAK.',
    totalQuestions: 110,
    durationMinutes: 100,
    difficulty: 'HOTS Tinggi',
    requiredTier: 'pro',
    totalParticipants: 18450,
    passingRate: '19.2%',
    badge: 'PAKET PRO',
  },
  {
    id: 'tryout-prediksi-b',
    title: 'Tryout 3',
    subtitle: 'Prediksi SKD CPNS 2026 - 110 Butir Soal Fokus Pendalaman Dilema Etika Birokrasi & Rasionalitas Opsi TKP.',
    totalQuestions: 110,
    durationMinutes: 100,
    difficulty: 'Standar BKN',
    requiredTier: 'pro',
    totalParticipants: 12100,
    passingRate: '24.7%',
    badge: 'PAKET PRO',
  },
  {
    id: 'tryout-kedinasan-vip',
    title: 'Tryout 4',
    subtitle: 'Master SKD Khusus Sekolah Kedinasan & STAN - 110 Butir Soal dengan Perankingan Nasional Real-Time.',
    totalQuestions: 110,
    durationMinutes: 100,
    difficulty: 'HOTS Tinggi',
    requiredTier: 'vip',
    totalParticipants: 9320,
    passingRate: '14.8%',
    badge: 'VIP ALL-ACCESS',
  },
];
