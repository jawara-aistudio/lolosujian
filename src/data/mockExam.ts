import { Question } from '@/types/exam';

// High-yield realistic questions covering official BKN curriculum
const baseQuestions: Question[] = [
  // --- TWK (1 s.d. 30) ---
  {
    id: 1,
    number: 1,
    category: 'TWK',
    subCategory: 'Pancasila & Pengamalan',
    questionText: 'Seorang ASN diinstruksikan oleh atasannya untuk merekayasa laporan pengadaan barang demi kepentingan pribadi atasannya. ASN tersebut menolak secara tegas dan melaporkan tindakan tersebut kepada inspektorat demi menjaga integritas keuangan negara. Sikap ASN tersebut merupakan bentuk pengamalan Pancasila, khususnya...',
    options: [
      { key: 'A', text: 'Sila ke-1, karena berlandaskan ketaatan kepada Tuhan Yang Maha Esa', score: 0 },
      { key: 'B', text: 'Sila ke-2, karena menghormati hak asasi manusia rekan kerja', score: 0 },
      { key: 'C', text: 'Sila ke-5, karena menjunjung tinggi keadilan sosial dan tidak merugikan kepentingan umum', score: 5 },
      { key: 'D', text: 'Sila ke-3, karena menjaga persatuan di lingkungan kantor', score: 0 },
      { key: 'E', text: 'Sila ke-4, karena mengedepankan musyawarah mufakat', score: 0 },
    ],
    generalExplanation: 'Menjaga uang negara dari manipulasi/korupsi mencerminkan Sila ke-5 (Keadilan Sosial bagi Seluruh Rakyat Indonesia), khususnya butir: "Suka melakukan perbuatan yang mewujudkan kemajuan yang merata dan berkeadilan sosial serta tidak menggunakan hak milik untuk merugikan kepentingan umum".',
  },
  {
    id: 2,
    number: 2,
    category: 'TWK',
    subCategory: 'UUD 1945 & Sistem Ketatanegaraan',
    questionText: 'Berdasarkan Pasal 20A ayat (1) UUD 1945 pasca amandemen, Dewan Perwakilan Rakyat (DPR) memiliki tiga fungsi pokok ketatanegaraan, yaitu fungsi...',
    options: [
      { key: 'A', text: 'Legislasi, Yudikasi, dan Eksaminasi', score: 0 },
      { key: 'B', text: 'Legislasi, Anggaran, dan Pengawasan', score: 5 },
      { key: 'C', text: 'Anggaran, Pengawasan, dan Eksekutif', score: 0 },
      { key: 'D', text: 'Yudikasi, Anggaran, dan Rekomendasi', score: 0 },
      { key: 'E', text: 'Regulasi, Eksekusi, dan Pengendalian', score: 0 },
    ],
    generalExplanation: 'Pasal 20A ayat (1) UUD 1945 secara eksplisit menyatakan: "Dewan Perwakilan Rakyat memiliki fungsi legislasi, fungsi anggaran, dan fungsi pengawasan".',
  },
  {
    id: 3,
    number: 3,
    category: 'TWK',
    subCategory: 'Bela Negara & Nasionalisme',
    questionText: 'Bela negara tidak selalu diwujudkan melalui kontak senjata atau militer. Di era digital saat ini, bentuk bela negara yang paling relevan bagi seorang profesional muda adalah...',
    options: [
      { key: 'A', text: 'Menghindari interaksi di media sosial agar tidak terpapar paham radikal', score: 0 },
      { key: 'B', text: 'Membuat konten digital yang mencerdaskan bangsa, melawan disinformasi/hoaks, dan menjaga kedaulatan data nasional', score: 5 },
      { key: 'C', text: 'Mengkritik seluruh kebijakan publik luar negeri secara terbuka', score: 0 },
      { key: 'D', text: 'Membatasi konsumsi seluruh produk yang berasal dari luar negeri', score: 0 },
      { key: 'E', text: 'Mengikuti pelatihan militer cadangan setiap akhir pekan', score: 0 },
    ],
    generalExplanation: 'Nilai dasar Bela Negara mencakup Sadar Berbangsa dan Bernegara serta Rela Berkorban. Di era siber, melawan hoaks dan memperkuat ketahanan informasi bangsa adalah bentuk nyata kontribusi non-fisik.',
  },
  {
    id: 4,
    number: 4,
    category: 'TWK',
    subCategory: 'Bahasa Indonesia (PUEBI/EYD)',
    questionText: 'Manakah penulisan kalimat dinas yang sesuai dengan kaidah tata bahasa Indonesia yang baku?',
    options: [
      { key: 'A', text: 'Bagi para peserta yang telah hadir diharap untuk segera menandatangani daftar presensi.', score: 0 },
      { key: 'B', text: 'Peserta yang telah hadir diharapkan segera menandatangani daftar hadir.', score: 5 },
      { key: 'C', text: 'Kepada para hadirin sekalian dipersilakan menempati tempat duduk yang disediakan.', score: 0 },
      { key: 'D', text: 'Surat dinas itu dikirimkan daripada kementerian terkait.', score: 0 },
      { key: 'E', text: 'Untuk mempersingkat waktu, acara berikutnya adalah sambutan kepala dinas.', score: 0 },
    ],
    generalExplanation: 'Opsi B memenuhi struktur kalimat efektif (Subjek: "Peserta yang telah hadir", Predikat: "diharapkan segera menandatangani", Objek: "daftar hadir"). Opsi A, C, dan E mengandung ketidakefektifan kata (pleonasme "para hadirin sekalian", "mempersingkat waktu", "bagi... diharap").',
  },
  {
    id: 5,
    number: 5,
    category: 'TWK',
    subCategory: 'Integritas & Anti-Korupsi',
    questionText: 'Seorang pejabat pembuat komitmen (PPK) menolak bingkisan hari raya senilai Rp 5.000.000 dari rekanan vendor pemenang tender. Tindakan tersebut paling tepat diklasifikasikan sebagai pencegahan...',
    options: [
      { key: 'A', text: 'Pemerasan dalam jabatan', score: 0 },
      { key: 'B', text: 'Gratifikasi ilegal', score: 5 },
      { key: 'C', text: 'Penyalahgunaan wewenang vertikal', score: 0 },
      { key: 'D', text: 'Penggelapan dalam jabatan', score: 0 },
      { key: 'E', text: 'Konflik kepentingan politik', score: 0 },
    ],
    generalExplanation: 'Berdasarkan UU Tipikor No. 20 Tahun 2001 Pasal 12B, penerimaan hadiah/bingkisan oleh pegawai negeri/penyelenggara negara yang berhubungan dengan jabatannya dan berlawanan dengan kewajibannya adalah gratifikasi yang dilarang.',
  },

  // --- TIU (31 s.d. 65) ---
  {
    id: 31,
    number: 31,
    category: 'TIU',
    subCategory: 'Deret Angka & Pola Bilangan',
    questionText: 'Tentukan dua angka selanjutnya dari barisan bilangan berikut:\n\n$$4,\\; 7,\\; 13,\\; 25,\\; 49,\\; \\dots,\\; \\dots$$',
    options: [
      { key: 'A', text: '$97$ dan $193$', score: 5 },
      { key: 'B', text: '$96$ dan $192$', score: 0 },
      { key: 'C', text: '$95$ dan $189$', score: 0 },
      { key: 'D', text: '$98$ dan $196$', score: 0 },
      { key: 'E', text: '$99$ dan $195$', score: 0 },
    ],
    generalExplanation: 'Pola selisih: $+3, +6, +12, +24$. Selisih berikutnya berlipat ganda: $+48 \\implies 49 + 48 = 97$. Selisih selanjutnya: $+96 \\implies 97 + 96 = 193$. Jadi dua angka berikutnya adalah 97 dan 193.',
  },
  {
    id: 32,
    number: 32,
    category: 'TIU',
    subCategory: 'Berhitung Cepat & Aljabar',
    questionText: 'Hitung nilai dari persamaan pecahan berikut tanpa kalkulator:\n\n$$X = \\frac{75^2 - 25^2}{250 \\times 4}$$',
    options: [
      { key: 'A', text: '$3.5$', score: 0 },
      { key: 'B', text: '$5.0$', score: 5 },
      { key: 'C', text: '$7.5$', score: 0 },
      { key: 'D', text: '$10.0$', score: 0 },
      { key: 'E', text: '$12.5$', score: 0 },
    ],
    generalExplanation: 'Gunakan sifat aljabar $a^2 - b^2 = (a - b)(a + b)$:\n$$75^2 - 25^2 = (75 - 25)(75 + 25) = 50 \\times 100 = 5000$$\nPenyebut: $250 \\times 4 = 1000$.\nMaka $X = \\frac{5000}{1000} = 5.0$. Sangat cepat bila memahami rumus faktorisasi.',
  },
  {
    id: 33,
    number: 33,
    category: 'TIU',
    subCategory: 'Silogisme Logika',
    questionText: 'Semua pejabat dinas wajib melaporkan LHKPN tepat waktu.\nSebagian pejabat dinas memiliki gelar magister hukum.\n\nKesimpulan yang paling tepat adalah...',
    options: [
      { key: 'A', text: 'Semua yang memiliki gelar magister hukum adalah pejabat dinas.', score: 0 },
      { key: 'B', text: 'Sebagian yang wajib melaporkan LHKPN tepat waktu memiliki gelar magister hukum.', score: 5 },
      { key: 'C', text: 'Sebagian pejabat dinas tidak wajib melaporkan LHKPN jika bergelar magister hukum.', score: 0 },
      { key: 'D', text: 'Semua yang wajib lapor LHKPN pasti bergelar sarjana hukum.', score: 0 },
      { key: 'E', text: 'Tidak ada pejabat dinas yang belum magister hukum yang wajib lapor LHKPN.', score: 0 },
    ],
    generalExplanation: 'Premis 1: Semua A adalah B. Premis 2: Sebagian A adalah C. Kesimpulan sah: Sebagian B adalah C ("Sebagian yang wajib melaporkan LHKPN tepat waktu memiliki gelar magister hukum").',
  },
  {
    id: 34,
    number: 34,
    category: 'TIU',
    subCategory: 'Analogi Kata',
    questionText: 'MOBIL : BENSIN = KUDA : ...',
    options: [
      { key: 'A', text: 'Pedati', score: 0 },
      { key: 'B', text: 'Rumput', score: 5 },
      { key: 'C', text: 'Kandang', score: 0 },
      { key: 'D', text: 'Kusir', score: 0 },
      { key: 'E', text: 'Lari', score: 0 },
    ],
    generalExplanation: 'Hubungan analogi: [Subjek] digerakkan oleh [Sumber Energi]. Mobil digerakkan energinya oleh bensin, sedangkan kuda mendapatkan energi penggerak dari rumput (makanan).',
  },
  {
    id: 35,
    number: 35,
    category: 'TIU',
    subCategory: 'Penalaran Analitis & Soal Cerita',
    questionText: 'Sebuah proyek pembangunan jembatan dapat diselesaikan oleh 24 pekerja dalam waktu 45 hari. Jika proyek tersebut harus selesai dalam waktu 30 hari karena target percepatan anggaran, berapa tambahan pekerja yang harus ditambah?',
    options: [
      { key: 'A', text: '8 orang', score: 0 },
      { key: 'B', text: '12 orang', score: 5 },
      { key: 'C', text: '16 orang', score: 0 },
      { key: 'D', text: '20 orang', score: 0 },
      { key: 'E', text: '36 orang', score: 0 },
    ],
    generalExplanation: 'Perbandingan berbalik nilai:\n$$24 \\times 45 = X \\times 30 \\implies X = \\frac{24 \\times 45}{30} = 36\\;\\text{pekerja}$$\nTambahan pekerja yang dibutuhkan: $36 - 24 = 12\\;\\text{orang}$.',
  },

  // --- TKP (66 s.d. 110) ---
  {
    id: 66,
    number: 66,
    category: 'TKP',
    subCategory: 'Pelayanan Publik & Integritas ASN',
    questionText: 'Anda adalah seorang petugas front office di kantor pelayanan terpadu. Waktu pelayanan resmi hampir berakhir 5 menit lagi dan Anda telah bersiap merapikan berkas. Tiba-tiba datang seorang kakek lansia yang datang dari desa terpencil dengan terengah-engah ingin mengurus dokumen penting yang sangat mendesak. Tindakan Anda adalah...',
    options: [
      {
        key: 'A',
        text: 'Menolak dengan sopan dan meminta kakek tersebut datang kembali besok pagi tepat waktu sesuai jam operasional',
        score: 2,
        explanationPolaPikir: 'Hanya mementingkan aturan formal tanpa empati kepada masyarakat rentan (lansia/desa jauh).'
      },
      {
        key: 'B',
        text: 'Menyambut kakek dengan ramah, mempersilakannya duduk beristirahat, dan tetap melayani permohonan dokumennya hingga tuntas dengan ikhlas',
        score: 5,
        explanationPolaPikir: 'Memenuhi prinsip ASN BerAKHLAK (Berorientasi Pelayanan): mengutamakan kepuasan dan kebutuhan mendesak masyarakat melampaui kenyamanan pribadi.'
      },
      {
        key: 'C',
        text: 'Meminta rekan kerja lain yang masih belum bersiap pulang untuk menggantikan melayani kakek tersebut',
        score: 3,
        explanationPolaPikir: 'Melempar tanggung jawab profesional ke rekan lain.'
      },
      {
        key: 'D',
        text: 'Memeriksa berkasnya secara cepat, jika ada kekurangan langsung meminta melengkapi besok',
        score: 4,
        explanationPolaPikir: 'Cukup solutif namun tergesa-gesa dan kurang memberikan pelayanan prima.'
      },
      {
        key: 'E',
        text: 'Mengatakan bahwa sistem komputer sudah dimatikan dan tidak bisa dibuka lagi hari ini',
        score: 1,
        explanationPolaPikir: 'Bohong dan melanggar integritas serta kode etik pelayan publik.'
      },
    ],
    generalExplanation: 'Prinsip Penilaian TKP Pelayanan Publik: ASN hadir untuk melayani masyarakat, terutama kelompok rentan. Opsi B memberikan skor tertinggi (5) karena menunjukkan empati, keramahan, dan dedikasi prima.',
  },
  {
    id: 67,
    number: 67,
    category: 'TKP',
    subCategory: 'Jejaring Kerja & Kolaborasi',
    questionText: 'Instansi Anda membentuk tim lintas departemen untuk menyelesaikan proyek digitalisasi arsip. Salah satu anggota tim yang lebih senior memiliki gaya kerja lambat dan enggan menggunakan aplikasi baru. Sikap Anda sebagai rekan tim adalah...',
    options: [
      {
        key: 'A',
        text: 'Melaporkan kelemahan senior tersebut kepada ketua tim agar diganti dengan pegawai yang melek teknologi',
        score: 2,
        explanationPolaPikir: 'Menimbulkan friksi dan memicu disharmoni antargenerasi di tempat kerja.'
      },
      {
        key: 'B',
        text: 'Mendampingi senior tersebut dengan sabar, mengajarkan cara penggunaan aplikasi secara bertahap, dan membagi tugas sesuai kekuatannya',
        score: 5,
        explanationPolaPikir: 'Mencerminkan nilai Kolaboratif & Harmonis: saling menguatkan rekan kerja demi tercapainya tujuan bersama.'
      },
      {
        key: 'C',
        text: 'Mengerjakan seluruh bagian pekerjaan senior tersebut sendirian agar target proyek tidak terganggu',
        score: 3,
        explanationPolaPikir: 'Kurang mendidik rekan dan menciptakan beban kerja berlebih (burnout) diri sendiri.'
      },
      {
        key: 'D',
        text: 'Membiarkan senior tersebut bekerja dengan caranya sendiri asalkan pekerjaan tetap berjalan',
        score: 4,
        explanationPolaPikir: 'Toleran namun tidak menyelesaikan akar masalah adaptasi teknologi instansi.'
      },
      {
        key: 'E',
        text: 'Menegur senior tersebut di rapat umum agar terpacu untuk belajar lebih giat',
        score: 1,
        explanationPolaPikir: 'Mempermalukan rekan kerja di depan umum, melanggar etika birokrasi.'
      },
    ],
    generalExplanation: 'Karakter Jejaring Kerja: Mengutamakan kolaborasi, sinergi, dan membimbing rekan kerja demi keberhasilan bersama (Poin 5 ada di Opsi B).',
  },
  {
    id: 68,
    number: 68,
    category: 'TKP',
    subCategory: 'Teknologi Informasi & Komunikasi (TIK)',
    questionText: 'Pimpinan instansi mengumumkan kebijakan bahwa seluruh absensi dan pelaporan kinerja bulanan akan beralih ke aplikasi berbasis kecerdasan buatan (AI) yang belum pernah Anda gunakan sebelumnya. Respon Anda adalah...',
    options: [
      {
        key: 'A',
        text: 'Mempelajari manual penggunaan aplikasi, mengeksplorasi fitur-fiturnya secara mandiri, dan siap membantu rekan yang kesulitan',
        score: 5,
        explanationPolaPikir: 'Adaptif dan proaktif terhadap inovasi teknologi (ASN modern).'
      },
      {
        key: 'B',
        text: 'Menunggu arahan dan bimbingan teknis resmi dari bagian IT kantor sebelum mencobanya',
        score: 3,
        explanationPolaPikir: 'Pasif dan kurang berinisiatif mandiri.'
      },
      {
        key: 'C',
        text: 'Mengusulkan agar sistem manual tetap dipertahankan karena sudah terbukti stabil',
        score: 2,
        explanationPolaPikir: 'Resisten terhadap perubahan dan digitalisasi birokrasi.'
      },
      {
        key: 'D',
        text: 'Mencoba aplikasi saat batas waktu pelaporan kinerja hampir tiba',
        score: 1,
        explanationPolaPikir: 'Menunda-nunda dan tidak siap menghadapi risiko sistem error.'
      },
      {
        key: 'E',
        text: 'Menyambut baik dan segera menginstalnya di perangkat sambil bertanya kepada rekan yang sudah paham',
        score: 4,
        explanationPolaPikir: 'Positif dan adaptif, namun masih sedikit bergantung pada orang lain dibanding opsi A.'
      },
    ],
    generalExplanation: 'Karakter TIK: ASN wajib adaptif terhadap perkembangan teknologi digital demi efisiensi dan transparansi birokrasi.',
  },
];

