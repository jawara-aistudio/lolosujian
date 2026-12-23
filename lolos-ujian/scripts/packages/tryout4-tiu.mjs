import { makeTiu } from '../helpers/builder.mjs';

export function getTryout4Tiu() {
  return [
    // 31. Analogi 3 Kata
    makeTiu(
      31,
      'Kemampuan Verbal - Analogi Tiga Kata',
      'PILIH PADANAN HUBUNGAN YANG SETARA:\n\nAUDITOR : OPINI : LAPORAN KEUANGAN = HAKIM : ... : ...',
      [
        { key: 'A', text: 'Palu : Ruang Sidang', score: 0 },
        { key: 'B', text: 'Jaksa : Terdakwa', score: 0 },
        { key: 'C', text: 'Vonis : Perkara', score: 5 },
        { key: 'D', text: 'Saksi : Bukti', score: 0 },
        { key: 'E', text: 'Pasal : Penjara', score: 0 }
      ],
      'Hubungan: Profesi : Produk Keputusan/Evaluasi Akhir : Objek yang Diperiksa. Seorang auditor menerbitkan opini atas laporan keuangan yang diperiksanya, sebagaimana seorang hakim menjatuhkan vonis atas perkara yang diadilinya.',
      'C',
      'Profesi : Produk Evaluasi Akhir : Objek Pemeriksaan',
      'Auditor -> Opini -> Laporan Keuangan sejajar dengan Hakim -> Vonis -> Perkara.'
    ),

    // 32. Analogi Alat Ukur
    makeTiu(
      32,
      'Kemampuan Verbal - Analogi Instrumen',
      'ANEMOMETER : KECEPATAN ANGIN = SEISMOGRAF : ...',
      [
        { key: 'A', text: 'Tekanan Udara', score: 0 },
        { key: 'B', text: 'Curah Hujan', score: 0 },
        { key: 'C', text: 'Kelembapan Relatif', score: 0 },
        { key: 'D', text: 'Getaran Gempa', score: 5 },
        { key: 'E', text: 'Ketinggian Awan', score: 0 }
      ],
      'Hubungan Instrumen Pengukur dan Besaran/Fenomena Fisika yang Diukurnya: Anemometer mengukur kecepatan angin, sedangkan seismograf mengukur dan mencatat getaran gempa bumi (gelombang seismik).',
      'D',
      'Alat Ukur Ilmiah : Fenomena yang Diukur',
      'Seismo = gempa -> Seismograf mengukur getaran gempa.'
    ),

    // 33. Analogi Istilah Ekonomi
    makeTiu(
      33,
      'Kemampuan Verbal - Analogi Konseptual',
      'RESESI : PENURUNAN EKONOMI = INFLASI : ...',
      [
        { key: 'A', text: 'Kenaikan Harga Umum', score: 5 },
        { key: 'B', text: 'Penurunan Tarif Pajak', score: 0 },
        { key: 'C', text: 'Surplus Neraca Dagang', score: 0 },
        { key: 'D', text: 'Kestabilan Nilai Tukar', score: 0 },
        { key: 'E', text: 'Peningkatan Ekspor Jasa', score: 0 }
      ],
      'Hubungan Istilah Makroekonomi dan Definisi Intinya: Resesi adalah kondisi penurunan aktivitas ekonomi secara signifikan, sebagaimana inflasi adalah kondisi kenaikan harga barang dan jasa secara umum dan terus-menerus.',
      'A',
      'Istilah Ekonomi : Definisi Makroekonomi',
      'Inflasi = kenaikan harga umum secara terus-menerus.'
    ),

    // 34. Silogisme Kategoris
    makeTiu(
      34,
      'Kemampuan Verbal - Silogisme Kategoris',
      'Semua lulusan sekolah kedinasan diikat kontrak ikatan dinas selama lima tahun.\nSebagian pegawai di Direktorat Jenderal Pajak adalah lulusan sekolah kedinasan.\n\nKesimpulan yang paling sah secara logika formal adalah...',
      [
        { key: 'A', text: 'Semua pegawai di Direktorat Jenderal Pajak diikat kontrak ikatan dinas selama lima tahun', score: 0 },
        { key: 'B', text: 'Tidak ada pegawai non-kedinasan yang bekerja di Direktorat Jenderal Pajak', score: 0 },
        { key: 'C', text: 'Semua lulusan sekolah kedinasan ditempatkan di Direktorat Jenderal Pajak', score: 0 },
        { key: 'D', text: 'Sebagian pegawai di Direktorat Jenderal Pajak diikat kontrak ikatan dinas selama lima tahun', score: 5 },
        { key: 'E', text: 'Pegawai yang tidak terikat kontrak dinas pasti bekerja di luar Kementerian Keuangan', score: 0 }
      ],
      'Premis 1: Semua A adalah B (Universal Afirmatif). Premis 2: Sebagian C adalah A (Partikular Afirmatif). Sesuai hukum silogisme kategoris, kesimpulan yang sah adalah Partikular Afirmatif: Sebagian C adalah B.',
      'D',
      'Semua A -> B + Sebagian C -> A ==> Sebagian C -> B',
      'Hukum kuantor: premis memuat "Sebagian", maka kesimpulan wajib memuat "Sebagian".'
    ),

    // 35. Silogisme Hipotetis Rantai + Modus Tollens
    makeTiu(
      35,
      'Kemampuan Verbal - Silogisme Implikasi Rantai',
      'Jika realisasi penerimaan pajak melampaui target, maka defisit APBN menyusut.\nJika defisit APBN menyusut, maka penarikan pembiayaan utang baru berkurang.\nPada tahun berjalan, penarikan pembiayaan utang baru tidak berkurang.\n\nKesimpulan yang pasti benar adalah...',
      [
        { key: 'A', text: 'Realisasi penerimaan pajak melampaui target meski utang bertambah', score: 0 },
        { key: 'B', text: 'Defisit APBN menyusut tetapi tidak diikuti pengurangan utang baru', score: 0 },
        { key: 'C', text: 'Belanja pegawai pemerintah pusat mengalami pemotongan signifikan', score: 0 },
        { key: 'D', text: 'Pemerintah harus menaikkan tarif pajak pertambahan nilai tahun depan', score: 0 },
        { key: 'E', text: 'Realisasi penerimaan pajak tidak melampaui target', score: 5 }
      ],
      'Gunakan Silogisme Hipotetis: $P \\implies Q$ dan $Q \\implies R$, sehingga $P \\implies R$. Diketahui fakta $\\sim R$ (pembiayaan utang baru tidak berkurang). Dengan Modus Tollens, diperoleh $\\sim P$: Realisasi penerimaan pajak tidak melampaui target.',
      'E',
      'P -> Q -> R, ~R ==> ~P',
      'Rangkai sebab awal ke akibat akhir, lalu balik dengan negasi Modus Tollens.'
    ),

    // 36. Silogisme Ekuivalensi Disjungtif
    makeTiu(
      36,
      'Kemampuan Verbal - Ekuivalensi Logika',
      'Perhatikan pernyataan implikasi berikut:\n"Jika seorang peserta seleksi kedinasan lulus tes kesehatan, maka ia berhak mengikuti tes kesamaptaan."\n\nPernyataan manakah yang **ekuivalen** secara logika dengan pernyataan di atas?',
      [
        { key: 'A', text: 'Peserta seleksi kedinasan lulus tes kesehatan dan berhak mengikuti tes kesamaptaan', score: 0 },
        { key: 'B', text: 'Peserta seleksi kedinasan tidak lulus tes kesehatan, atau ia berhak mengikuti tes kesamaptaan', score: 5 },
        { key: 'C', text: 'Jika peserta tidak lulus tes kesehatan, maka ia pasti gugur pada tes wawancara', score: 0 },
        { key: 'D', text: 'Jika peserta berhak mengikuti tes kesamaptaan, maka ia pasti lulus tes kesehatan', score: 0 },
        { key: 'E', text: 'Peserta seleksi kedinasan lulus tes kesehatan atau tidak berhak mengikuti tes kesamaptaan', score: 0 }
      ],
      'Dalam logika matematika, pernyataan implikasi $P \\implies Q$ memiliki dua bentuk ekuivalensi utama:\n1) Kontraposisi: $\\sim Q \\implies \\sim P$\n2) Disjungsi: $\\sim P \\lor Q$.\nDengan $P$ = lulus tes kesehatan dan $Q$ = berhak ikut kesamaptaan, maka $\\sim P \\lor Q$ berbunyi: "Peserta tidak lulus tes kesehatan, atau ia berhak mengikuti tes kesamaptaan."',
      'B',
      'P -> Q ekuivalen dengan ~P v Q',
      'Ingat identitas sakti logika: "Jika P maka Q" = "Bukan P atau Q".'
    ),

    // 37. Silogisme Negasi Kuantor & De Morgan
    makeTiu(
      37,
      'Kemampuan Verbal - Negasi Pernyataan Berkuantor',
      'Tentukan ingkaran (negasi) yang sah dari pernyataan majemuk berikut:\n"Semua peserta seleksi STAN wajib mengumpulkan berkas fisik dan hadir tepat waktu."',
      [
        { key: 'A', text: 'Ada peserta seleksi STAN yang tidak wajib mengumpulkan berkas fisik atau tidak hadir tepat waktu', score: 5 },
        { key: 'B', text: 'Semua peserta seleksi STAN tidak wajib mengumpulkan berkas fisik dan tidak hadir tepat waktu', score: 0 },
        { key: 'C', text: 'Ada peserta seleksi STAN yang tidak wajib mengumpulkan berkas fisik dan tidak hadir tepat waktu', score: 0 },
        { key: 'D', text: 'Tidak ada peserta seleksi STAN yang mengumpulkan berkas fisik atau hadir tepat waktu', score: 0 },
        { key: 'E', text: 'Semua peserta seleksi STAN tidak hadir tepat waktu meskipun mengumpulkan berkas fisik', score: 0 }
      ],
      'Gunakan hukum negasi kuantor dan Hukum De Morgan:\n• Negasi "Semua" adalah "Ada / Beberapa".\n• Negasi konjungsi $(P \\land Q)$ adalah $(\\sim P \\lor \\sim Q)$ (kata "dan" berubah menjadi "atau").\nSehingga negasinya adalah: "Ada peserta seleksi STAN yang tidak wajib mengumpulkan berkas fisik **atau** tidak hadir tepat waktu."',
      'A',
      '~(Semua, P dan Q) = Ada, (~P atau ~Q)',
      'Dua perubahan wajib: "Semua" -> "Ada", dan "dan" -> "atau" (De Morgan).'
    ),

    // 38. Logika Analitis - Berjajar 6 Orang
    makeTiu(
      38,
      'Kemampuan Verbal - Logika Analitis Posisi Berjajar',
      'Enam taruna kedinasan (A, B, C, D, E, dan F) berdiri berjajar dari posisi nomor 1 (paling kiri) hingga nomor 6 (paling kanan) untuk pemeriksaan kerapian:\n• B berdiri di posisi paling kiri (nomor 1).\n• C berdiri tepat di antara A dan E.\n• E berdiri tepat di sebelah kiri F.\n• D berdiri tepat di sebelah kanan F.\n\nTaruna yang berdiri pada posisi nomor 4 dari kiri adalah...',
      [
        { key: 'A', text: 'A', score: 0 },
        { key: 'B', text: 'C', score: 0 },
        { key: 'C', text: 'E', score: 5 },
        { key: 'D', text: 'F', score: 0 },
        { key: 'E', text: 'D', score: 0 }
      ],
      'Susun posisi 1 sampai 6 secara bertahap:\n1) Posisi 1 = B.\n2) E tepat di kiri F dan D tepat di kanan F membentuk blok berurutan 3 orang: `[E - F - D]`.\n3) C tepat di antara A dan E. Karena kanan E sudah diisi F, maka C wajib di kiri E dan A di kiri C, sehingga terbentuk rangkaian 5 orang: `[A - C - E - F - D]`.\nUrutan lengkap dari posisi 1 hingga 6: **1=B, 2=A, 3=C, 4=E, 5=F, 6=D**. Posisi ke-4 adalah **E**.',
      'C',
      'Blok urutan: B - [A - C - E - F - D]',
      'Rangkai blok [E-F-D] lalu sambung [A-C] di kiri E -> posisi 4 adalah E.'
    ),

    // 39. Logika Analitis - Meja Bundar 6 Orang
    makeTiu(
      39,
      'Kemampuan Verbal - Logika Analitis Posisi Melingkar',
      'Enam orang auditor (P, Q, R, S, T, dan U) duduk mengelilingi sebuah meja bundar menghadap ke pusat meja:\n• P duduk tepat berhadapan dengan S.\n• Q duduk tepat di sebelah kanan P.\n• T duduk tepat di sebelah kiri S.\n• R duduk tepat di antara P dan U.\n\nAuditor yang duduk tepat berhadapan dengan Q adalah...',
      [
        { key: 'A', text: 'R', score: 0 },
        { key: 'B', text: 'T', score: 0 },
        { key: 'C', text: 'S', score: 0 },
        { key: 'D', text: 'U', score: 5 },
        { key: 'E', text: 'P', score: 0 }
      ],
      'Petakan 6 kursi melingkar searah jarum jam (1 sampai 6, menghadap ke tengah):\n• Tempatkan P di kursi 1, maka S tepat di seberangnya pada kursi 4.\n• Menghadap ke tengah, kanan kursi 1 adalah kursi 6, maka Q = kursi 6.\n• Kiri kursi 4 adalah kursi 5, maka T = kursi 5.\n• Kursi kosong tersisa adalah kursi 2 dan 3. Karena R duduk tepat di antara P (kursi 1) dan U, maka R = kursi 2 dan U = kursi 3.\nSusunan melingkar: 1=P, 2=R, 3=U, 4=S, 5=T, 6=Q. Auditor yang berhadapan dengan Q (kursi 6) adalah penghuni kursi 3, yaitu **U**.',
      'D',
      'Pasangan berhadapan (selisih 3 kursi): P-S, R-T, Q-U',
      'Kursi 1(P)-4(S), kursi 6(Q) & 5(T) di satu sisi, maka sisi lain 2(R) & 3(U) -> lawan Q adalah U.'
    ),

    // 40. Logika Analitis - Jadwal Mata Uji
    makeTiu(
      40,
      'Kemampuan Verbal - Logika Analitis Penjadwalan',
      'Lima mata uji kompetensi kedinasan (Akuntansi, Perpajakan, Kepabeanan, Hukum Keuangan, dan Statistik) dijadwalkan pada hari Senin sampai Jumat (satu mata uji per hari):\n• Hukum Keuangan dijadwalkan pada hari Senin.\n• Perpajakan dijadwalkan pada hari Rabu.\n• Statistik dijadwalkan tepat satu hari sebelum Akuntansi.\n• Kepabeanan tidak dijadwalkan pada hari Senin maupun hari Jumat.\n\nMata uji yang dijadwalkan pada hari Kamis adalah...',
      [
        { key: 'A', text: 'Akuntansi', score: 0 },
        { key: 'B', text: 'Kepabeanan', score: 0 },
        { key: 'C', text: 'Perpajakan', score: 0 },
        { key: 'D', text: 'Hukum Keuangan', score: 0 },
        { key: 'E', text: 'Statistik', score: 5 }
      ],
      'Petakan hari Senin s.d. Jumat:\n• Senin = Hukum Keuangan.\n• Rabu = Perpajakan.\nHari tersisa adalah Selasa, Kamis, dan Jumat.\nSyarat: Statistik tepat satu hari sebelum Akuntansi (membutuhkan 2 hari berurutan). Satu-satunya pasangan 2 hari berurutan yang tersisa adalah **Kamis dan Jumat**.\nMaka Kamis = **Statistik**, Jumat = Akuntansi, dan sisa hari Selasa = Kepabeanan (memenuhi syarat bukan Senin/Jumat).',
      'E',
      'Sen: Hukum, Sel: Kepabeanan, Rab: Perpajakan, Kam: Statistik, Jum: Akuntansi',
      'Blok 2 hari berurutan [Statistik - Akuntansi] hanya muat di Kamis-Jumat.'
    ),

    // 41. Logika Analitis - Pemeringkatan Skor
    makeTiu(
      41,
      'Kemampuan Verbal - Logika Analitis Pemeringkatan',
      'Lima peserta simulasi SKD (Dina, Fajar, Gilang, Hana, dan Ilham) memperoleh total skor yang seluruhnya berbeda:\n• Skor Fajar lebih tinggi daripada skor Gilang, tetapi lebih rendah daripada skor Hana.\n• Skor Ilham lebih tinggi daripada skor Dina, tetapi lebih rendah daripada skor Gilang.\n\nPeserta yang menempati peringkat ketiga dari atas (posisi tengah) adalah...',
      [
        { key: 'A', text: 'Fajar', score: 0 },
        { key: 'B', text: 'Gilang', score: 5 },
        { key: 'C', text: 'Hana', score: 0 },
        { key: 'D', text: 'Ilham', score: 0 },
        { key: 'E', text: 'Dina', score: 0 }
      ],
      'Ubah premis menjadi rantai pertidaksamaan dari skor tertinggi ke terendah:\n• Premis 1: $\\text{Hana} > \\text{Fajar} > \\text{Gilang}$.\n• Premis 2: $\\text{Gilang} > \\text{Ilham} > \\text{Dina}$.\nGabungkan kedua rantai melalui penghubung Gilang:\n$$\\text{Hana (1)} > \\text{Fajar (2)} > \\text{Gilang (3)} > \\text{Ilham (4)} > \\text{Dina (5)}$$.\nPeringkat ketiga (posisi tengah) adalah **Gilang**.',
      'B',
      'Hana > Fajar > Gilang > Ilham > Dina',
      'Gilang menjadi poros penghubung dua premis (2 orang di atasnya, 2 orang di bawahnya).'
    ),

    // 42. Berhitung Cepat Aljabar Faktorisasi
    makeTiu(
      42,
      'Kemampuan Numerik - Berhitung Cepat Aljabar',
      'Tentukan nilai eksak operasi aritmetika berikut tanpa menggunakan kalkulator:\n\n$$P = \\frac{785^2 - 215^2}{570 \\times 25}$$',
      [
        { key: 'A', text: '20', score: 0 },
        { key: 'B', text: '35', score: 0 },
        { key: 'C', text: '40', score: 5 },
        { key: 'D', text: '45', score: 0 },
        { key: 'E', text: '50', score: 0 }
      ],
      'Gunakan identitas selisih dua kuadrat $a^2 - b^2 = (a - b)(a + b)$:\n• $a - b = 785 - 215 = 570$\n• $a + b = 785 + 215 = 1.000$\nSubstitusikan ke pecahan:\n$$P = \\frac{570 \\times 1.000}{570 \\times 25} = \\frac{1.000}{25} = 40$$.',
      'C',
      'a^2 - b^2 = (a - b)(a + b)',
      'Coret faktor 570 di pembilang & penyebut, langsung hitung 1000 / 25 = 40.'
    ),

    // 43. Pecahan Istimewa & Persentase
    makeTiu(
      43,
      'Kemampuan Numerik - Persentase & Pecahan Istimewa',
      'Hitunglah hasil dari operasi persen istimewa berikut:\n\n$$Q = (37,5\\% \\times 64) + (16,666\\dots\\% \\times 72)$$',
      [
        { key: 'A', text: '28', score: 0 },
        { key: 'B', text: '32', score: 0 },
        { key: 'C', text: '34', score: 0 },
        { key: 'D', text: '36', score: 5 },
        { key: 'E', text: '42', score: 0 }
      ],
      'Konversikan persentase istimewa ke pecahan sederhana:\n• $37,5\\% = \\frac{3}{8} \\implies \\frac{3}{8} \\times 64 = 3 \\times 8 = 24$.\n• $16,666\\dots\\% = \\frac{1}{6} \\implies \\frac{1}{6} \\times 72 = 12$.\nJumlahkan kedua hasil: $Q = 24 + 12 = 36$.',
      'D',
      '37,5% = 3/8 dan 16,67% = 1/6',
      '24 + 12 = 36 dalam 10 detik tanpa perkalian desimal.'
    ),

    // 44. Bentuk Akar
    makeTiu(
      44,
      'Kemampuan Numerik - Operasi Bentuk Akar',
      'Nilai paling sederhana dari ekspresi bentuk akar berikut adalah...\n\n$$R = \\frac{\\sqrt{128} + \\sqrt{32}}{\\sqrt{8}}$$',
      [
        { key: 'A', text: '6', score: 5 },
        { key: 'B', text: '8', score: 0 },
        { key: 'C', text: '$4\\sqrt{2}$', score: 0 },
        { key: 'D', text: '$6\\sqrt{2}$', score: 0 },
        { key: 'E', text: '10', score: 0 }
      ],
      'Cara 1 (Sederhanakan akar): $\\sqrt{128} = 8\\sqrt{2}$, $\\sqrt{32} = 4\\sqrt{2}$, $\\sqrt{8} = 2\\sqrt{2}$. Maka $R = \\frac{8\\sqrt{2} + 4\\sqrt{2}}{2\\sqrt{2}} = \\frac{12\\sqrt{2}}{2\\sqrt{2}} = 6$.\nCara 2 (Distributif pembagian akar): $R = \\sqrt{\\frac{128}{8}} + \\sqrt{\\frac{32}{8}} = \\sqrt{16} + \\sqrt{4} = 4 + 2 = 6$.',
      'A',
      'sqrt(a)/sqrt(b) = sqrt(a/b)',
      'Bagi langsung di dalam akar: akar(16) + akar(4) = 4 + 2 = 6!'
    ),

    // 45. Sistem Persamaan Aljabar Simetris
    makeTiu(
      45,
      'Kemampuan Numerik - Aljabar Sistem Persamaan',
      'Jika diketahui dua persamaan linear:\n$$2x + 3y = 26$$\n$$3x + 2y = 24$$\n\nMaka nilai dari $x + y$ adalah...',
      [
        { key: 'A', text: '8', score: 0 },
        { key: 'B', text: '10', score: 5 },
        { key: 'C', text: '12', score: 0 },
        { key: 'D', text: '14', score: 0 },
        { key: 'E', text: '15', score: 0 }
      ],
      'Jumlahkan langsung kedua persamaan:\n$$(2x + 3y) + (3x + 2y) = 26 + 24$$\n$$5x + 5y = 50$$\n$$5(x + y) = 50 \\implies x + y = \\frac{50}{5} = 10$$.\n(Pengecekan: $x = 4, y = 6$ memenuhi kedua persamaan dan $4 + 6 = 10$).',
      'B',
      'Jumlahkan langsung kedua persamaan: 5(x + y) = 50',
      'Jangan cari x dan y satu per satu! Jumlahkan langsung: 50 / 5 = 10.'
    ),

    // 46. Eksponen
    makeTiu(
      46,
      'Kemampuan Numerik - Persamaan Eksponen',
      'Tentukan nilai bilangan $n$ yang memenuhi persamaan eksponen berikut:\n\n$$2^{3n - 1} = 32^{n - 1}$$',
      [
        { key: 'A', text: '0', score: 0 },
        { key: 'B', text: '1', score: 0 },
        { key: 'C', text: '2', score: 5 },
        { key: 'D', text: '3', score: 0 },
        { key: 'E', text: '4', score: 0 }
      ],
      'Samakan basis kedua ruas menjadi basis 2 (ingat $32 = 2^5$):\n$$2^{3n - 1} = (2^5)^{n - 1} = 2^{5n - 5}$$\nSamakan pangkatnya:\n$$3n - 1 = 5n - 5 \\implies 5 - 1 = 5n - 3n \\implies 4 = 2n \\implies n = 2$$.',
      'C',
      '32 = 2^5 -> samakan pangkat: 3n - 1 = 5(n - 1)',
      '3n - 1 = 5n - 5 -> 2n = 4 -> n = 2.'
    ),

    // 47. Perbandingan Kuantitatif X vs Y (Persentase)
    makeTiu(
      47,
      'Kemampuan Numerik - Perbandingan Kuantitatif',
      'Diketahui dua besaran kuantitatif:\n• $X = 33\\frac{1}{3}\\%$ dari $84$\n• $Y = 25\\%$ dari $112$\n\nHubungan yang paling tepat antara $X$ dan $Y$ adalah...',
      [
        { key: 'A', text: '$X > Y$', score: 0 },
        { key: 'B', text: '$X < Y$', score: 0 },
        { key: 'C', text: '$X = Y$', score: 5 },
        { key: 'D', text: '$2X = Y$', score: 0 },
        { key: 'E', text: 'Hubungan $X$ dan $Y$ tidak dapat ditentukan', score: 0 }
      ],
      'Hitung masing-masing menggunakan pecahan istimewa:\n• $33\\frac{1}{3}\\% = \\frac{1}{3}$, sehingga $X = \\frac{1}{3} \\times 84 = 28$.\n• $25\\% = \\frac{1}{4}$, sehingga $Y = \\frac{1}{4} \\times 112 = 28$.\nKarena keduanya bernilai 28, maka $X = Y$.',
      'C',
      'X = (1/3) x 84 = 28; Y = (1/4) x 112 = 28',
      '84/3 = 28 dan 112/4 = 28 -> X = Y.'
    ),

    // 48. Perbandingan Kuantitatif X vs Y (Interval Bilangan)
    makeTiu(
      48,
      'Kemampuan Numerik - Perbandingan Kuantitatif Interval',
      'Jika diketahui $-4 < a < -1$ dan $2 < b < 5$, serta didefinisikan:\n• $X = a \\cdot b$\n• $Y = b - a$\n\nManakah pernyataan perbandingan yang selalu bernilai benar?',
      [
        { key: 'A', text: '$X > Y$', score: 0 },
        { key: 'B', text: '$X < Y$', score: 5 },
        { key: 'C', text: '$X = Y$', score: 0 },
        { key: 'D', text: '$X + Y > 0$', score: 0 },
        { key: 'E', text: 'Hubungan $X$ dan $Y$ tidak dapat ditentukan', score: 0 }
      ],
      'Analisis tanda bilangan tanpa perlu menghitung rentang rumit:\n• Karena $a$ selalu negatif dan $b$ selalu positif, maka hasil kalinya $X = a \\cdot b$ **selalu negatif** ($X < 0$).\n• Karena $b$ positif dan $a$ negatif, maka $Y = b - a = b + (-a)$ merupakan penjumlahan dua bilangan positif, sehingga $Y$ **selalu positif** ($Y > 0$).\nBilangan negatif selalu lebih kecil dari bilangan positif, maka pasti $X < Y$.',
      'B',
      'Analisis Tanda: Negatif x Positif = Negatif (< 0); Positif - Negatif = Positif (> 0)',
      'Cukup cek tanda: X selalu negatif, Y selalu positif -> pasti X < Y.'
    ),

    // 49. Perbandingan Kuantitatif X vs Y (Sifat Akar)
    makeTiu(
      49,
      'Kemampuan Numerik - Perbandingan Kuantitatif Akar',
      'Diberikan nilai:\n• $X = \\sqrt{169} + \\sqrt{225}$\n• $Y = \\sqrt{169 + 225}$\n\nHubungan yang benar antara $X$ dan $Y$ adalah...',
      [
        { key: 'A', text: '$X > Y$', score: 5 },
        { key: 'B', text: '$X < Y$', score: 0 },
        { key: 'C', text: '$X = Y$', score: 0 },
        { key: 'D', text: '$X = 2Y$', score: 0 },
        { key: 'E', text: 'Hubungan $X$ dan $Y$ tidak dapat ditentukan', score: 0 }
      ],
      'Hitung masing-masing nilai (hati-hati jebakan $\\sqrt{a} + \\sqrt{b} \\neq \\sqrt{a+b}$):\n• $X = \\sqrt{169} + \\sqrt{225} = 13 + 15 = 28$.\n• $Y = \\sqrt{169 + 225} = \\sqrt{394}$. Karena $394 < 400$, maka $Y < \\sqrt{400} = 20$.\nJelas $28 > 20 > Y$, sehingga $X > Y$.',
      'A',
      'Untuk a, b > 0 selalu berlaku: sqrt(a) + sqrt(b) > sqrt(a + b)',
      'Teorema aljabar: untuk bilangan positif, akar(a) + akar(b) SELALU > akar(a+b).'
    ),

    // 50. Deret Angka Bertingkat
    makeTiu(
      50,
      'Kemampuan Numerik - Deret Angka Bertingkat',
      'Tentukan bilangan yang tepat untuk melanjutkan barisan berikut:\n\n$$4,\\; 7,\\; 13,\\; 22,\\; 34,\\; \\dots$$',
      [
        { key: 'A', text: '45', score: 0 },
        { key: 'B', text: '46', score: 0 },
        { key: 'C', text: '48', score: 0 },
        { key: 'D', text: '49', score: 5 },
        { key: 'E', text: '52', score: 0 }
      ],
      'Hitung selisih antar suku yang berdekatan:\n• $7 - 4 = +3$\n• $13 - 7 = +6$\n• $22 - 13 = +9$\n• $34 - 22 = +12$\nSelisih membentuk kelipatan 3 (bertambah $+3$ tiap langkah), sehingga selisih berikutnya adalah $+15$.\nSuku selanjutnya: $34 + 15 = 49$.',
      'D',
      'Deret tingkat dua dengan beda bertingkat +3, +6, +9, +12, +15',
      '34 + 15 = 49.'
    ),

    // 51. Deret Dua Larik Selang-Seling
    makeTiu(
      51,
      'Kemampuan Numerik - Deret Dua Larik Geometri',
      'Bilangan berikutnya dari deret selang-seling berikut adalah...\n\n$$81,\\; 4,\\; 27,\\; 12,\\; 9,\\; 36,\\; 3,\\; \\dots$$',
      [
        { key: 'A', text: '1', score: 0 },
        { key: 'B', text: '72', score: 0 },
        { key: 'C', text: '84', score: 0 },
        { key: 'D', text: '96', score: 0 },
        { key: 'E', text: '108', score: 5 }
      ],
      'Pisahkan deret menjadi dua larik berselang:\n• Larik posisi ganjil (1, 3, 5, 7): $81, 27, 9, 3$ (pola dibagi 3).\n• Larik posisi genap (2, 4, 6, 8): $4, 12, 36, \\dots$ (pola dikali 3).\nSuku yang ditanyakan adalah posisi ke-8 (larik genap): $36 \\times 3 = 108$.',
      'E',
      'Larik ganjil (:3) dan larik genap (x3)',
      'Suku ke-8 milik larik genap: 36 x 3 = 108.'
    ),

    // 52. Deret Fibonacci Variasi (Lucas)
    makeTiu(
      52,
      'Kemampuan Numerik - Deret Fibonacci Variasi',
      'Tentukan suku selanjutnya dari barisan bilangan berikut:\n\n$$1,\\; 3,\\; 4,\\; 7,\\; 11,\\; 18,\\; 29,\\; \\dots$$',
      [
        { key: 'A', text: '44', score: 0 },
        { key: 'B', text: '47', score: 5 },
        { key: 'C', text: '49', score: 0 },
        { key: 'D', text: '51', score: 0 },
        { key: 'E', text: '54', score: 0 }
      ],
      'Pola Fibonacci (Barisan Lucas), setiap suku merupakan hasil penjumlahan dua suku tepat sebelumnya:\n• $1 + 3 = 4$\n• $3 + 4 = 7$\n• $4 + 7 = 11$\n• $7 + 11 = 18$\n• $11 + 18 = 29$\nSuku selanjutnya: $18 + 29 = 47$.',
      'B',
      'U_n = U_(n-1) + U_(n-2)',
      'Jumlahkan dua angka terakhir: 18 + 29 = 47.'
    ),

    // 53. Deret Operasi Bergantian
    makeTiu(
      53,
      'Kemampuan Numerik - Deret Operasi Bergantian',
      'Angka yang tepat untuk melengkapi deret berikut adalah...\n\n$$5,\\; 10,\\; 8,\\; 16,\\; 14,\\; 28,\\; 26,\\; \\dots$$',
      [
        { key: 'A', text: '24', score: 0 },
        { key: 'B', text: '48', score: 0 },
        { key: 'C', text: '52', score: 5 },
        { key: 'D', text: '54', score: 0 },
        { key: 'E', text: '56', score: 0 }
      ],
      'Amati pola operasi berpasangan secara bergantian ($\\times 2$, lalu $- 2$):\n• $5 \\times 2 = 10$\n• $10 - 2 = 8$\n• $8 \\times 2 = 16$\n• $16 - 2 = 14$\n• $14 \\times 2 = 28$\n• $28 - 2 = 26$\nOperasi berikutnya adalah $\\times 2$: $26 \\times 2 = 52$.',
      'C',
      'Pola operasi bergantian: x2, -2, x2, -2, ...',
      'Setelah 28 - 2 = 26, langkah berikut x2 -> 26 x 2 = 52.'
    ),

    // 54. Deret Huruf Dua Larik
    makeTiu(
      54,
      'Kemampuan Numerik - Deret Huruf Dua Larik',
      'Tentukan huruf yang tepat untuk melanjutkan seri alfabet berikut:\n\nB, Z, D, X, G, V, K, ...',
      [
        { key: 'A', text: 'T', score: 5 },
        { key: 'B', text: 'S', score: 0 },
        { key: 'C', text: 'U', score: 0 },
        { key: 'D', text: 'P', score: 0 },
        { key: 'E', text: 'R', score: 0 }
      ],
      'Pisahkan menjadi dua larik huruf:\n• Larik posisi ganjil (1, 3, 5, 7): B(2), D(4, +2), G(7, +3), K(11, +4).\n• Larik posisi genap (2, 4, 6, 8): Z(26), X(24, -2), V(22, -2), berikutnya $22 - 2 = 20$.\nHuruf urutan ke-20 dalam alfabet adalah **T**.',
      'A',
      'Larik genap mundur tetap -2: Z(26) -> X(24) -> V(22) -> T(20)',
      'Abaikan larik ganjil, fokus larik genap: Z, X, V, mundur 2 huruf = T.'
    ),

    // 55. Soal Cerita - Perbandingan Berbalik Nilai Proyek Terhenti
    makeTiu(
      55,
      'Kemampuan Numerik - Perbandingan Berbalik Nilai',
      'Proyek renovasi gedung arsip Kantor Pelayanan Pajak direncanakan selesai dalam 45 hari oleh 20 orang pekerja. Setelah pekerjaan berjalan selama 15 hari, proyek terpaksa dihentikan selama 6 hari karena revisi struktur fondasi. Agar renovasi tetap selesai tepat sesuai jadwal semula, berapa orang pekerja tambahan yang dibutuhkan?',
      [
        { key: 'A', text: '4 orang', score: 0 },
        { key: 'B', text: '5 orang', score: 5 },
        { key: 'C', text: '6 orang', score: 0 },
        { key: 'D', text: '8 orang', score: 0 },
        { key: 'E', text: '10 orang', score: 0 }
      ],
      'Langkah sistematis beban kerja (hari-orang):\n• Sisa hari rencana awal $= 45 - 15 = 30$ hari.\n• Sisa beban pekerjaan $= 30 \\times 20 = 600$ hari-orang.\n• Sisa hari kerja aktif setelah terhenti 6 hari $= 30 - 6 = 24$ hari.\n• Total pekerja dibutuhkan $= \\frac{600}{24} = 25$ pekerja.\n• Tambahan pekerja $= 25 - 20 = 5$ orang.',
      'B',
      'Tambahan = (Hari Terhenti x Pekerja Awal) / Sisa Hari Aktif',
      'Rumus kilat: (6 x 20) / (45 - 15 - 6) = 120 / 24 = 5 orang!'
    ),

    // 56. Soal Cerita - Kecepatan Rata-Rata Harmonik
    makeTiu(
      56,
      'Kemampuan Numerik - Kecepatan Rata-Rata Gabungan',
      'Sebuah mobil dinas inspeksi berangkat dari Kota M menuju Kota N yang berjarak 120 km dengan kecepatan konstan 60 km/jam. Setelah meninjau lokasi, mobil langsung kembali dari Kota N ke Kota M melalui rute yang sama dengan kecepatan konstan 40 km/jam. Berapakah kecepatan rata-rata mobil tersebut selama seluruh perjalanan pulang-pergi?',
      [
        { key: 'A', text: '45 km/jam', score: 0 },
        { key: 'B', text: '46 km/jam', score: 0 },
        { key: 'C', text: '48 km/jam', score: 5 },
        { key: 'D', text: '50 km/jam', score: 0 },
        { key: 'E', text: '52 km/jam', score: 0 }
      ],
      'Jebakan umum: Kecepatan rata-rata BUKAN $(60 + 40)/2 = 50$ km/jam karena waktu tempuh pergi dan pulang berbeda.\n• Waktu pergi: $t_1 = \\frac{120}{60} = 2$ jam.\n• Waktu pulang: $t_2 = \\frac{120}{40} = 3$ jam.\n• Total jarak $= 120 + 120 = 240$ km; total waktu $= 2 + 3 = 5$ jam.\n• Kecepatan rata-rata $= \\frac{240}{5} = 48$ km/jam.',
      'C',
      'v_rata = (2 x v1 x v2) / (v1 + v2) untuk jarak sama',
      'Rumus harmonik: (2 x 60 x 40) / (60 + 40) = 4800 / 100 = 48 km/jam.'
    ),

    // 57. Soal Cerita - Aritmetika Sosial Bruto, Netto, Tara & Laba
    makeTiu(
      57,
      'Kemampuan Numerik - Aritmetika Sosial (Bruto, Netto, Tara)',
      'Koperasi mahasiswa kedinasan membeli 5 karung beras dengan bruto 50 kg per karung dan tara 2% seharga total Rp 2.940.000. Apabila koperasi menargetkan keuntungan sebesar 20% dari total modal pembelian, berapakah harga jual beras per kilogram netto?',
      [
        { key: 'A', text: 'Rp 12.000', score: 0 },
        { key: 'B', text: 'Rp 13.200', score: 0 },
        { key: 'C', text: 'Rp 14.000', score: 0 },
        { key: 'D', text: 'Rp 14.400', score: 5 },
        { key: 'E', text: 'Rp 15.000', score: 0 }
      ],
      'Langkah penyelesaian runtut:\n• Tara 2% dari 50 kg $= 1$ kg, sehingga Netto per karung $= 50 - 1 = 49$ kg.\n• Total berat netto 5 karung $= 5 \\times 49 = 245$ kg.\n• Harga beli per kg netto $= \\frac{2.940.000}{245} = \\text{Rp } 12.000$.\n• Harga jual dengan laba 20% $= 120\\% \\times 12.000 = 1,2 \\times 12.000 = \\text{Rp } 14.400$.',
      'D',
      'Netto = Bruto x (1 - %Tara); Harga Jual = (Modal / Total Netto) x (1 + %Laba)',
      '2.940.000 / 245 = 12.000 -> tambah 20% (+2.400) = Rp 14.400.'
    ),

    // 58. Soal Cerita - Statistik Perbandingan Jumlah Kelompok
    makeTiu(
      58,
      'Kemampuan Numerik - Statistik Rata-Rata Gabungan',
      'Nilai rata-rata subtes TIU peserta kelas A adalah 135, sedangkan nilai rata-rata subtes TIU peserta kelas B adalah 150. Apabila kedua kelas digabungkan, nilai rata-rata gabungannya menjadi 141. Perbandingan jumlah peserta kelas A terhadap jumlah peserta kelas B ($n_A : n_B$) adalah...',
      [
        { key: 'A', text: '3 : 2', score: 5 },
        { key: 'B', text: '2 : 3', score: 0 },
        { key: 'C', text: '3 : 4', score: 0 },
        { key: 'D', text: '4 : 3', score: 0 },
        { key: 'E', text: '5 : 3', score: 0 }
      ],
      'Gunakan rumus rata-rata gabungan:\n$$141(n_A + n_B) = 135 n_A + 150 n_B$$\n$$141 n_A - 135 n_A = 150 n_B - 141 n_B$$\n$$6 n_A = 9 n_B \\implies \\frac{n_A}{n_B} = \\frac{9}{6} = \\frac{3}{2}$$.\nJadi perbandingan $n_A : n_B = 3 : 2$.',
      'A',
      'Metode Selisih Silang: nA : nB = |Xb - Xgab| : |Xgab - Xa|',
      'Selisih silang: (150 - 141) : (141 - 135) = 9 : 6 = 3 : 2 dalam 5 detik!'
    ),

    // 59. Soal Cerita - Himpunan Diagram Venn (Twist "Hanya A")
    makeTiu(
      59,
      'Kemampuan Numerik - Himpunan & Diagram Venn',
      'Dari hasil survei terhadap 80 mahasiswa sekolah kedinasan, diketahui bahwa 48 mahasiswa menyukai mata kuliah Akuntansi, 42 mahasiswa menyukai Perpajakan, dan 10 mahasiswa tidak menyukai keduanya. Berapa banyak mahasiswa yang **hanya** menyukai Akuntansi (tidak menyukai Perpajakan)?',
      [
        { key: 'A', text: '18 orang', score: 0 },
        { key: 'B', text: '20 orang', score: 0 },
        { key: 'C', text: '22 orang', score: 0 },
        { key: 'D', text: '24 orang', score: 0 },
        { key: 'E', text: '28 orang', score: 5 }
      ],
      'Langkah 1 — Cari yang menyukai keduanya ($x$):\n$$\\text{Total} = n(A) + n(P) - x + n(\\text{Luar})$$\n$$80 = 48 + 42 - x + 10 \\implies 80 = 100 - x \\implies x = 20 \\text{ orang}$$.\nLangkah 2 — Hati-hati! Yang ditanya adalah yang **hanya** menyukai Akuntansi:\n$$\\text{Hanya Akuntansi} = 48 - 20 = 28 \\text{ orang}$$.',
      'E',
      'Irisan = (A + B + Luar) - Total; Hanya A = A - Irisan',
      'Irisan = 100 - 80 = 20. Jangan pilih 20! Hanya Akuntansi = 48 - 20 = 28.'
    ),

    // 60. Soal Cerita - Kaidah Pencacahan Bilangan Ganjil
    makeTiu(
      60,
      'Kemampuan Numerik - Kaidah Pencacahan & Permutasi',
      'Dari himpunan angka $\\{1, 2, 3, 4, 5\\}$ akan disusun kode identifikasi berupa bilangan **ganjil** yang terdiri atas 3 angka **berbeda**. Berapa banyak bilangan berbeda yang dapat dibentuk?',
      [
        { key: 'A', text: '24 bilangan', score: 0 },
        { key: 'B', text: '36 bilangan', score: 5 },
        { key: 'C', text: '45 bilangan', score: 0 },
        { key: 'D', text: '60 bilangan', score: 0 },
        { key: 'E', text: '75 bilangan', score: 0 }
      ],
      'Isi slot dengan syarat khusus terlebih dahulu (digit satuan harus ganjil):\n• Digit satuan (harus ganjil dari $\\{1, 3, 5\\}$): ada **3 pilihan**.\n• Digit ratusan (sisa dari 5 angka setelah dipakai 1 di satuan): ada **4 pilihan**.\n• Digit puluhan (sisa angka yang belum dipakai): ada **3 pilihan**.\nTotal bilangan $= 4 \\times 3 \\times 3 = 36$ bilangan.',
      'B',
      'Kaidah Perkalian Slot Bersyarat: (Ratusan) x (Puluhan) x (Satuan Ganjil)',
      'Kunci digit satuan dulu (3 angka ganjil), sisanya 4 x 3 -> 4 x 3 x 3 = 36.'
    ),

    // 61. Geometri - Persentase Perubahan Luas
    makeTiu(
      61,
      'Kemampuan Numerik - Geometri Perubahan Skala',
      'Apabila panjang setiap sisi sebuah ruangan arsip berbentuk persegi diperbesar sebesar 20% dari ukuran semula, berapakah persentase peningkatan luas ruangan arsip tersebut?',
      [
        { key: 'A', text: '20%', score: 0 },
        { key: 'B', text: '36%', score: 0 },
        { key: 'C', text: '40%', score: 0 },
        { key: 'D', text: '44%', score: 5 },
        { key: 'E', text: '48%', score: 0 }
      ],
      'Misalkan sisi awal $s = 10$, maka luas awal $L_1 = 10 \\times 10 = 100$.\nSetelah naik 20%, sisi baru $s_2 = 10 + 2 = 12$, sehingga luas baru $L_2 = 12 \\times 12 = 144$.\nPersentase kenaikan luas $= \\frac{144 - 100}{100} \\times 100\\% = 44\\%$.',
      'D',
      'Kenaikan Luas = (1 + p)^2 - 1 = 2p + p^2',
      'Pakai angka permisalan s = 10 -> s_baru = 12 -> luas 100 ke 144 = naik 44%!'
    ),

    // 62. Figural - Analogi Transformasi Rotasi & Elemen
    makeTiu(
      62,
      'Kemampuan Figural - Analogi Transformasi Pola',
      'Perhatikan aturan transformasi figural berikut:\nGambar awal berupa tanda panah mengarah ke **Utara (atas)** dengan **1 titik hitam** di sampingnya berubah menjadi tanda panah mengarah ke **Timur (kanan)** dengan **2 titik putih**.\n\nJika aturan transformasi yang sama persis diterapkan pada gambar tanda panah mengarah ke **Timur (kanan)** dengan **2 titik putih**, maka hasil perubahannya adalah...',
      [
        { key: 'A', text: 'Tanda panah mengarah ke Utara (atas) dengan 3 titik hitam', score: 0 },
        { key: 'B', text: 'Tanda panah mengarah ke Barat (kiri) dengan 3 titik putih', score: 0 },
        { key: 'C', text: 'Tanda panah mengarah ke Selatan (bawah) dengan 3 titik hitam', score: 5 },
        { key: 'D', text: 'Tanda panah mengarah ke Selatan (bawah) dengan 1 titik hitam', score: 0 },
        { key: 'E', text: 'Tanda panah mengarah ke Barat (kiri) dengan 2 titik hitam', score: 0 }
      ],
      'Identifikasi 3 aturan perubahan simultan dari pasangan pertama:\n1) Arah panah berputar $90^\\circ$ searah jarum jam (Utara $\\to$ Timur), maka Timur $\\to$ **Selatan (bawah)**.\n2) Jumlah titik bertambah 1 ($1 \\to 2$), maka $2 \\to$ **3 titik**.\n3) Warna titik bertukar/inversi (hitam $\\to$ putih), maka putih $\\to$ **hitam**.\nHasil: Tanda panah mengarah ke Selatan (bawah) dengan 3 titik hitam.',
      'C',
      'Rotasi +90 derajat CW + Jumlah(+1) + Inversi Warna',
      'Timur + 90 CW = Selatan; 2 putih -> 3 hitam.'
    ),

    // 63. Figural - Serial Matriks 3x3
    makeTiu(
      63,
      'Kemampuan Figural - Matriks Pola 3x3',
      'Perhatikan susunan pola matriks $3 \\times 3$ berikut:\n• Baris 1: [Lingkaran, 1 garis] | [Persegi, 2 garis] | [Segitiga, 3 garis]\n• Baris 2: [Persegi, 3 garis] | [Segitiga, 1 garis] | [Lingkaran, 2 garis]\n• Baris 3: [Segitiga, 2 garis] | [Lingkaran, 3 garis] | [ ? ]\n\nElemen visual yang paling tepat untuk mengisi kotak kosong [ ? ] pada pojok kanan bawah adalah...',
      [
        { key: 'A', text: 'Persegi dengan 1 garis', score: 5 },
        { key: 'B', text: 'Persegi dengan 2 garis', score: 0 },
        { key: 'C', text: 'Lingkaran dengan 1 garis', score: 0 },
        { key: 'D', text: 'Segitiga dengan 1 garis', score: 0 },
        { key: 'E', text: 'Persegi dengan 3 garis', score: 0 }
      ],
      'Matriks mengikuti prinsip *Latin Square* pada setiap baris dan kolom (masing-masing bangun dan jumlah garis muncul tepat satu kali per baris dan per kolom):\n• Pada Baris 3 sudah ada Segitiga dan Lingkaran, maka bangun yang belum ada adalah **Persegi**.\n• Pada Baris 3 sudah ada 2 garis dan 3 garis, maka jumlah garis yang belum ada adalah **1 garis**.\nPengecekan Kolom 3: sudah ada Segitiga (3 garis) dan Lingkaran (2 garis) -> konsisten memerlukan **Persegi dengan 1 garis**.',
      'A',
      'Prinsip Latin Square Baris & Kolom (Bangun unik + Garis unik)',
      'Cari bentuk dan jumlah garis yang belum muncul di Baris 3 -> Persegi, 1 garis.'
    ),

    // 64. Figural - Ketidaksamaan Sifat Geometri Ruang
    makeTiu(
      64,
      'Kemampuan Figural - Ketidaksamaan Bangun Ruang',
      'Di antara lima bangun ruang tiga dimensi berikut, manakah yang **berbeda** karakteristik geometrisnya dibandingkan keempat bangun lainnya?',
      [
        { key: 'A', text: 'Kubus', score: 0 },
        { key: 'B', text: 'Balok', score: 0 },
        { key: 'C', text: 'Prisma segitiga', score: 0 },
        { key: 'D', text: 'Limas segi empat', score: 0 },
        { key: 'E', text: 'Tabung (Silinder)', score: 5 }
      ],
      'Kubus, balok, prisma segitiga, dan limas segi empat seluruhnya merupakan bangun ruang **sisi datar (polihedron)** yang dibatasi oleh bidang datar poligon serta memiliki rusuk lurus dan titik sudut. Hanya **Tabung (Silinder)** yang merupakan bangun ruang **sisi lengkung** dan tidak memiliki titik sudut.',
      'E',
      'Polihedron (sisi datar & bertitik sudut) vs Bangun Sisi Lengkung',
      'Tabung adalah satu-satunya bangun ruang sisi lengkung tanpa titik sudut.'
    ),

    // 65. Figural - Jaring-Jaring Kubus Pola Tangga 2-2-2
    makeTiu(
      65,
      'Kemampuan Figural - Jaring-Jaring Kubus 3D',
      'Sebuah jaring-jaring kubus disusun dalam pola tangga 2-2-2 bernomor 1 hingga 6:\n• Baris 1: Kotak 1 (kolom 1) dan Kotak 2 (kolom 2).\n• Baris 2: Kotak 3 (kolom 2, tepat di bawah Kotak 2) dan Kotak 4 (kolom 3, di kanan Kotak 3).\n• Baris 3: Kotak 5 (kolom 3, tepat di bawah Kotak 4) dan Kotak 6 (kolom 4, di kanan Kotak 5).\n\nApabila jaring-jaring tangga tersebut dilipat menjadi kubus tertutup sempurna, sisi yang berada tepat **berhadapan** dengan Kotak 2 adalah...',
      [
        { key: 'A', text: 'Kotak 1', score: 0 },
        { key: 'B', text: 'Kotak 3', score: 0 },
        { key: 'C', text: 'Kotak 4', score: 0 },
        { key: 'D', text: 'Kotak 5', score: 5 },
        { key: 'E', text: 'Kotak 6', score: 0 }
      ],
      'Jadikan Kotak 3 sebagai alas (Bawah):\n• Kotak 2 (utara Kotak 3) terlipat menjadi sisi **Utara**.\n• Kotak 1 (barat Kotak 2) terlipat mengelilingi menjadi sisi **Barat**.\n• Kotak 4 (timur Kotak 3) terlipat menjadi sisi **Timur**.\n• Kotak 5 (selatan Kotak 4) terlipat mengelilingi menjadi sisi **Selatan**.\n• Kotak 6 (kanan Kotak 5) terlipat menutup bagian **Atas**.\nPasangan sisi berhadapan: 1 ↔ 4 (Barat-Timur), **2 ↔ 5 (Utara-Selatan)**, dan 3 ↔ 6 (Bawah-Atas). Jadi lawan Kotak 2 adalah **Kotak 5**.',
      'D',
      'Pola tangga 2-2-2 kubus: pasangan berhadapan berselisih 3 (1-4, 2-5, 3-6)',
      'Pada jaring tangga 2-2-2, setiap sisi berhadapan dengan sisi nomor k+3 -> 2 lawan 5!'
    )
  ];
}