// Helper to generate a full 110-question set for a complete SKD BKN trial
export function getFullExamQuestions(): Question[] {
  const fullQuestions: Question[] = [];

  // Generate 1 s.d. 30: TWK
  for (let i = 1; i <= 30; i++) {
    const existing = baseQuestions.find(q => q.number === i);
    if (existing) {
      fullQuestions.push(existing);
    } else {
      const topics = [
        'Pilar Negara (Pancasila & UUD 1945)',
        'Nasionalisme & Wawasan Nusantara',
        'Bela Negara & Pertahanan Bangsa',
        'Integritas & Etika Penyelenggara Negara',
        'Bahasa Indonesia & Komunikasi Resmi',
      ];
      const selectedTopic = topics[(i - 1) % topics.length];
      fullQuestions.push({
        id: i,
        number: i,
        category: 'TWK',
        subCategory: selectedTopic,
        questionText: `[TWK Butir ${i} - ${selectedTopic}]\n\nSebagai seorang calon Aparatur Sipil Negara (ASN), pemahaman terhadap nilai ${selectedTopic.toLowerCase()} menjadi landasan moral utama. Manakah dari pernyataan di bawah ini yang paling tepat menggambarkan implementasi prinsip tersebut dalam tata kelola birokrasi modern?`,
        options: [
          { key: 'A', text: 'Mengutamakan kepentingan golongan dan komunitas terdekat dalam pengambilan keputusan dinas', score: 0 },
          { key: 'B', text: 'Menempatkan kepentingan bangsa dan negara di atas kepentingan pribadi dan golongan dengan dedikasi penuh', score: 5 },
          { key: 'C', text: 'Menjalankan instruksi atasan sekalipun bertentangan dengan peraturan perundang-undangan', score: 0 },
          { key: 'D', text: 'Menyerahkan urusan ketahanan negara sepenuhnya kepada aparat kepolisian dan TNI', score: 0 },
          { key: 'E', text: 'Menghindari kerja sama dengan instansi luar daerah untuk menghemat anggaran operasional', score: 0 },
        ],
        generalExplanation: `Implementasi ${selectedTopic} menuntut ASN untuk senantiasa mendahulukan kepentingan umum dan keutuhan NKRI sesuai ketentuan UU No. 20 Tahun 2023 tentang Aparatur Sipil Negara.`,
      });
    }
  }

  // Generate 31 s.d. 65: TIU
  for (let i = 31; i <= 65; i++) {
    const existing = baseQuestions.find(q => q.number === i);
    if (existing) {
      fullQuestions.push(existing);
    } else {
      const tiuTypes = [
        'Deret Bilangan Bertingkat',
        'Operasi Hitung Aljabar & Pecahan',
        'Penalaran Silogisme Kategoris',
        'Analogi Kata & Sinonim Antonim',
        'Analisis Data & Logika Spasial',
      ];
      const selectedType = tiuTypes[(i - 31) % tiuTypes.length];
      const multiplier = (i % 5) + 2;
      fullQuestions.push({
        id: i,
        number: i,
        category: 'TIU',
        subCategory: selectedType,
        questionText: `[TIU Butir ${i} - ${selectedType}]\n\nJika nilai $A = ${multiplier} \\times 12 + 16$ dan $B = \\frac{${multiplier * 60}}{3}$, maka hubungan yang paling tepat antara $A$ dan $B$ adalah...`,
        options: [
          { key: 'A', text: '$A > B$', score: multiplier % 2 === 0 ? 5 : 0 },
          { key: 'B', text: '$A < B$', score: multiplier % 2 !== 0 ? 5 : 0 },
          { key: 'C', text: '$A = B$', score: 0 },
          { key: 'D', text: '$2A = 3B$', score: 0 },
          { key: 'E', text: 'Hubungan $A$ dan $B$ tidak dapat ditentukan', score: 0 },
        ],
        generalExplanation: `Hitung secara cermat masing-masing nilai:\n$A = ${multiplier * 12 + 16}$, sedangkan $B = ${(multiplier * 60) / 3}$. Bandingkan kedua besaran untuk mendapatkan relasi aljabar yang tepat.`,
      });
    }
  }

  // Generate 66 s.d. 110: TKP
  for (let i = 66; i <= 110; i++) {
    const existing = baseQuestions.find(q => q.number === i);
    if (existing) {
      fullQuestions.push(existing);
    } else {
      const tkpTopics = [
        'Pelayanan Publik',
        'Jejaring Kerja & Sinergi',
        'Sosial Budaya & Toleransi',
        'Teknologi Informasi & Komunikasi',
        'Profesionalisme & Integritas',
        'Anti-Radikalisme & Komitmen Kebangsaan',
      ];
      const selectedTkp = tkpTopics[(i - 66) % tkpTopics.length];
      fullQuestions.push({
        id: i,
        number: i,
        category: 'TKP',
        subCategory: selectedTkp,
        questionText: `[TKP Butir ${i} - ${selectedTkp}]\n\nDalam situasi kerja yang penuh tekanan dan tenggat waktu (deadline) yang ketat pada aspek ${selectedTkp.toLowerCase()}, Anda mendapati perbedaan pandangan yang tajam di antara rekan satu divisi. Bagaimana sikap dan tindakan terbaik Anda?`,
        options: [
          {
            key: 'A',
            text: 'Mengambil inisiatif memediasi diskusi secara terbuka, mencari titik temu terbaik yang berorientasi pada efektivitas hasil dan kerukunan tim',
            score: 5,
            explanationPolaPikir: 'Memperlihatkan kepemimpinan situasional, kedewasaan emosi, dan orientasi solusi kolaboratif (Poin 5).'
          },
          {
            key: 'B',
            text: 'Fokus menyelesaikan tugas mandiri Anda terlebih dahulu agar tidak ikut terseret dalam konflik rekan kerja',
            score: 3,
            explanationPolaPikir: 'Individualis dan kurang peduli pada dinamika keberhasilan tim instansi (Poin 3).'
          },
          {
            key: 'C',
            text: 'Mendengarkan kedua belah pihak dan memberikan saran bijak dengan tetap mengutamakan standar prosedur instansi',
            score: 4,
            explanationPolaPikir: 'Cukup solutif dan kooperatif, namun belum mengambil inisiatif eksekusi setegas opsi A (Poin 4).'
          },
          {
            key: 'D',
            text: 'Menyerahkan masalah perbedaan tersebut langsung kepada atasan agar atasan yang mengambil keputusan final',
            score: 2,
            explanationPolaPikir: 'Cenderung pasif dan melempar persoalan yang semestinya bisa diselesaikan di level rekan (Poin 2).'
          },
          {
            key: 'E',
            text: 'Mendukung rekan yang memiliki kedekatan pribadi dengan Anda agar ia merasa didukung',
            score: 1,
            explanationPolaPikir: 'Subjektif, partisan, dan bertentangan dengan prinsip profesionalitas ASN (Poin 1).'
          },
        ],
        generalExplanation: `Pada penilaian ${selectedTkp}, penguji BKN mencari kandidat yang proaktif, berorientasi solusi, serta mampu menjaga keharmonisan organisasi tanpa mengorbankan integritas dan target kinerja.`,
      });
    }
  }

  return fullQuestions;
}
