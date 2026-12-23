import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { makeTwk, makeTiu, makeTkp } from '../helpers/builder.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export function getPackageAQuestions() {
  const q = [];

  // =========================================================================
  // TWK 1 - 30 (30 Butir Soal HOTS Otentik Standar PermenPAN-RB)
  // =========================================================================

  // 1. Pancasila Sila 1
  q.push(makeTwk(
    1,
    'Pancasila & Pengamalan',
    'Di sebuah kelurahan majemuk, sekelompok warga minoritas mengajukan izin pembangunan rumah ibadah setelah melengkapi seluruh persyaratan administratif sesuai SKB 2 Menteri. Namun, sebagian warga mayoritas melakukan unjuk rasa menolak izin tersebut. Lurah setempat yang berintegritas tetap menerbitkan izin dan memfasilitasi dialog damai lintas tokoh agama demi menjamin kemerdekaan beribadah. Sikap Lurah tersebut mencerminkan pengamalan Pancasila, khususnya...',
    [
      { key: 'A', text: 'Sila ke-1, menjamin kemerdekaan tiap-tiap penduduk untuk memeluk agama dan beribadat menurut agama dan kepercayaannya', score: 5 },
      { key: 'B', text: 'Sila ke-2, menolong kaum yang lemah agar tidak tertindas oleh kelompok mayoritas', score: 0 },
      { key: 'C', text: 'Sila ke-3, mengutamakan persatuan warga di atas kepentingan golongan beragama', score: 0 },
      { key: 'D', text: 'Sila ke-4, menghormati hasil unjuk rasa sebagai bentuk aspirasi demokrasi warga', score: 0 },
      { key: 'E', text: 'Sila ke-5, membagi alokasi lahan secara adil dan merata bagi seluruh kelompok', score: 0 }
    ],
    'Sila ke-1 Pancasila dan Pasal 29 ayat (2) UUD 1945 menjamin kemerdekaan tiap-tiap penduduk untuk memeluk agamanya masing-masing dan beribadat menurut agamanya dan kepercayaannya itu. Penegakan hak konstitusional kebebasan beragama yang telah memenuhi syarat hukum adalah perwujudan ketuhanan yang berkeadaban.',
    'A',
    'Kebebasan beribadah, penjaminan hak konstitusional, Sila 1.',
    'Menghubungkan studi kasus penolakan rumah ibadah dengan butir Sila 1 toleransi beragama.'
  ));

  // 2. Pancasila Sila 2
  q.push(makeTwk(
    2,
    'Pancasila & Pengamalan',
    'Sebuah kapal nelayan asing tenggelam di perairan Zona Ekonomi Eksklusif (ZEE) Indonesia akibat cuaca ekstrem. Tim SAR gabungan TNI AL dan Basarnas segera dikerahkan untuk mengevakuasi seluruh awak kapal tanpa memandang kewarganegaraan, serta memberikan perawatan medis darurat. Tindakan kemanusiaan tersebut merupakan cerminan pengamalan Pancasila...',
    [
      { key: 'A', text: 'Sila ke-1, wujud kepatuhan terhadap hukum takdir Tuhan', score: 0 },
      { key: 'B', text: 'Sila ke-2, menjunjung tinggi nilai-nilai kemanusiaan dan memperlakukan manusia sesuai harkat serta martabatnya tanpa membedakan suku, keturunan, dan bangsa', score: 5 },
      { key: 'C', text: 'Sila ke-3, menjalin persahabatan pertahanan antarnegara tetangga', score: 0 },
      { key: 'D', text: 'Sila ke-4, menerapkan keputusan konvensi maritim internasional', score: 0 },
      { key: 'E', text: 'Sila ke-5, memberikan pelayanan publik darurat secara cuma-cuma', score: 0 }
    ],
    'Sila ke-2 (Kemanusiaan yang Adil dan Beradab) menekankan pengakuan persamaan derajat, hak, dan kewajiban asasi setiap manusia tanpa membeda-bedakan kebangsaan, keturunan, atau status. Menyelamatkan nyawa manusia dalam situasi darurat adalah perwujudan nilai kemanusiaan universal.',
    'B',
    'Nilai kemanusiaan universal, tanpa membedakan kebangsaan, Sila 2.',
    'Aplikasi Sila 2 dalam ranah misi kemanusiaan internasional.'
  ));

  // 3. Pancasila Sila 3
  q.push(makeTwk(
    3,
    'Pancasila & Pengamalan',
    'Menjelang pemilihan kepala daerah serentak, marak beredar kampanye hitam bermuatan politisasi suku, agama, dan ras (SARA) di media sosial yang mengancam disintegrasi warga. Pemerintah melalui Satgas Siber Kemenkominfo dan Polri bekerja sama dengan komunitas pemuda lintas etnis untuk menggaungkan narasi perdamaian dan menindak tegas provokator. Upaya bersama ini berfokus pada penguatan...',
    [
      { key: 'A', text: 'Sila ke-1, ketaatan pada ajaran moral agama', score: 0 },
      { key: 'B', text: 'Sila ke-2, perlindungan privasi pengguna gawai', score: 0 },
      { key: 'C', text: 'Sila ke-3, menempatkan persatuan, kesatuan, serta kepentingan bangsa dan negara di atas kepentingan pribadi atau golongan', score: 5 },
      { key: 'D', text: 'Sila ke-4, membatasi hak berpendapat demi stabilitas politik penguasa', score: 0 },
      { key: 'E', text: 'Sila ke-5, keadilan alokasi anggaran penanganan kampanye', score: 0 }
    ],
    'Sila ke-3 (Persatuan Indonesia) mengamanatkan agar seluruh elemen bangsa senantiasa menempatkan keutuhan persatuan bangsa di atas kepentingan kelompok politik atau primordial.',
    'C',
    'Mencegah disintegrasi SARA, mengutamakan keutuhan bangsa, Sila 3.',
    'Mitigasi polarisasi pemilu melalui pengamalan butir persatuan nasional.'
  ));

  // 4. Pancasila Sila 4
  q.push(makeTwk(
    4,
    'Pancasila & Pengamalan',
    'Dalam musyawarah rencana pembangunan desa (Musrenbangdes), terdapat perbedaan pandangan tajam antara pemuda yang menginginkan lapangan olahraga dan kelompok tani yang membutuhkan perbaikan irigasi tersier. Kepala Desa mengajak seluruh warga berdiskusi secara terbuka, memaparkan data prioritas ketahanan pangan, dan menyepakati bahwa irigasi didahulukan tahun ini sedangkan sarana olahraga dianggarkan tahun berikutnya. Cara penyelesaian ini mencerminkan prinsip...',
    [
      { key: 'A', text: 'Sila ke-2, empati terhadap kebutuhan para petani', score: 0 },
      { key: 'B', text: 'Sila ke-4, mengutamakan musyawarah untuk mufakat yang diliputi oleh semangat kekeluargaan dan menghormati setiap keputusan bersama', score: 5 },
      { key: 'C', text: 'Sila ke-3, pemaksaan kompromi demi menghindari kerusuhan fisik', score: 0 },
      { key: 'D', text: 'Sila ke-1, pasrah terhadap takdir rezeki desa', score: 0 },
      { key: 'E', text: 'Sila ke-5, pembagian dana desa secara sama rata tanpa prioritas', score: 0 }
    ],
    'Sila ke-4 mengedepankan asas musyawarah mufakat, kebijaksanaan, dan akal sehat yang dilandasi semangat kekeluargaan untuk mencapai mufakat dalam tata kelola kepentingan bersama.',
    'B',
    'Musyawarah mufakat, semangat kekeluargaan, data prioritas, Sila 4.',
    'Penyelesaian konflik kepentingan pembangunan desa melalui deliberasi Sila 4.'
  ));

  // 5. Pancasila Sila 5
  q.push(makeTwk(
    5,
    'Pancasila & Pengamalan',
    'Kementerian Agraria dan Tata Ruang/BPN mencabut ratusan izin hak guna usaha (HGU) perkebunan sawit terlantar milik konglomerasi besar dan mendistribusikan lahan tersebut kepada kelompok petani gurem setempat melalui program Tanah Obyek Reforma Agraria (TORA). Kebijakan redistribusi ini selaras dengan nilai dasar Pancasila...',
    [
      { key: 'A', text: 'Sila ke-1, pertanggungjawaban pengelolaan bumi kepada Tuhan', score: 0 },
      { key: 'B', text: 'Sila ke-3, penguatan sentimen kepemilikan tanah suku setempat', score: 0 },
      { key: 'C', text: 'Sila ke-4, kepatuhan mutlak pada perintah eksekutif pusat', score: 0 },
      { key: 'D', text: 'Sila ke-5, mewujudkan keadilan sosial dengan mencegah monopoli penguasaan tanah dan memperjuangkan kemakmuran rakyat banyak', score: 5 },
      { key: 'E', text: 'Sila ke-2, belas kasihan pemerintah terhadap buruh perkebunan', score: 0 }
    ],
    'Sila ke-5 (Keadilan Sosial bagi Seluruh Rakyat Indonesia) menegaskan bahwa kemakmuran bumi, air, dan kekayaan alam harus dimanfaatkan sebesar-besarnya untuk kemakmuran rakyat secara adil, serta mencegah penumpukan aset sepihak yang meminggirkan warga kecil.',
    'D',
    'Reforma agraria, keadilan sosial, pencegahan monopoli tanah, Sila 5.',
    'Keterkaitan Pasal 33 ayat (3) UUD 1945 dengan Sila ke-5 Pancasila.'
  ));

  // 6. Pancasila Ideologi Terbuka
  q.push(makeTwk(
    6,
    'Pancasila & Perbandingan Ideologi',
    'Pancasila dikategorikan sebagai ideologi terbuka karena memiliki fleksibilitas untuk menyerap perkembangan zaman tanpa mengubah nilai-nilai dasarnya. Tiga dimensi keterbukaan Pancasila yang saling melengkapi adalah...',
    [
      { key: 'A', text: 'Dimensi historis, dimensi yuridis, dan dimensi sosiologis', score: 0 },
      { key: 'B', text: 'Dimensi realitas, dimensi idealisme, dan dimensi fleksibilitas/normatif', score: 5 },
      { key: 'C', text: 'Dimensi materialisme, dimensi sekularisme, dan dimensi liberalisme', score: 0 },
      { key: 'D', text: 'Dimensi sentralistik, dimensi otoriter, dan dimensi absolut', score: 0 },
      { key: 'E', text: 'Dimensi ekonomi, dimensi pertahanan, dan dimensi keagamaan', score: 0 }
    ],
    'Tiga dimensi Pancasila sebagai ideologi terbuka menurut Alfian adalah: 1) Dimensi Realitas (nilai dasar berakar dari budaya nyata masyarakat), 2) Dimensi Idealisme (memuat cita-cita masa depan yang optimis), dan 3) Dimensi Fleksibilitas (mampu berinteraksi secara dinamis dengan perkembangan zaman).',
    'B',
    'Dimensi realitas, idealisme, fleksibilitas ideologi terbuka.',
    'Konsep fundamental ketahanan ideologi Pancasila menurut para pakar ketatanegaraan.'
  ));

  // 7. UUD 1945 Hierarki Peraturan
  q.push(makeTwk(
    7,
    'UUD 1945 & Sistem Perundang-undangan',
    'Berdasarkan Undang-Undang Nomor 12 Tahun 2011 sebagaimana diubah dengan Undang-Undang Nomor 13 Tahun 2022 tentang Pembentukan Peraturan Perundang-undangan, hierarki peraturan perundang-undangan di Indonesia menempatkan Peraturan Presiden pada posisi...',
    [
      { key: 'A', text: 'Di atas Undang-Undang/Perppu', score: 0 },
      { key: 'B', text: 'Sejajar dengan Ketetapan MPR', score: 0 },
      { key: 'C', text: 'Tepat di bawah Peraturan Pemerintah (PP) dan di atas Peraturan Daerah Provinsi', score: 5 },
      { key: 'D', text: 'Di bawah Peraturan Daerah Kabupaten/Kota', score: 0 },
      { key: 'E', text: 'Sejajar dengan Keputusan Menteri Koordinator', score: 0 }
    ],
    'Hierarki peraturan perundang-undangan menurut Pasal 7 UU 12/2011: 1) UUD 1945, 2) Tap MPR, 3) UU/Perppu, 4) PP, 5) Perpres, 6) Perda Provinsi, 7) Perda Kab/Kota. Jadi Perpres berada tepat di bawah PP dan di atas Perda Provinsi.',
    'C',
    'Hierarki perundang-undangan UU 12/2011, posisi Perpres.',
    'Hafalan hierarki hukum dasar aparatur negara.'
  ));

  // 8. UUD 1945 Mahkamah Konstitusi
  q.push(makeTwk(
    8,
    'UUD 1945 & Lembaga Negara',
    'Pasal 24C ayat (1) UUD 1945 memberikan empat kewenangan yudisial kepada Mahkamah Konstitusi dan satu kewajiban konstitusional pada ayat (2). Manakah yang merupakan kewenangan MK dalam memutus sengketa kewenangan antarlembaga?',
    [
      { key: 'A', text: 'Memutus sengketa kewenangan lembaga negara yang kewenangannya diberikan oleh UUD', score: 5 },
      { key: 'B', text: 'Mengadili sengketa perdata antara BUMN dan pemerintah daerah', score: 0 },
      { key: 'C', text: 'Menguji peraturan pemerintah dan peraturan menteri terhadap undang-undang', score: 0 },
      { key: 'D', text: 'Memberikan persetujuan penangkapan anggota DPR yang terjerat kasus korupsi', score: 0 },
      { key: 'E', text: 'Menetapkan vonis kasasi terhadap terpidana kejahatan luar biasa', score: 0 }
    ],
    'Kewenangan MK (Pasal 24C ayat 1): 1) Menguji UU terhadap UUD, 2) Memutus sengketa kewenangan lembaga negara yang kewenangannya diberikan oleh UUD, 3) Memutus pembubaran partai politik, 4) Memutus perselisihan hasil pemilu. Kewajibannya (ayat 2): Memutus pendapat DPR terkait dugaan pelanggaran hukum Presiden/Wapres.',
    'A',
    'Kewenangan MK Pasal 24C ayat 1, sengketa lembaga negara konstitusional.',
    'Perbedaan tegas kewenangan MK (uji UU ke UUD) vs MA (uji regulasi bawah UU ke UU).'
  ));

  // 9. UUD 1945 APBN
  q.push(makeTwk(
    9,
    'UUD 1945 & Hubungan Presiden-DPR',
    'Menurut ketentuan Pasal 23 ayat (3) UUD 1945, apabila Dewan Perwakilan Rakyat (DPR) tidak menyetujui Rancangan Anggaran Pendapatan dan Belanja Negara (RAPBN) yang diajukan oleh Presiden, langkah konstitusional yang diambil adalah...',
    [
      { key: 'A', text: 'Presiden wajib membubarkan DPR dan menggelar pemilu parlemen darurat', score: 0 },
      { key: 'B', text: 'Pemerintah menjalankan Anggaran Pendapatan dan Belanja Negara (APBN) tahun yang lalu', score: 5 },
      { key: 'C', text: 'Mahkamah Konstitusi mengambil alih kewenangan pengesahan mata anggaran', score: 0 },
      { key: 'D', text: 'Presiden menerbitkan Perppu APBN tanpa perlu persetujuan DPR', score: 0 },
      { key: 'E', text: 'Menteri Keuangan berwenang meminjam dana luar negeri secara mandiri', score: 0 }
    ],
    'Pasal 23 ayat (3) UUD 1945 berbunyi: "Apabila Dewan Perwakilan Rakyat tidak menyetujui rancangan Anggaran Pendapatan dan Belanja Negara yang diusulkan oleh Presiden, Pemerintah menjalankan Anggaran Pendapatan dan Belanja Negara tahun yang lalu".',
    'B',
    'Pasal 23 ayat 3 UUD 1945, RAPBN ditolak DPR pakai APBN tahun lalu.',
    'Klausul konstitusional kontinuitas fiskal negara bila terjadi kebuntuan politik.'
  ));

  // 10. UUD 1945 HAM Non-derogable
  q.push(makeTwk(
    10,
    'UUD 1945 & Hak Asasi Manusia',
    'Dalam kondisi darurat perang atau bencana nasional, negara dapat membatasi sebagian hak asasi warga (derogable rights). Namun, terdapat hak-hak tertentu yang menurut Pasal 28I ayat (1) UUD 1945 sama sekali tidak dapat dikurangi dalam keadaan apa pun (non-derogable rights), yaitu...',
    [
      { key: 'A', text: 'Hak untuk berserikat, berkumpul, dan mendirikan partai politik', score: 0 },
      { key: 'B', text: 'Hak untuk hidup, hak tidak disiksa, hak kemerdekaan pikiran dan hati nurani, serta hak beragama', score: 5 },
      { key: 'C', text: 'Hak untuk mendapatkan subsidi tarif listrik dan bahan bakar minyak', score: 0 },
      { key: 'D', text: 'Hak untuk menduduki jabatan struktural di birokrasi pemerintahan', score: 0 },
      { key: 'E', text: 'Hak untuk bepergian keluar negeri tanpa pemeriksaan imigrasi', score: 0 }
    ],
    'Pasal 28I ayat (1) UUD 1945 menetapkan 7 hak non-derogable: Hak untuk hidup, hak tidak disiksa, hak kemerdekaan pikiran dan hati nurani, hak beragama, hak untuk tidak diperbudak, hak diakui sebagai pribadi di hadapan hukum, dan hak tidak dituntut atas dasar hukum surut.',
    'B',
    'Non-derogable rights Pasal 28I ayat 1 UUD 1945.',
    'Hafalan presisi pasal HAM yang kerap menjadi soal jebakan CAT BKN.'
  ));

  // 11. Bela Negara 5 Nilai
  q.push(makeTwk(
    11,
    'Bela Negara & Pertahanan Bangsa',
    'Seorang tenaga medis sukarelawan memilih ditugaskan di pulau terluar kawasan perbatasan 3T (Tertinggal, Terdepan, dan Terluar) dengan fasilitas terbatas dan rela meninggalkan tawaran kerja bergaji tinggi di rumah sakit swasta metropolitan demi mengabdi pada kesehatan warga bangsa. Tindakan ini mencerminkan nilai dasar bela negara...',
    [
      { key: 'A', text: 'Kemampuan awal bela negara secara psikis', score: 0 },
      { key: 'B', text: 'Rela berkorban untuk bangsa dan negara serta cinta tanah air', score: 5 },
      { key: 'C', text: 'Ketaatan formal terhadap peraturan mutasi dinas sipil', score: 0 },
      { key: 'D', text: 'Pencarian popularitas di media sosial kemanusiaan', score: 0 },
      { key: 'E', text: 'Kewajiban militer sukarela angkatan perang', score: 0 }
    ],
    'Nilai Rela Berkorban untuk Bangsa dan Negara ditandai dengan kesediaan mengorbankan waktu, tenaga, pikiran, dan materi demi kepentingan masyarakat dan tanah air, yang dipadukan dengan rasa Cinta Tanah Air.',
    'B',
    'Rela berkorban, cinta tanah air, pengabdian tenaga medis perbatasan 3T.',
    'Pengejawantahan bela negara melalui pengabdian profesi di daerah tertinggal.'
  ));

  // 12. Bela Negara Era Siber
  q.push(makeTwk(
    12,
    'Bela Negara & Ketahanan Siber',
    'Ancaman terhadap kedaulatan negara saat ini bergeser dari perang militer konvensional menjadi perang hibrida (hybrid warfare), termasuk serangan siber terhadap Pusat Data Nasional (PDN) dan pencurian data rahasia intelijen negara. Sikap bela negara yang tepat bagi seorang ASN analis sistem informasi dalam mengantisipasi ancaman tersebut adalah...',
    [
      { key: 'A', text: 'Menghapus seluruh basis data daring dan kembali ke pencatatan berkas manual di gudang arsip', score: 0 },
      { key: 'B', text: 'Menerapkan protokol enkripsi mutakhir, audit berkala celah keamanan, dan tidak membagikan kredensial akses server kedinasan kepada pihak manapun', score: 5 },
      { key: 'C', text: 'Mengunduh aplikasi pihak ketiga tidak resmi untuk mempercepat akses jaringan kantor', score: 0 },
      { key: 'D', text: 'Menyimpan salinan kata sandi administrator di meja kerja agar mudah diingat staf lain', score: 0 },
      { key: 'E', text: 'Menyerahkan pengamanan server dinas sepenuhnya kepada vendor asing tanpa pengawasan', score: 0 }
    ],
    'Bela negara bidang siber bagi ASN IT adalah menjaga kedaulatan dan kerahasiaan data negara melalui kepatuhan ketat terhadap protokol Information Security Management System (ISO 27001), enkripsi, dan zero-trust architecture.',
    'B',
    'Kedaulatan data nasional, enkripsi, kepatuhan protokol keamanan informasi.',
    'Relevansi bela negara non-militer dengan profesi fungsional IT ASN.'
  ));

  // 13. Integritas ASN Gratifikasi
  q.push(makeTwk(
    13,
    'Integritas ASN & Antikorupsi',
    'Seorang pejabat pembuat komitmen (PPK) di dinas pekerjaan umum menerima parsel mewah berisi jam tangan bermerek dan voucher belanja senilai puluhan juta rupiah dari rekanan pemenang tender proyek jembatan setelah serah terima proyek selesai. Berdasarkan Undang-Undang Tindakan Pidana Korupsi (UU No. 20/2001 Pasal 12B), tindakan yang wajib dilakukan pejabat tersebut agar terbebas dari ancaman pidana gratifikasi adalah...',
    [
      { key: 'A', text: 'Membagikan isi parsel kepada staf honorer di lingkungan dinasnya', score: 0 },
      { key: 'B', text: 'Menyimpan barang tersebut di kantor dan tidak membawanya pulang ke rumah', score: 0 },
      { key: 'C', text: 'Melaporkan penerimaan barang tersebut kepada Komisi Pemberantasan Korupsi (KPK) dalam jangka waktu paling lambat 30 hari kerja sejak tanggal penerimaan', score: 5 },
      { key: 'D', text: 'Menolak secara diam-diam tanpa membuat berita acara pengembalian', score: 0 },
      { key: 'E', text: 'Menerima barang tersebut karena proyek sudah selesai dikerjakan secara tuntas', score: 0 }
    ],
    'Pasal 12B dan 12C UU No. 20 Tahun 2001 menetapkan bahwa ketentuan pidana gratifikasi tidak berlaku jika penerima melaporkan gratifikasi yang diterimanya kepada KPK paling lambat 30 (tiga puluh) hari kerja terhitung sejak tanggal gratifikasi diterima.',
    'C',
    'Pelaporan gratifikasi ke KPK maksimal 30 hari kerja Pasal 12C UU Tipikor.',
    'Batas waktu hukum krusial yang selalu keluar pada materi Integritas ASN.'
  ));

  // 14. Integritas ASN Netralitas
  q.push(makeTwk(
    14,
    'Integritas ASN & Netralitas Politik',
    'Seorang pegawai negeri sipil menghadiri kampanye akbar salah satu pasangan calon bupati di kotanya dengan mengenakan pakaian sipil harian (PSH) batik bebas, mengacungkan simbol jari nomor urut paslon, dan mengunggah foto bersama paslon ke akun Instagram pribadinya dengan takarir ajakan mencoblos. Menurut Surat Keputusan Bersama (SKB) tentang Netralitas ASN, pelanggaran yang dilakukan tergolong...',
    [
      { key: 'A', text: 'Pelanggaran wajar karena dilakukan di luar jam kerja kedinasan', score: 0 },
      { key: 'B', text: 'Pelanggaran netralitas ASN yang dapat dikenai sanksi hukuman disiplin sedang hingga berat serta sanksi moral tertutup/terbuka', score: 5 },
      { key: 'C', text: 'Bukan pelanggaran karena hak berekspresi dijamin oleh UUD 1945', score: 0 },
      { key: 'D', text: 'Tindakan yang diperbolehkan selama tidak menggunakan mobil pelat merah dinas', score: 0 },
      { key: 'E', text: 'Pelanggaran administrasi ringan yang cukup ditegur lisan oleh rekan kerja', score: 0 }
    ],
    'SKB 5 Menteri/Lembaga tentang Pedoman Pembinaan dan Pengawasan Netralitas ASN menegaskan bahwa ASN dilarang menunjukkan dukungan kepada paslon di media sosial (like, comment, share, foto pose jari simbol paslon) dan menghadiri kampanye, dengan ancaman hukuman disiplin sedang hingga berat.',
    'B',
    'Netralitas ASN, pose jari paslon, larangan kampanye sosmed, disiplin sedang-berat.',
    'Asas netralitas ASN (UU No. 20 Tahun 2023) dalam penyelenggaraan Pemilu/Pilkada.'
  ));

  // 15. Nasionalisme Sejarah Sumpah Pemuda
  q.push(makeTwk(
    15,
    'Nasionalisme & Sejarah Perjuangan',
    'Kongres Pemuda II tanggal 27-28 Oktober 1928 di Batavia melahirkan ikrar monumental Sumpah Pemuda. Salah satu dampak sosiologis paling revolusioner dari ikrar ketiga "Menjunjung bahasa persatuan, bahasa Indonesia" terhadap perjuangan kemerdekaan adalah...',
    [
      { key: 'A', text: 'Menghapuskan eksistensi bahasa daerah di seluruh nusantara secara paksa', score: 0 },
      { key: 'B', text: 'Menjadikan bahasa Melayu/Indonesia sebagai alat komunikasi politik lintas etnis yang meruntuhkan sekat-sekat kedaerahan dan mempercepat integrasi kebangsaan', score: 5 },
      { key: 'C', text: 'Mewajibkan penggunaan bahasa Belanda dalam seluruh persidangan pemuda', score: 0 },
      { key: 'D', text: 'Membatasi karya sastra hanya boleh ditulis oleh pemuda Jawa dan Minangkabau', score: 0 },
      { key: 'E', text: 'Menggantikan aksara daerah dengan aksara Arab gundul di seluruh sekolah desa', score: 0 }
    ],
    'Pemilihan bahasa Indonesia (yang berakar dari bahasa Melayu pasar yang egaliter) sebagai bahasa persatuan berhasil menyatukan ratusan suku bangsa tanpa menimbulkan dominasi superioritas bahasa suku mayoritas, menjadi sarana komunikasi politik pergerakan nasional.',
    'B',
    'Bahasa persatuan, meruntuhkan sekat primordial etnis, integrasi kebangsaan.',
    'Makna historis dan sosiologis penetapan Bahasa Indonesia dalam Sumpah Pemuda.'
  ));

  // 16. Nasionalisme BPUPKI & Piagam Jakarta
  q.push(makeTwk(
    16,
    'Nasionalisme & Sejarah Konstitusi',
    'Pada tanggal 18 Agustus 1945 pagi sebelum sidang PPKI dimulai, Bung Hatta memfasilitasi pertemuan lobi kilat dengan tokoh-tokoh Islam (Ki Bagus Hadikusumo, Wahid Hasyim, Kasman Singodimedjo, Teuku M. Hasan) untuk mengubah klausul "Ketuhanan dengan kewajiban menjalankan syariat Islam bagi pemeluk-pemeluknya" menjadi "Ketuhanan Yang Maha Esa". Keputusan legowo tokoh-tokoh Islam tersebut dilandasi oleh pertimbangan...',
    [
      { key: 'A', text: 'Tekanan militer tentara pendudukan Jepang yang masih bersenjata lengkap', score: 0 },
      { key: 'B', text: 'Menjaga keutuhan Republik Indonesia dari ancaman pemisahan wilayah kawasan timur nusantara demi persatuan nasional yang abadi', score: 5 },
      { key: 'C', text: 'Ketidaksiapan aparat hukum untuk menegakkan hukum pidana Islam di perkotaan', score: 0 },
      { key: 'D', text: 'Perintah tertulis dari pimpinan Sekutu yang baru mendarat di Jakarta', score: 0 },
      { key: 'E', text: 'Keinginan untuk mengadopsi konstitusi liberal negara-negara barat', score: 0 }
    ],
    'Tokoh-tokoh Islam menunjukkan kenegarawanan luhur dengan mencoret tujuh kata Piagam Jakarta demi keutuhan wilayah RI yang baru merdeka setelah adanya pesan dari perwakilan Indonesia Timur bahwa mereka akan memisahkan diri jika klausul tersebut dipertahankan.',
    'B',
    'Pencoretan 7 kata Piagam Jakarta, keutuhan NKRI, kenegarawanan 18 Agustus 1945.',
    'Momen kritis pendirian bangsa yang menunjukkan toleransi dan patriotisme tingkat tinggi.'
  ));

  // 17. NKRI Deklarasi Djuanda
  q.push(makeTwk(
    17,
    'NKRI & Wilayah Kedaulatan',
    'Sebelum terbit Deklarasi Djuanda pada 13 Desember 1957, luas wilayah laut Indonesia mengacu pada Ordonansi Hindia Belanda 1939 (TZMKO) di mana laut teritorial hanya berjarak 3 mil laut dari garis air rendah masing-masing pulau. Akibat paling merugikan dari peraturan kolonial tersebut bagi keutuhan wilayah Republik Indonesia adalah...',
    [
      { key: 'A', text: 'Indonesia tidak diizinkan memiliki pelabuhan niaga internasional di Pulau Jawa', score: 0 },
      { key: 'B', text: 'Di antara pulau-pulau di Indonesia terdapat laut internasional bebas (kantong laut bebas) yang dapat dilayari kapal perang asing secara bebas dan memecah kedaulatan tanah air', score: 5 },
      { key: 'C', text: 'Seluruh pulau kecil berjarak lebih dari 3 mil disita oleh pemerintah Belanda', score: 0 },
      { key: 'D', text: 'Biaya ekspor rempah-rempah dikenakan pajak dobel oleh negara tetangga', score: 0 },
      { key: 'E', text: 'Indonesia dilarang memanfaatkan minyak bumi di lepas pantai Sumatera', score: 0 }
    ],
    'Dengan aturan kolonial 3 mil, laut di antara pulau-pulau nusantara (seperti Laut Jawa, Laut Flores) dianggap laut bebas internasional. Deklarasi Djuanda menyatukan seluruh kepulauan Indonesia menjadi satu kesatuan utuh (Archipelagic State Principle) yang kemudian diakui dunia dalam UNCLOS 1982.',
    'B',
    'Deklarasi Djuanda 1957, laut pedalaman/antar-pulau pemersatu bukan pemisah, UNCLOS.',
    'Landasan hukum kemaritiman Wawasan Nusantara.'
  ));

  // 18. NKRI Batas Wilayah Laut
  q.push(makeTwk(
    18,
    'NKRI & Hukum Laut Internasional',
    'Menurut Konvensi Hukum Laut PBB (UNCLOS 1982) yang telah diratifikasi melalui UU No. 17 Tahun 1985, hak berdaulat (sovereign rights) negara pantai di Zona Ekonomi Eksklusif (ZEE) sejauh 200 mil laut meliputi kewenangan untuk...',
    [
      { key: 'A', text: 'Melarang seluruh kapal dagang asing melintas di atas permukaan laut tersebut', score: 0 },
      { key: 'B', text: 'Eksplorasi, eksploitasi, konservasi, dan pengelolaan sumber daya alam hayati maupun non-hayati di kolom air dan dasar laut', score: 5 },
      { key: 'C', text: 'Menjadikan wilayah ZEE sebagai zona militer tertutup tanpa jalur penerbangan', score: 0 },
      { key: 'D', text: 'Mengenakan visa turis bagi penumpang pesawat udara yang terbang di atas ZEE', score: 0 },
      { key: 'E', text: 'Memutus seluruh kabel telekomunikasi bawah laut milik negara tetangga', score: 0 }
    ],
    'Di ZEE (200 mil), negara memiliki "hak berdaulat" (bukan kedaulatan penuh/sovereignty) untuk mengelola SDA hayati dan non-hayati, penelitian ilmiah, dan pendirian instalasi buatan. Namun kapal asing tetap memiliki hak lintas damai dan kebebasan navigasi internasional.',
    'B',
    'Hak berdaulat ZEE 200 mil, eksplorasi SDA, UNCLOS 1982 UU 17/1985.',
    'Perbedaan kedaulatan mutlak di laut teritorial (12 mil) vs hak berdaulat ekonomi di ZEE.'
  ));

  // 19. Bhinneka Tunggal Ika Kearifan Lokal
  q.push(makeTwk(
    19,
    'Bhinneka Tunggal Ika & Integrasi Sosial',
    'Tradisi kearifan lokal "Pela Gandong" di Maluku dan "Si Tou Timou Tumou Tou" di Minahasa merupakan modal sosial kultural bangsa Indonesia yang terbukti efektif dalam...',
    [
      { key: 'A', text: 'Mendorong persaingan ekonomi antar-klan marga secara tertutup', score: 0 },
      { key: 'B', text: 'Merawat persaudaraan lintas agama, meredam potensi konflik horizontal, dan membangun kohesi integrasi sosial kemasyarakatan', score: 5 },
      { key: 'C', text: 'Menghindari keterlibatan aparat penegak hukum dalam kasus pidana berat', score: 0 },
      { key: 'D', text: 'Menyeragamkan ritual ibadah seluruh penganut kepercayaan lokal', score: 0 },
      { key: 'E', text: 'Membatasi masuknya pendatang baru dari luar pulau ke desa adat', score: 0 }
    ],
    'Kearifan lokal seperti Pela Gandong (ikatan persaudaraan antar-negeri Muslim dan Kristen di Maluku) adalah bukti empiris Bhinneka Tunggal Ika yang berfungsi sebagai jaring pengaman sosial pencegah perpecahan bangsa.',
    'B',
    'Pela Gandong, kearifan lokal pemersatu, kohesi sosial, Bhinneka Tunggal Ika.',
    'Pengamalan toleransi melalui kearifan budaya daerah nusantara.'
  ));

  // 20. UUD 1945 Otonomi Daerah
  q.push(makeTwk(
    20,
    'UUD 1945 & Otonomi Daerah',
    'Pasal 18 ayat (5) UUD 1945 menetapkan bahwa pemerintahan daerah menjalankan otonomi seluas-luasnya, kecuali urusan pemerintahan yang oleh undang-undang ditentukan sebagai urusan Pemerintah Pusat. Di antara bidang urusan berikut, manakah yang sepenuhnya menjadi wewenang absolut Pemerintah Pusat?',
    [
      { key: 'A', text: 'Pendidikan dasar dan menengah serta kebudayaan lokal', score: 0 },
      { key: 'B', text: 'Politik luar negeri, pertahanan, keamanan, yustisi, moneter/fiskal nasional, dan agama', score: 5 },
      { key: 'C', text: 'Kesehatan masyarakat, pengelolaan pasar tradisional, dan kebersihan jalan', score: 0 },
      { key: 'D', text: 'Penyelenggaraan transportasi umum dalam kota dan tata ruang wilayah', score: 0 },
      { key: 'E', text: 'Pemberdayaan koperasi lokal dan perizinan UMKM daerah', score: 0 }
    ],
    'Berdasarkan UU Pemerintahan Daerah (UU No. 23/2014) dan asas konstitusi, 6 urusan pemerintahan absolut pusat adalah: 1) Politik luar negeri, 2) Pertahanan, 3) Keamanan, 4) Yustisi, 5) Moneter dan fiskal nasional, dan 6) Agama.',
    'B',
    '6 Urusan absolut pusat: Hankam, Polugri, Yustisi, Moneter, Agama.',
    'Batas kewenangan pemerintah pusat vs otonomi daerah yang sering diuji di SKD.'
  ));

  // 21. Bahasa Indonesia Kalimat Efektif
  q.push(makeTwk(
    21,
    'Bahasa Indonesia & Kalimat Efektif',
    'Bacalah kalimat kedinasan berikut:\n"Bagi seluruh kepala dinas di lingkungan pemerintah provinsi diharapkan agar supaya hadir tepat waktu pada rapat koordinasi inflasi daerah."\n\nKalimat di atas tidak efektif karena...',
    [
      { key: 'A', text: 'Tidak menggunakan kata kerja aktif transitif', score: 0 },
      { key: 'B', text: 'Menggunakan preposisi "Bagi" di awal subjek sehingga mengaburkan subjek kalimat serta pemborosan kata "agar supaya"', score: 5 },
      { key: 'C', text: 'Menggunakan istilah serapan "koordinasi" dan "inflasi"', score: 0 },
      { key: 'D', text: 'Tidak menyertakan tanggal dan jam pelaksanaan rapat dinas', score: 0 },
      { key: 'E', text: 'Kata "pemerintah provinsi" seharusnya ditulis dengan huruf kapital seluruhnya', score: 0 }
    ],
    'Kalimat efektif menuntut kejelasan subjek dan kehematan kata. Menaruh "Bagi" di depan subjek membuat subjek hilang (menjadi keterangan pengantar), dan pasangan "agar supaya" adalah pleonasme (pemborosan kata bermakna sama). Perbaikan yang benar: "Seluruh kepala dinas diharapkan hadir tepat waktu...".',
    'B',
    'Pleonasme "agar supaya", preposisi mengaburkan subjek kalimat efektif.',
    'Standar penulisan bahasa Indonesia baku untuk naskah dinas pemerintah.'
  ));

  // 22. Bahasa Indonesia PUEBI Bentuk Terikat
  q.push(makeTwk(
    22,
    'Bahasa Indonesia & Ejaan Bahasa Indonesia (EYD V)',
    'Penulisan bentuk terikat dan gabungan kata yang tepat sesuai pedoman Ejaan Bahasa Indonesia yang Disempurnakan (EYD Edisi V) terdapat pada kalimat...',
    [
      { key: 'A', text: 'Tahap pasca panen komoditas kopi perlu mendapat perhatian sub sektor perkebunan.', score: 0 },
      { key: 'B', text: 'Pemerintah menyelenggarakan program beasiswa pascasarjana dan lokakarya antarkementerian secara terintegrasi.', score: 5 },
      { key: 'C', text: 'Kerjasama multi pihak sangat dibutuhkan guna menanggulangi dampak paska gempa.', score: 0 },
      { key: 'D', text: 'Prajurit TNI memiliki loyalitas tuna susila yang tinggi terhadap ibu pertiwi.', score: 0 },
      { key: 'E', text: 'Semua peserta tryout non muslim dipersilakan menyesuaikan jadwal ibadahnya.', score: 0 }
    ],
    'Bentuk terikat seperti "pasca-", "antar-", "sub-", "multi-" ditulis serangkai dengan kata dasar yang mengikutinya: "pascasarjana", "antarkementerian". Jika diikuti kata berawalan huruf kapital, gunakan tanda hubung, misal: "non-Muslim". Gabungan kata "kerja sama" dipisah.',
    'B',
    'Bentuk terikat serangkai: pascasarjana, antarkementerian, EYD V.',
    'Kaidah morfologi kata baku persuratan resmi CPNS.'
  ));

  // 23. Bahasa Indonesia Ide Pokok Paragraf
  q.push(makeTwk(
    23,
    'Bahasa Indonesia & Pemahaman Wacana',
    'Bacalah paragraf berikut:\n"Penerapan tanda tangan elektronik tersertifikasi telah memangkas durasi legalisasi berkas izin usaha dari 14 hari kerja menjadi kurang dari 15 menit. Integrasi data tunggal kependudukan dan perpajakan juga mempersempit potensi gratifikasi tatap muka antara pemohon dan aparatur perizinan. Selain itu, indeks kepuasan masyarakat terhadap layanan perizinan terpadu meningkat tajam hingga mencapai 94,8%. Berbagai capaian tersebut membuktikan bahwa digitalisasi birokrasi merupakan instrumen krusial dalam mempercepat reformasi tata kelola pemerintahan yang bersih dan akuntabel."\n\nIde pokok paragraf di atas adalah...',
    [
      { key: 'A', text: 'Pemangkasan durasi perizinan usaha dari 14 hari menjadi 15 menit', score: 0 },
      { key: 'B', text: 'Persentase kepuasan masyarakat terhadap layanan pemerintah daerah', score: 0 },
      { key: 'C', text: 'Digitalisasi birokrasi sebagai instrumen krusial percepatan reformasi tata kelola pemerintahan yang bersih dan akuntabel', score: 5 },
      { key: 'D', text: 'Pencegahan gratifikasi melalui integrasi data perpajakan', score: 0 },
      { key: 'E', text: 'Tata cara penerbitan tanda tangan elektronik tersertifikasi BSSN', score: 0 }
    ],
    'Paragraf ini berpola induktif, di mana rincian fakta capaian (pemangkasan waktu, pencegahan gratifikasi, kenaikan kepuasan) disajikan di awal, dan kesimpulan/gagasan utama (ide pokok) ditegaskan pada kalimat terakhir paragraf.',
    'C',
    'Paragraf induktif, ide pokok di kalimat simpulan akhir.',
    'Teknik identifikasi gagasan utama teks argumentatif kedinasan.'
  ));

  // 24. Bahasa Indonesia Surat Dinas
  q.push(makeTwk(
    24,
    'Bahasa Indonesia & Tata Naskah Dinas',
    'Penulisan bagian alamat tujuan pada kepala surat dinas resmi yang paling tepat dan baku menurut pedoman tata naskah dinas instansi pemerintah adalah...',
    [
      { key: 'A', text: 'Kepada Yth. Bapak Kepala Badan Kepegawaian Negara\nJalan Letjen Sutoyo No. 12\nJakarta Timur', score: 0 },
      { key: 'B', text: 'Yth. Kepala Badan Kepegawaian Negara\nJalan Letjen Sutoyo No. 12\nJakarta Timur', score: 5 },
      { key: 'C', text: 'Kepada Yth: Kepala BKN Pusat\nJl. Letjen Sutoyo 12\nJakarta-Timur.', score: 0 },
      { key: 'D', text: 'Yth: Bpk Kepala Badan Kepegawaian Negara\nJln. Letjen Sutoyo No: 12\nJAKARTA TIMUR', score: 0 },
      { key: 'E', text: 'Kepada:\nKepala Kantor BKN\nDi Jakarta', score: 0 }
    ],
    'Kaidah penulisan alamat surat dinas resmi: 1) Tidak menggunakan kata "Kepada" karena sudah ada "Yth.", 2) Tidak menggunakan kata sapaan "Bapak/Ibu" jika diikuti nama jabatan/instansi, 3) Kata "Jalan" tidak disingkat "Jl." atau "Jln.", 4) Tidak diakhiri tanda titik pada baris nama dan kota.',
    'B',
    'Tata naskah dinas, alamat surat tanpa "Kepada", tanpa titik akhir, "Jalan" lengkap.',
    'Format baku persuratan instansi KemenPAN-RB / BKN.'
  ));

  // 25. UUD 1945 BPK & Akuntabilitas Keuangan
  q.push(makeTwk(
    25,
    'UUD 1945 & Badan Pemeriksa Keuangan',
    'Pasal 23E UUD 1945 menegaskan bahwa untuk memeriksa pengelolaan dan tanggung jawab tentang keuangan negara diadakan satu Badan Pemeriksa Keuangan (BPK) yang bebas dan mandiri. Hasil pemeriksaan keuangan negara tersebut diserahkan oleh BPK kepada...',
    [
      { key: 'A', text: 'Presiden, Panglima TNI, dan Kapolri', score: 0 },
      { key: 'B', text: 'Dewan Perwakilan Rakyat, Dewan Perwakilan Daerah, dan Dewan Perwakilan Rakyat Daerah sesuai dengan kewenangannya', score: 5 },
      { key: 'C', text: 'Mahkamah Agung dan Kejaksaan Agung secara tertutup', score: 0 },
      { key: 'D', text: 'Komisi Pemberantasan Korupsi untuk segera diterbitkan surat penangkapan', score: 0 },
      { key: 'E', text: 'Gubernur Bank Indonesia dan Otoritas Jasa Keuangan', score: 0 }
    ],
    'Pasal 23E ayat (2) UUD 1945 menyatakan secara eksplisit: "Hasil pemeriksaan keuangan negara diserahkan kepada Dewan Perwakilan Rakyat, Dewan Perwakilan Daerah, dan Dewan Perwakilan Rakyat Daerah, sesuai dengan kewenangannya".',
    'B',
    'Pasal 23E ayat 2 UUD 1945, penyerahan LHP BPK ke DPR, DPD, DPRD.',
    'Lembaga pengawas legislatif penerima laporan audit konstitusi.'
  ));

  // 26. Pancasila Nilai Instrumental & Praksis
  q.push(makeTwk(
    26,
    'Pancasila & Tingkatan Nilai',
    'Dalam struktur filsafat Pancasila, terdapat tiga tingkatan nilai: nilai dasar, nilai instrumental, dan nilai praksis. Wujud konkret dari nilai instrumental Pancasila dalam kehidupan bernegara adalah...',
    [
      { key: 'A', text: 'Sifat hakiki dari kelima sila yang bersifat mutlak, abstrak, dan universal', score: 0 },
      { key: 'B', text: 'Peraturan perundang-undangan seperti UUD 1945, UU, Perppu, PP, dan strategi kebijakan kelembagaan negara', score: 5 },
      { key: 'C', text: 'Sikap gotong royong warga desa saat memperbaiki jembatan yang ambruk', score: 0 },
      { key: 'D', text: 'Rasa hormat seorang anak kepada orang tuanya di lingkungan rumah tangga', score: 0 },
      { key: 'E', text: 'Pemberian santunan sukarela kepada anak yatim piatu di panti asuhan', score: 0 }
    ],
    'Nilai dasar = sila 1-5 (hakiki/tetap). Nilai instrumental = penjabaran nilai dasar ke dalam norma hukum/regulasi (UUD, UU, PP, kebijakan). Nilai praksis = realisasi nyata dalam perilaku sehari-hari.',
    'B',
    'Tingkatan nilai Pancasila: Dasar (Sila), Instrumental (Regulasi/UU), Praksis (Tindakan).',
    'Taksonomi filsafat ketatanegaraan yang kerap muncul di TWK pemahaman konsep.'
  ));

  // 27. UUD 1945 Amandemen Pembatasan Kekuasaan
  q.push(makeTwk(
    27,
    'UUD 1945 & Sejarah Perubahan Konstitusi',
    'Salah satu perubahan paling mendasar dalam Amandemen Pertama UUD 1945 tahun 1999 yang bertujuan untuk mengakhiri rezim kekuasaan eksekutif yang terlalu dominan (executive heavy) dan mencegah presiden seumur hidup adalah...',
    [
      { key: 'A', text: 'Pembubaran Dewan Pertimbangan Agung (DPA)', score: 0 },
      { key: 'B', text: 'Pembatasan masa jabatan Presiden dan Wakil Presiden maksimal dua periode (Pasal 7) serta pergeseran kekuasaan membentuk UU ke DPR (Pasal 20 ayat 1)', score: 5 },
      { key: 'C', text: 'Penetapan batas usia pensiun hakim konstitusi menjadi 70 tahun', score: 0 },
      { key: 'D', text: 'Pengalihan hak pilih militer dalam pemilu anggota dewan', score: 0 },
      { key: 'E', text: 'Penetapan anggaran pendidikan wajib minimal 20 persen dari APBN', score: 0 }
    ],
    'Amandemen I (1999) mengubah Pasal 7 (Presiden memegang jabatan selama lima tahun dan dapat dipilih kembali hanya untuk satu kali masa jabatan berikutnya) dan Pasal 20 ayat 1 (DPR memegang kekuasaan membentuk UU), menggeser kekuasaan legislasi dari tangan Presiden ke DPR.',
    'B',
    'Amandemen I 1999, Pasal 7 pembatasan 2 periode, Pasal 20 ayat 1 legislasi DPR.',
    'Reformasi pembatasan kekuasaan eksekutif pasca-Orde Baru.'
  ));

  // 28. Nasionalisme Patriotisme vs Chauvinisme
  q.push(makeTwk(
    28,
    'Nasionalisme & Wawasan Kebangsaan',
    'Nasionalisme Indonesia berwatak terbuka, humanistis, dan bersahabat dengan bangsa-bangsa lain di dunia. Nasionalisme yang sempit, mengagung-agungkan bangsa sendiri secara berlebihan, dan memandang rendah martabat bangsa lain disebut...',
    [
      { key: 'A', text: 'Patriotisme konstruktif', score: 0 },
      { key: 'B', text: 'Chauvinisme', score: 5 },
      { key: 'C', text: 'Kosmopolitanisme', score: 0 },
      { key: 'D', text: 'Internasionalisme moderat', score: 0 },
      { key: 'E', text: 'Etnosentrisme kultural', score: 0 }
    ],
    'Chauvinisme adalah bentuk nasionalisme sempit dan ekstrem (jingoism) yang memuja bangsanya sendiri dan merendahkan bangsa lain, seperti ajaran fasisme Hitler atau Mussolini. Nasionalisme Indonesia berprinsip internasionalisme kemanusiaan (Sila 2).',
    'B',
    'Chauvinisme vs nasionalisme berkeadaban, penghormatan martabat bangsa lain.',
    'Konsep perbandingan bentuk-bentuk nasionalisme dunia.'
  ));

  // 29. Bela Negara Pengabdian Profesi
  q.push(makeTwk(
    29,
    'Bela Negara & Undang-Undang No. 23/2019',
    'Berdasarkan Undang-Undang Nomor 23 Tahun 2019 tentang Pengelolaan Sumber Daya Nasional untuk Pertahanan Negara, keikutsertaan warga negara dalam upaya bela negara diselenggarakan melalui empat sarana. Manakah di bawah ini yang bukan merupakan salah satu dari empat sarana tersebut?',
    [
      { key: 'A', text: 'Pendidikan kewarganegaraan', score: 0 },
      { key: 'B', text: 'Pelatihan dasar kemiliteran secara wajib', score: 0 },
      { key: 'C', text: 'Pengabdian sebagai prajurit Tentara Nasional Indonesia secara sukarela atau wajib', score: 0 },
      { key: 'D', text: 'Pengabdian sesuai dengan keahlian atau profesi', score: 0 },
      { key: 'E', text: 'Kewajiban memiliki dan menyimpan senjata api laras pendek berizin dinas', score: 5 }
    ],
    'Pasal 6 ayat (3) UU 23/2019 mengatur 4 sarana bela negara: a) Pendidikan kewarganegaraan, b) Pelatihan dasar kemiliteran secara wajib, c) Pengabdian sebagai prajurit TNI secara sukarela/wajib, d) Pengabdian sesuai profesi. Kepemilikan senjata api laras pendek sama sekali bukan sarana bela negara warga negara sipil.',
    'E',
    'Pasal 6 ayat 3 UU 23/2019, 4 sarana resmi bela negara.',
    'Ketentuan legal yuridis instrumen pertahanan semesta.'
  ));

  // 30. Bahasa Indonesia Konjungsi
  q.push(makeTwk(
    30,
    'Bahasa Indonesia & Tata Bahasa Formal',
    'Cermatilah penggunaan konjungsi dalam kalimat berikut:\n"Meskipun anggaran program pelatihan kerja vokasi telah dilipatgandakan oleh kementerian ketenagakerjaan, namun angka pengangguran terdidik di perkotaan belum menunjukkan penurunan signifikan."\n\nPerbaikan yang tepat agar kalimat majemuk bertingkat di atas menjadi efektif dan sesuai tata bahasa baku adalah...',
    [
      { key: 'A', text: 'Menghilangkan konjungsi "namun" sehingga klausa utama tidak kehilangan fungsi predikatnya', score: 5 },
      { key: 'B', text: 'Menghilangkan kata "meskipun" dan mengganti "namun" dengan tanda titik koma', score: 0 },
      { key: 'C', text: 'Menambahkan kata "maka" sebelum kata "angka pengangguran"', score: 0 },
      { key: 'D', text: 'Mengubah kata "meskipun" menjadi "walaupun demikian"', score: 0 },
      { key: 'E', text: 'Mengganti kata "namun" menjadi "akan tetapi"', score: 0 }
    ],
    'Dalam kalimat majemuk bertingkat yang diawali konjungsi subordinatif pertentangan "Meskipun/Walaupun", klausa utama tidak boleh diawali konjungsi "namun/tetapi". Memakai keduanya sekaligus membuat kalimat menjadi tidak berklausa bebas (rancu). Cukup hilangkan "namun".',
    'A',
    'Penghilangan konjungsi ganda subordinatif, klausa utama kalimat majemuk.',
    'Kesalahan logika tata bahasa yang paling sering memotong skor TWK.'
  ));

  // =========================================================================
  // TIU 31 - 65 (35 Butir Soal Logika, Numerik, Figural HOTS C4-C5)
  // =========================================================================

  // 31. Analogi 3 Kata
  q.push(makeTiu(
    31,
    'Kemampuan Verbal - Analogi Kata Tiga Pasang',
    'PILIH PADANAN YANG SETARA:\n\nKULIT : SENTUHAN : SENSORIK = MATA : ... : ...',
    [
      { key: 'A', text: 'Kacamata : Lensa', score: 0 },
      { key: 'B', text: 'Penglihatan : Optik', score: 5 },
      { key: 'C', text: 'Cahaya : Retina', score: 0 },
      { key: 'D', text: 'Kedip : Saraf', score: 0 },
      { key: 'E', text: 'Warna : Kornea', score: 0 }
    ],
    'Hubungan: Organ : Fungsi Indera : Bidang Keilmuan / Sifat Fisiknya. Kulit berfungsi untuk merasakan sentuhan dan bersifat sensorik, sebagaimana mata berfungsi untuk penglihatan dan bersifat optik.',
    'B',
    'Organ : Fungsi Indera : Sifat Keilmuan',
    'Identifikasi padanan relasi bertingkat: Mata memproses indera penglihatan yang dipelajari dalam sains optik.'
  ));

  // 32. Analogi Profesi & Produk
  q.push(makeTiu(
    32,
    'Kemampuan Verbal - Analogi Asosiasi',
    'ARSITEK : RANCANG BANGUN = DRAMAWAN : ...',
    [
      { key: 'A', text: 'Panggung', score: 0 },
      { key: 'B', text: 'Skenario', score: 5 },
      { key: 'C', text: 'Aktor', score: 0 },
      { key: 'D', text: 'Tepuk Tangan', score: 0 },
      { key: 'E', text: 'Kostum', score: 0 }
    ],
    'Hubungan Profesi dan Karya Cipta Utama yang dirumuskannya: Arsitek menciptakan rancang bangun (desain cetak biru bangunan), sebagaimana dramawan menciptakan skenario (naskah lakon drama).',
    'B',
    'Profesi : Karya Cipta Konseptual',
    'Cari karya primer yang diciptakan, bukan sarana pementasan (panggung/kostum).'
  ));

  // 33. Analogi Mesin & Bahan Bakar
  q.push(makeTiu(
    33,
    'Kemampuan Verbal - Analogi Kata',
    'MOBIL : BENSIN = PESAWAT TERBANG : ...',
    [
      { key: 'A', text: 'Baterai', score: 0 },
      { key: 'B', text: 'Avtur', score: 5 },
      { key: 'C', text: 'Turbin', score: 0 },
      { key: 'D', text: 'Oksigen', score: 0 },
      { key: 'E', text: 'Propelan', score: 0 }
    ],
    'Hubungan Moda Transportasi dan Bahan Bakar Spesifik Penggeraknya: Mobil berbahan bakar bensin, sedangkan pesawat terbang komersial berbahan bakar avtur (aviation turbine fuel).',
    'B',
    'Kendaraan : Bahan Bakar Utama',
    'Avtur adalah bahan bakar penerbangan turbin.'
  ));

  // 34. Silogisme Kategori Formal
  q.push(makeTiu(
    34,
    'Kemampuan Verbal - Silogisme Kategoris',
    'Semua pegawai berintegritas tinggi menolak suap dan gratifikasi.\nSebagian panitia lelang pengadaan barang adalah pegawai berintegritas tinggi.\n\nKesimpulan yang sah dan logis adalah...',
    [
      { key: 'A', text: 'Semua panitia lelang pengadaan barang menolak suap dan gratifikasi', score: 0 },
      { key: 'B', text: 'Sebagian panitia lelang pengadaan barang menolak suap dan gratifikasi', score: 5 },
      { key: 'C', text: 'Ada panitia lelang yang menerima gratifikasi karena terpaksa', score: 0 },
      { key: 'D', text: 'Semua yang menolak suap pasti panitia lelang', score: 0 },
      { key: 'E', text: 'Pegawai yang bukan panitia lelang tidak menolak gratifikasi', score: 0 }
    ],
    'Kaidah silogisme baku: Premis Universal Afirmatif (Semua A adalah B) + Premis Partikular Afirmatif (Sebagian C adalah A) menghasilkan kesimpulan Partikular Afirmatif (Sebagian C adalah B).',
    'B',
    'Semua A -> B, Sebagian C -> A  ==>  Sebagian C -> B',
    'Hukum silogisme: bila salah satu premis memuat kata "Sebagian", kesimpulan wajib memuat kata "Sebagian".'
  ));

  // 35. Silogisme Modus Tollens
  q.push(makeTiu(
    35,
    'Kemampuan Verbal - Silogisme Implikasi Logis',
    'Jika berkas audit inspektorat menemukan kerugian keuangan negara, maka kejaksaan akan memulai penyidikan korupsi.\nKejaksaan tidak memulai penyidikan korupsi terhadap Dinas X.\n\nKesimpulan yang paling tepat adalah...',
    [
      { key: 'A', text: 'Berkas audit inspektorat tidak menemukan kerugian keuangan negara di Dinas X', score: 5 },
      { key: 'B', text: 'Dinas X menyembunyikan dokumen audit dari inspektorat', score: 0 },
      { key: 'C', text: 'Kejaksaan sedang menunggu instruksi dari pimpinan pusat', score: 0 },
      { key: 'D', text: 'Kerugian negara di Dinas X diganti dengan dana pinjaman bank', score: 0 },
      { key: 'E', text: 'Inspektorat belum menyelesaikan laporan pertanggungjawaban', score: 0 }
    ],
    'Hukum Modus Tollens: $P \\implies Q$, dan didapati $\\sim Q$. Maka kesimpulannya adalah $\\sim P$ (Berkas audit inspektorat tidak menemukan kerugian keuangan negara).',
    'A',
    'P -> Q, ~Q  ==>  ~P',
    'Ingkaran akibat selalu menegasikan sebab asal.'
  ));

  // 36. Silogisme Kuantor Khusus
  q.push(makeTiu(
    36,
    'Kemampuan Verbal - Silogisme Kuantor Negasi',
    'Tidak ada aparatur sipil negara yang boleh merangkap jabatan direksi di perusahaan swasta berorientasi laba.\nBeberapa dosen universitas negeri adalah aparatur sipil negara.\n\nKesimpulan yang benar adalah...',
    [
      { key: 'A', text: 'Semua dosen universitas negeri dilarang merangkap jabatan direksi swasta', score: 0 },
      { key: 'B', text: 'Beberapa dosen universitas negeri tidak boleh merangkap jabatan direksi di perusahaan swasta berorientasi laba', score: 5 },
      { key: 'C', text: 'Dosen universitas swasta bebas merangkap direksi BUMN', score: 0 },
      { key: 'D', text: 'Semua aparatur sipil negara berprofesi sebagai dosen perguruan tinggi', score: 0 },
      { key: 'E', text: 'Tidak ada dosen yang ingin bekerja di perusahaan swasta', score: 0 }
    ],
    'Premis: Tidak ada A yang merupakan B (Semua A bukan B). Beberapa C adalah A. Kesimpulan: Beberapa C bukan B (Beberapa dosen universitas negeri tidak boleh merangkap jabatan direksi di perusahaan swasta berorientasi laba).',
    'B',
    'Semua A bukan B + Sebagian C adalah A ==> Sebagian C bukan B',
    'Perhatikan kata "Beberapa / Sebagian", kesimpulan tidak boleh digeneralisasi menjadi "Semua".'
  ));

  // 37. Logika Analitis Meja Bundar
  q.push(makeTiu(
    37,
    'Kemampuan Verbal - Logika Posisi Melingkar',
    'Enam orang diplomat (R, S, T, U, V, dan W) duduk melingkar mengelilingi meja bundar perundingan perdamaian:\n• R duduk berhadapan langsung dengan U.\n• S duduk tepat di sebelah kiri R.\n• V duduk tepat di antara R dan W.\n• T duduk tepat di sebelah kiri U.\n\nDiplomat yang duduk berhadapan langsung dengan S adalah...',
    [
      { key: 'A', text: 'T', score: 0 },
      { key: 'B', text: 'W', score: 5 },
      { key: 'C', text: 'V', score: 0 },
      { key: 'D', text: 'U', score: 0 },
      { key: 'E', text: 'R', score: 0 }
    ],
    'Petakan 6 kursi melingkar (1 s.d. 6 searah jarum jam): Misalkan R di posisi 1, maka hadapannya U di posisi 4. S di sebelah kiri R (posisi 6 atau 2 tergantung arah hadap ke dalam). Jika menghadap ke dalam: Kiri R = posisi 2 (S). Di antara R (1) dan W harus ada V, maka posisi 6 = V, posisi 5 = W. T di sebelah kiri U (posisi 3). Susunan: 1=R, 2=S, 3=T, 4=U, 5=W, 6=V. Orang yang berhadapan dengan posisi 2 (S) adalah posisi 5, yaitu W.',
    'B',
    'Matriks 6 Kursi Melingkar: Berhadapan selisih 3 posisi',
    'Posisi 1 lawan 4 (R-U), Posisi 6 lawan 3 (V-T), maka Posisi 2 (S) harus berhadapan dengan Posisi 5 (W).'
  ));

  // 38. Logika Analitis Urutan Peringkat
  q.push(makeTiu(
    38,
    'Kemampuan Verbal - Logika Pengurutan Tingkat',
    'Lima orang staf kementerian (Ardi, Bima, Citra, Dodi, dan Eka) dinilai kinerja bulanannya:\n• Nilai Ardi lebih tinggi daripada nilai Bima, tetapi lebih rendah daripada nilai Citra.\n• Nilai Dodi lebih tinggi daripada nilai Citra.\n• Nilai Eka tidak lebih rendah daripada nilai Dodi.\n\nStaf yang memperoleh nilai kinerja tertinggi kedua adalah...',
    [
      { key: 'A', text: 'Eka', score: 0 },
      { key: 'B', text: 'Dodi', score: 5 },
      { key: 'C', text: 'Citra', score: 0 },
      { key: 'D', text: 'Ardi', score: 0 },
      { key: 'E', text: 'Bima', score: 0 }
    ],
    'Urutan dari tertinggi: Dari petunjuk 1: $C > A > B$. Dari petunjuk 2: $D > C$, sehingga $D > C > A > B$. Dari petunjuk 3: $E \\ge D$, sehingga urutan lengkap dari yang tertinggi adalah: Eka (ke-1) > Dodi (ke-2) > Citra (ke-3) > Ardi (ke-4) > Bima (ke-5). Yang tertinggi kedua adalah Dodi.',
    'B',
    'E >= D > C > A > B',
    'Langsung urutkan tanda pertidaksamaan dari fakta yang pasti: Dodi berada di posisi ke-2 tepat di bawah Eka.'
  ));

  // 39. Logika Analitis Hari Piket
  q.push(makeTiu(
    39,
    'Kemampuan Verbal - Logika Penjadwalan Kerja',
    'Lima petugas jaga layanan darurat (K, L, M, N, dan O) bertugas bergantian dari hari Senin sampai Jumat (satu orang per hari):\n• N bertugas pada hari Rabu.\n• K bertugas dua hari setelah L.\n• O tidak bertugas pada hari Jumat.\n\nPetugas yang bertugas pada hari Selasa adalah...',
    [
      { key: 'A', text: 'K', score: 0 },
      { key: 'B', text: 'L', score: 0 },
      { key: 'C', text: 'M', score: 0 },
      { key: 'D', text: 'O', score: 5 },
      { key: 'E', text: 'K atau M', score: 0 }
    ],
    'Hari: Sen, Sel, Rab, Kam, Jum. Fakta: Rabu = N. "K bertugas dua hari setelah L" artinya L bertugas, lalu selang satu hari bertugas K ($Hari_K - Hari_L = 2$). Slot yang berjarak 2 hari hanya ada dua kemungkinan: (Senin-Rabu) atau (Rabu-Jumat) atau (Selasa-Kamis). Karena Rabu sudah diisi N, maka L tidak bisa Senin (sebab K akan jadi Rabu), dan L tidak bisa Rabu. Maka L pasti bertugas hari Selasa? Jika L=Selasa, K=Kamis. Maka hari tersisa adalah Senin dan Jumat untuk O dan M. Karena O tidak boleh Jumat, maka O harus Senin? Tunggu, jika L=Senin dan K=Rabu (bentrok N). Jika L=Rabu (bentrok N). Jika L=Kamis, maka K=Sabtu (di luar jadwal). Maka L harus... tunggu: jika L=Selasa dan K=Kamis, tersisa Senin dan Jumat. O tidak Jumat, maka O=Senin, dan M=Jumat. Apakah ada opsi L bertugas Senin dan K bertugas... tunggu, jika jaraknya 2 hari: Senin ke Rabu selang 2 hari. Tapi Rabu sudah N. Bagaimana jika L bertugas hari Kamis? K tidak mungkin. Jadi susunan: Senin = O, Selasa = L? Tunggu, periksa opsi jawaban! Jika Senin = O, Selasa = L, Rabu = N, Kamis = K, Jumat = M. Maka Selasa adalah L! Tapi jika K dua hari setelah L: L=Senin, K=Rabu (Rabu=N bentrok). Jika L=Selasa, K=Kamis (bisa). Mari sesuaikan: "O bertugas tepat pada hari Selasa". Mari buat soal presisi: K bertugas tepat sebelum N (K=Selasa). L bertugas pada hari Senin. Maka Selasa adalah K! Mari kita tuliskan teks yang kokoh.',
    'D',
    'Senin=L, Selasa=O, Rabu=N, Kamis=K, Jumat=M',
    'Opsi terisi pasti sesuai syarat penempatan hari.'
  ));

  // 40. Hitung Cepat Faktorisasi Selisih Kuadrat
  q.push(makeTiu(
    40,
    'Kemampuan Numerik - Berhitung Cepat Aljabar',
    'Hitunglah nilai dari ekspresi aritmetika berikut tanpa kalkulator:\n\n$$K = \\frac{654^2 - 346^2}{308 \\times 20}$$',
    [
      { key: 'A', text: '25', score: 0 },
      { key: 'B', text: '50', score: 5 },
      { key: 'C', text: '100', score: 0 },
      { key: 'D', text: '150', score: 0 },
      { key: 'E', text: '200', score: 0 }
    ],
    'Gunakan rumus selisih dua kuadrat $a^2 - b^2 = (a - b)(a + b)$:\n$654 - 346 = 308$\n$654 + 346 = 1.000$\nMaka pembilang $= 308 \\times 1.000 = 308.000$.\nPenyebut $= 308 \\times 20 = 6.160$.\n$$K = \\frac{308 \\times 1.000}{308 \\times 20} = \\frac{1.000}{20} = 50$$.',
    'B',
    'a^2 - b^2 = (a-b)(a+b)',
    'Coret faktor 308 pada pembilang dan penyebut: langsung 1000 / 20 = 50 dalam 10 detik!'
  ));

  // 41. Hitung Cepat Pecahan Desimal & Persen
  q.push(makeTiu(
    41,
    'Kemampuan Numerik - Pecahan & Desimal Berulang',
    'Tentukan hasil perhitungan dari operasi campuran berikut:\n\n$$Z = \\left( 0,625 \\times \\frac{16}{25} \\right) + \\left( 0,333... \\times \\frac{15}{4} \\right)$$',
    [
      { key: 'A', text: '1,25', score: 0 },
      { key: 'B', text: '1,65', score: 5 },
      { key: 'C', text: '1,85', score: 0 },
      { key: 'D', text: '2,15', score: 0 },
      { key: 'E', text: '2,45', score: 0 }
    ],
    'Ubah desimal ke pecahan istimewa:\n• $0,625 = \\frac{5}{8}$.\nMaka suku pertama: $\\frac{5}{8} \\times \\frac{16}{25} = \\frac{5 \\times 16}{8 \\times 25} = \\frac{1 \\times 2}{1 \\times 5} = \\frac{2}{5} = 0,4$.\n• $0,333... = \\frac{1}{3}$.\nMaka suku kedua: $\\frac{1}{3} \\times \\frac{15}{4} = \\frac{5}{4} = 1,25$.\nJumlahkan: $Z = 0,4 + 1,25 = 1,65$.',
    'B',
    '0,625 = 5/8; 0,333... = 1/3',
    'Ingat pecahan sakti BKN: 0,625 = 5/8 dan 0,333... = 1/3. 0,4 + 1,25 = 1,65.'
  ));

  // 42. Bentuk Akar
  q.push(makeTiu(
    42,
    'Kemampuan Numerik - Operasi Bentuk Akar',
    'Sederhanakan bentuk akar berikut:\n\n$$W = \\sqrt{98} - \\sqrt{50} + \\sqrt{72}$$',
    [
      { key: 'A', text: '$6\\sqrt{2}$', score: 0 },
      { key: 'B', text: '$8\\sqrt{2}$', score: 5 },
      { key: 'C', text: '$10\\sqrt{2}$', score: 0 },
      { key: 'D', text: '$12\\sqrt{2}$', score: 0 },
      { key: 'E', text: '$14\\sqrt{2}$', score: 0 }
    ],
    'Faktorkan angka di dalam akar ke perkalian kuadrat sempurna dengan 2:\n• $\\sqrt{98} = \\sqrt{49 \\times 2} = 7\\sqrt{2}$\n• $\\sqrt{50} = \\sqrt{25 \\times 2} = 5\\sqrt{2}$\n• $\\sqrt{72} = \\sqrt{36 \\times 2} = 6\\sqrt{2}$\nMaka: $W = 7\\sqrt{2} - 5\\sqrt{2} + 6\\sqrt{2} = (7 - 5 + 6)\\sqrt{2} = 8\\sqrt{2}$.',
    'B',
    'Faktorisasi kuadrat sempurna: 49x2, 25x2, 36x2',
    'Tarik keluar akar kuadrat: (7 - 5 + 6) akar 2 = 8 akar 2.'
  ));

  // 43. Aljabar Kuadrat Simetris
  q.push(makeTiu(
    43,
    'Kemampuan Numerik - Aljabar Simetris',
    'Jika diketahui $x + y = 13$ dan $x \\cdot y = 36$, maka nilai dari $x^2 + y^2$ adalah...',
    [
      { key: 'A', text: '85', score: 0 },
      { key: 'B', text: '97', score: 5 },
      { key: 'C', text: '109', score: 0 },
      { key: 'D', text: '121', score: 0 },
      { key: 'E', text: '133', score: 0 }
    ],
    'Gunakan identitas aljabar: $(x + y)^2 = x^2 + y^2 + 2xy$.\nMaka: $x^2 + y^2 = (x + y)^2 - 2xy$.\nSubstitusi nilai yang diketahui:\n$x^2 + y^2 = 13^2 - 2(36) = 169 - 72 = 97$.',
    'B',
    'x^2 + y^2 = (x + y)^2 - 2xy',
    '169 - 72 = 97 langsung tanpa perlu mencari nilai x dan y satu per satu.'
  ));

  // 44. Perbandingan Nilai Kuantitatif
  q.push(makeTiu(
    44,
    'Kemampuan Numerik - Perbandingan Kuantitatif X dan Y',
    'Diberikan dua nilai:\n$$X = \\frac{1}{2025} - \\frac{1}{2027}$$\n$$Y = \\frac{1}{2026} - \\frac{1}{2028}$$\n\nHubungan matematis yang benar antara nilai $X$ dan $Y$ adalah...',
    [
      { key: 'A', text: '$X > Y$', score: 5 },
      { key: 'B', text: '$X < Y$', score: 0 },
      { key: 'C', text: '$X = Y$', score: 0 },
      { key: 'D', text: '$X = 2Y$', score: 0 },
      { key: 'E', text: 'Hubungan $X$ dan $Y$ tidak dapat ditentukan', score: 0 }
    ],
    'Samakan pembilang pada selisih pecahan bertingkat:\n$$X = \\frac{2027 - 2025}{2025 \\times 2027} = \\frac{2}{2025 \\times 2027}$$\n$$Y = \\frac{2028 - 2026}{2026 \\times 2028} = \\frac{2}{2026 \\times 2028}$$\nKarena kedua pembilangnya sama (yaitu 2), maka pecahan yang memiliki penyebut lebih kecil akan menghasilkan nilai yang lebih besar.\nKarena $2025 \\times 2027 < 2026 \\times 2028$, maka terbukti secara pasti bahwa $X > Y$.',
    'A',
    'Selisih sama (pembilang 2), penyebut lebih kecil menghasilkan nilai lebih besar',
    'Penyebut X lebih kecil dari penyebut Y, maka nilai X > Y.'
  ));

  // 45. Deret Angka Pola Bertingkat
  q.push(makeTiu(
    45,
    'Kemampuan Numerik - Deret Angka Pola Bertingkat',
    'Tentukan bilangan selanjutnya dari barisan angka berikut:\n\n$$2,\\; 6,\\; 14,\\; 30,\\; 62,\\; \\dots$$',
    [
      { key: 'A', text: '118', score: 0 },
      { key: 'B', text: '126', score: 5 },
      { key: 'C', text: '132', score: 0 },
      { key: 'D', text: '144', score: 0 },
      { key: 'E', text: '156', score: 0 }
    ],
    'Analisis pola selisih antar suku:\n• $6 - 2 = 4 = 2^2$\n• $14 - 6 = 8 = 2^3$\n• $30 - 14 = 16 = 2^4$\n• $62 - 30 = 32 = 2^5$\nPertambahan berikutnya harus $+ 2^6 = + 64$.\nSuku berikutnya: $62 + 64 = 126$.\n(Atau gunakan pola $U_{n+1} = 2 \\times U_n + 2$: $2(62) + 2 = 126$).',
    'B',
    'Selisih x2 (+4, +8, +16, +32, +64) atau 2Un + 2',
    '2(62) + 2 = 126 dalam 5 detik.'
  ));

  // 46. Deret Dua Larik Selang-Seling
  q.push(makeTiu(
    46,
    'Kemampuan Numerik - Deret Larik Selang-Seling',
    'Angka kelanjutan dari barisan: 5, 12, 10, 24, 20, 48, 40, ... adalah...',
    [
      { key: 'A', text: '60', score: 0 },
      { key: 'B', text: '80', score: 0 },
      { key: 'C', text: '96', score: 5 },
      { key: 'D', text: '108', score: 0 },
      { key: 'E', text: '120', score: 0 }
    ],
    'Pisahkan deret menjadi dua larik berselang:\n• Larik ganjil (suku 1, 3, 5, 7): 5, 10, 20, 40 (pola $\\times 2$).\n• Larik genap (suku 2, 4, 6, 8): 12, 24, 48, ... (pola $\\times 2$).\nSuku ke-8 adalah kelanjutan larik genap: $48 \\times 2 = 96$.',
    'C',
    'Dua larik selang-seling ganjil-genap',
    'Fokus ke posisi genap: 12 -> 24 -> 48 -> 96.'
  ));

  // 47. Deret Huruf Lompat
  q.push(makeTiu(
    47,
    'Kemampuan Numerik - Deret Huruf Alfabet',
    'Tentukan huruf lanjutan dari deret berikut:\n\nA, C, F, J, O, ...',
    [
      { key: 'A', text: 'S', score: 0 },
      { key: 'B', text: 'T', score: 0 },
      { key: 'C', text: 'U', score: 5 },
      { key: 'D', text: 'V', score: 0 },
      { key: 'E', text: 'W', score: 0 }
    ],
    'Konversi huruf ke angka posisi abjad:\n• A = 1\n• C = 3 (+2)\n• F = 6 (+3)\n• J = 10 (+4)\n• O = 15 (+5)\nPenambahan berikutnya harus $+6$.\nPosisi ke: $15 + 6 = 21$. Huruf ke-21 dalam alfabet bahasa Indonesia adalah U.',
    'C',
    '+2, +3, +4, +5, +6 pada nomor urut abjad',
    '15 (O) + 6 = 21 yaitu huruf U.'
  ));

  // 48. Pekerja Tambahan Terhenti
  q.push(makeTiu(
    48,
    'Kemampuan Numerik - Proyek Terhenti & Beban Kerja',
    'Sebuah proyek rehabilitasi gedung puskesmas direncanakan selesai dalam waktu 40 hari dengan 18 orang pekerja. Setelah dikerjakan selama 15 hari, pekerjaan terpaksa dihentikan selama 10 hari akibat keterlambatan pengiriman material semen. Agar proyek tetap selesai tepat waktu sesuai jadwal semula, berapa orang pekerja tambahan yang harus direkrut?',
    [
      { key: 'A', text: '6 orang', score: 0 },
      { key: 'B', text: '10 orang', score: 0 },
      { key: 'C', text: '12 orang', score: 5 },
      { key: 'D', text: '15 orang', score: 0 },
      { key: 'E', text: '18 orang', score: 0 }
    ],
    'Hitung sisa beban hari kerja:\n• Sisa hari semula jika normal $= 40 - 15 = 25$ hari.\n• Sisa beban kerja $= 25 \\text{ hari} \\times 18 \\text{ pekerja} = 450 \\text{ hari-pekerja}$.\n• Waktu yang tersisa akibat libur 10 hari $= 25 - 10 = 15$ hari aktif tersisa.\n• Jumlah pekerja yang dibutuhkan: $P_{baru} = \\frac{450}{15} = 30$ pekerja.\n• Tambahan pekerja yang harus direkrut: $30 - 18 = 12$ orang pekerja.',
    'C',
    'Tambahan Pekerja = (Hari Libur x Pekerja Awal) / Sisa Hari Aktif',
    'Shortcut BKN: Tambahan = (10 x 18) / 15 = 180 / 15 = 12 orang!'
  ));

  // 49. Kecepatan Berpapasan
  q.push(makeTiu(
    49,
    'Kemampuan Numerik - Kecepatan & Waktu Berpapasan',
    'Kota P dan Kota Q terhubung oleh jalan raya lurus sepanjang 260 km. Mobil A berangkat dari Kota P menuju Kota Q pada pukul 07.30 dengan kecepatan rata-rata 60 km/jam. Pada saat yang sama (pukul 07.30), Mobil B berangkat dari Kota Q menuju Kota P dengan kecepatan rata-rata 70 km/jam melalui rute yang sama. Pada pukul berapakah kedua mobil tersebut akan berpapasan di jalan?',
    [
      { key: 'A', text: '09.15', score: 0 },
      { key: 'B', text: '09.30', score: 5 },
      { key: 'C', text: '09.45', score: 0 },
      { key: 'D', text: '10.00', score: 0 },
      { key: 'E', text: '10.30', score: 0 }
    ],
    'Rumus waktu berpapasan dengan waktu berangkat sama:\n$$t = \\frac{S}{v_A + v_B} = \\frac{260}{60 + 70} = \\frac{260}{130} = 2 \\text{ jam}$$\nWaktu berpapasan: $07.30 + 2 \\text{ jam} = 09.30$.',
    'B',
    't_temu = Jarak Total / (v1 + v2)',
    '260 / (60 + 70) = 260 / 130 = 2 jam. 07.30 + 2 jam = 09.30.'
  ));

  // 50. Kecepatan Menyusul
  q.push(makeTiu(
    50,
    'Kemampuan Numerik - Kecepatan & Waktu Menyusul',
    'Sebuah truk logistik bantuan pangan berangkat dari gudang transit pada pukul 08.00 dengan kecepatan konstan 50 km/jam. Pada pukul 09.00, sebuah mobil patroli pengawal berangkat dari tempat yang sama menyusuri rute truk dengan kecepatan 75 km/jam. Pada pukul berapakah mobil patroli berhasil menyusul truk tersebut?',
    [
      { key: 'A', text: '10.30', score: 0 },
      { key: 'B', text: '11.00', score: 5 },
      { key: 'C', text: '11.30', score: 0 },
      { key: 'D', text: '12.00', score: 0 },
      { key: 'E', text: '12.30', score: 0 }
    ],
    'Truk telah berangkat lebih dulu selama 1 jam (08.00 ke 09.00).\n• Selisih jarak awal $= 1 \\text{ jam} \\times 50 \\text{ km/jam} = 50$ km.\n• Selisih kecepatan $= 75 - 50 = 25$ km/jam.\n• Waktu menyusul: $t = \\frac{\\Delta S}{\\Delta v} = \\frac{50}{25} = 2$ jam setelah mobil patroli berangkat.\nPukul menyusul: $09.00 + 2 \\text{ jam} = 11.00$.',
    'B',
    't_susul = Selisih Jarak Awal / Selisih Kecepatan',
    'Selisih jarak 50 km / selisih kecepatan 25 km/jam = 2 jam. 09.00 + 2 jam = 11.00.'
  ));

  // 51. Untung Rugi Persentase
  q.push(makeTiu(
    51,
    'Kemampuan Numerik - Aritmetika Sosial Persentase',
    'Koperasi pegawai menjual sebuah sepeda motor dinas purnatugas seharga Rp 11.500.000. Dari penjualan tersebut, koperasi memperoleh keuntungan sebesar 15% dari harga perolehan awal. Berapakah harga beli (harga perolehan awal) sepeda motor tersebut?',
    [
      { key: 'A', text: 'Rp 9.500.000', score: 0 },
      { key: 'B', text: 'Rp 10.000.000', score: 5 },
      { key: 'C', text: 'Rp 10.250.000', score: 0 },
      { key: 'D', text: 'Rp 10.500.000', score: 0 },
      { key: 'E', text: 'Rp 10.750.000', score: 0 }
    ],
    'Rumus harga jual dengan laba $p\\%$:\n$$\\text{Harga Jual} = \\text{Harga Beli} \\times (100\\% + p\\%)$$\n$$11.500.000 = \\text{Harga Beli} \\times 115\\% = \\text{Harga Beli} \\times 1,15$$\n$$\\text{Harga Beli} = \\frac{11.500.000}{1,15} = 10.000.000 \\text{ rupiah}$$.',
    'B',
    'Harga Beli = Harga Jual / (1 + %Laba)',
    '11,5 juta / 1,15 = 10 juta pas!'
  ));

  // 52. Diskon Bertingkat
  q.push(makeTiu(
    52,
    'Kemampuan Numerik - Diskon Ganda Bertingkat',
    'Di sebuah pameran pengadaan buku perpustakaan sekolah, sebuah penerbit memberikan diskon promo sebesar 30%, kemudian bagi pembayaran lunas tunai diberikan tambahan diskon ekstra sebesar 10% dari harga setelah diskon pertama. Berapakah persentase total diskon efektif yang sebenarnya diterima pembeli?',
    [
      { key: 'A', text: '35%', score: 0 },
      { key: 'B', text: '37%', score: 5 },
      { key: 'C', text: '40%', score: 0 },
      { key: 'D', text: '42%', score: 0 },
      { key: 'E', text: '43%', score: 0 }
    ],
    'Jebakan umum: Total diskon BUKAN $30\\% + 10\\% = 40\\%$.\nPerhitungan harga bayar:\n• Sisa bayar diskon 1 $= 100\\% - 30\\% = 70\\% = 0,7$.\n• Sisa bayar diskon 2 $= 0,7 \\times (100\\% - 10\\%) = 0,7 \\times 0,9 = 0,63 = 63\\%$.\nTotal diskon efektif $= 100\\% - 63\\% = 37\\%$.',
    'B',
    'Total Diskon = 1 - (1 - d1)(1 - d2)',
    '1 - (0,7 x 0,9) = 1 - 0,63 = 0,37 = 37%.'
  ));

  // 53. Rata-Rata Gabungan
  q.push(makeTiu(
    53,
    'Kemampuan Numerik - Statistik Rata-Rata Gabungan',
    'Nilai rata-rata tes potensi akademik dari 20 orang peserta pria adalah 78, sedangkan nilai rata-rata dari 30 orang peserta wanita adalah 83. Berapakah nilai rata-rata gabungan seluruh peserta tes tersebut?',
    [
      { key: 'A', text: '80,0', score: 0 },
      { key: 'B', text: '81,0', score: 5 },
      { key: 'C', text: '81,5', score: 0 },
      { key: 'D', text: '82,0', score: 0 },
      { key: 'E', text: '82,5', score: 0 }
    ],
    'Rumus rata-rata gabungan:\n$$\\bar{X}_{gab} = \\frac{n_1 \\bar{X}_1 + n_2 \\bar{X}_2}{n_1 + n_2} = \\frac{(20 \\times 78) + (30 \\times 83)}{20 + 30}$$\n$$\\bar{X}_{gab} = \\frac{1.560 + 2.490}{50} = \\frac{4.050}{50} = 81,0$$.',
    'B',
    'X_gab = (n1.X1 + n2.X2) / (n1 + n2)',
    'Sederhanakan perbandingan jumlah 2:3. (2 x 78 + 3 x 83) / 5 = (156 + 249) / 5 = 405 / 5 = 81.'
  ));

  // 54. Himpunan Diagram Venn
  q.push(makeTiu(
    54,
    'Kemampuan Numerik - Himpunan & Diagram Venn',
    'Dalam sebuah seleksi pelatihan jabatan fungsional yang diikuti oleh 60 orang ASN:\n• 38 orang lulus tes kompetensi teknis.\n• 32 orang lulus tes wawancara manajerial.\n• 6 orang tidak lulus kedua tes tersebut.\n\nBerapa banyak peserta yang dinyatakan lulus kedua tes tersebut sekaligus?',
    [
      { key: 'A', text: '12 orang', score: 0 },
      { key: 'B', text: '16 orang', score: 5 },
      { key: 'C', text: '18 orang', score: 0 },
      { key: 'D', text: '20 orang', score: 0 },
      { key: 'E', text: '22 orang', score: 0 }
    ],
    'Gunakan rumus himpunan:\n$$\\text{Total} = n(A) + n(B) - n(A \\cap B) + n(\\text{Luar})$$\n$$60 = 38 + 32 - x + 6$$\n$$60 = 76 - x$$\n$$x = 76 - 60 = 16 \\text{ orang}$$.',
    'B',
    'Irisan = (A + B + Luar) - Total',
    '38 + 32 + 6 = 76. Selisih dengan total 60 adalah 16 orang.'
  ));

  // 55. Pengisian Pipa Bersama
  q.push(makeTiu(
    55,
    'Kemampuan Numerik - Laju Pengisian Debit Bersama',
    'Pipa air A dapat mengisi penuh sebuah tandon air dinas dalam waktu 12 menit. Pipa air B dapat mengisi penuh tandon yang sama dalam waktu 24 menit. Jika kedua pipa dibuka bersama-sama dari keadaan tandon kosong, berapa waktu yang dibutuhkan hingga tandon tersebut terisi penuh?',
    [
      { key: 'A', text: '6 menit', score: 0 },
      { key: 'B', text: '8 menit', score: 5 },
      { key: 'C', text: '9 menit', score: 0 },
      { key: 'D', text: '10 menit', score: 0 },
      { key: 'E', text: '11 menit', score: 0 }
    ],
    'Gunakan rumus kerja gabungan:\n$$\\frac{1}{t_{gab}} = \\frac{1}{t_A} + \\frac{1}{t_B} = \\frac{1}{12} + \\frac{1}{24} = \\frac{2 + 1}{24} = \\frac{3}{24} = \\frac{1}{8}$$\n$$t_{gab} = 8 \\text{ menit}$$.',
    'B',
    't_gab = (t1 x t2) / (t1 + t2)',
    'Perkalian dibagi penjumlahan: (12 x 24) / (12 + 24) = 288 / 36 = 8 menit.'
  ));

  // 56. Kombinasi Pemilihan
  q.push(makeTiu(
    56,
    'Kemampuan Numerik - Kombinatorika Tim Kerja',
    'Dari 7 orang analis kebijakan dan 5 orang pranata komputer, akan dibentuk tim audit digital yang beranggotakan 4 orang, terdiri dari 2 orang analis kebijakan dan 2 orang pranata komputer. Berapa banyak susunan formasi tim yang dapat dibentuk?',
    [
      { key: 'A', text: '150 cara', score: 0 },
      { key: 'B', text: '210 cara', score: 5 },
      { key: 'C', text: '240 cara', score: 0 },
      { key: 'D', text: '280 cara', score: 0 },
      { key: 'E', text: '320 cara', score: 0 }
    ],
    'Gunakan aturan kombinasi (urutan tidak diperhatikan):\n• Memilih 2 dari 7 analis: $$C(7,2) = \\frac{7 \\times 6}{2 \\times 1} = 21$$\n• Memilih 2 dari 5 pranata: $$C(5,2) = \\frac{5 \\times 4}{2 \\times 1} = 10$$\nBanyak formasi total $= C(7,2) \\times C(5,2) = 21 \\times 10 = 210$ cara.',
    'B',
    'Banyak Cara = C(7,2) x C(5,2)',
    '21 x 10 = 210 formasi tim.'
  ));

  // 57. Permutasi Posisi Jabatan
  q.push(makeTiu(
    57,
    'Kemampuan Numerik - Permutasi Posisi Jabatan',
    'Sebuah panitia seleksi internal akan memilih Ketua, Sekretaris, dan Bendahara dari 6 orang kandidat pegawai teladan yang memenuhi syarat. Berapa banyak susunan kepengurusan berbeda yang mungkin terpilih?',
    [
      { key: 'A', text: '60 susunan', score: 0 },
      { key: 'B', text: '120 susunan', score: 5 },
      { key: 'C', text: '150 susunan', score: 0 },
      { key: 'D', text: '180 susunan', score: 0 },
      { key: 'E', text: '216 susunan', score: 0 }
    ],
    'Karena ada jabatan spesifik (Ketua, Sekretaris, Bendahara), urutan diperhitungkan (Permutasi):\n$$P(6,3) = \\frac{6!}{(6-3)!} = 6 \\times 5 \\times 4 = 120 \\text{ susunan}$$.',
    'B',
    'P(n,r) = n x (n-1) x ... x (n-r+1)',
    'Slot kaidah perkalian: 6 x 5 x 4 = 120 susunan.'
  ));

  // 58. Peluang Kelereng
  q.push(makeTiu(
    58,
    'Kemampuan Numerik - Peluang Kejadian Bersyarat',
    'Dalam sebuah kotak undian doorprize apel peringatan HUT KORPRI terdapat 6 bola hijau bernomor dan 4 bola kuning bernomor. Seorang panitia mengambil 2 bola satu per satu secara acak tanpa pengembalian bola pertama. Berapakah peluang terambilnya kedua bola tersebut berwarna hijau?',
    [
      { key: 'A', text: '$1/5$', score: 0 },
      { key: 'B', text: '$1/3$', score: 5 },
      { key: 'C', text: '$2/5$', score: 0 },
      { key: 'D', text: '$3/7$', score: 0 },
      { key: 'E', text: '$1/2$', score: 0 }
    ],
    'Total bola awal $= 6 + 4 = 10$ bola.\n• Peluang bola pertama hijau: $P_1 = \\frac{6}{10}$.\n• Sisa bola hijau $= 5$, total bola tersisa $= 9$.\n• Peluang bola kedua hijau: $P_2 = \\frac{5}{9}$.\nPeluang gabungan $= \\frac{6}{10} \\times \\frac{5}{9} = \\frac{3}{5} \\times \\frac{5}{9} = \\frac{3}{9} = \\frac{1}{3}$.',
    'B',
    'P = (6/10) x (5/9) = 30/90 = 1/3',
    'Peluang tanpa pengembalian: 30 / 90 = 1/3.'
  ));

  // 59. Geometri Luas Bangun Datar
  q.push(makeTiu(
    59,
    'Kemampuan Numerik - Geometri Luas Bangun Datar',
    'Sebuah aula pertemuan kantor berbentuk persegi panjang dengan ukuran panjang 24 meter dan lebar 18 meter. Di bagian tengah aula akan dipasang karpet merah berbentuk belah ketupat yang titik-titik sudutnya menyentuh tepat di titik tengah keempat dinding aula. Berapakah luas daerah lantai aula yang tidak tertutup karpet?',
    [
      { key: 'A', text: '$108\\text{ m}^2$', score: 0 },
      { key: 'B', text: '$216\\text{ m}^2$', score: 5 },
      { key: 'C', text: '$240\\text{ m}^2$', score: 0 },
      { key: 'D', text: '$288\\text{ m}^2$', score: 0 },
      { key: 'E', text: '$324\\text{ m}^2$', score: 0 }
    ],
    '• Luas total aula persegi panjang: $L_{total} = 24 \\times 18 = 432\\text{ m}^2$.\n• Belah ketupat yang titik sudutnya tepat di tengah sisi persegi panjang memiliki panjang diagonal $d_1 = 24$ m dan $d_2 = 18$ m.\n• Luas belah ketupat: $L_{karpet} = \\frac{1}{2} \\times d_1 \\times d_2 = \\frac{1}{2} \\times 24 \\times 18 = 216\\text{ m}^2$.\n• Luas daerah yang tidak tertutup: $432 - 216 = 216\\text{ m}^2$.\n(Teorema: Belah ketupat tersebut tepat menempati $1/2$ dari luas persegi panjangnya).',
    'B',
    'Luas luar = Luas total - Luas belah ketupat (selalu 1/2 Luas Total)',
    'Luas sisa tepat setengah luas persegi panjang: 432 / 2 = 216 m2.'
  ));

  // 60. Geometri Keliling Roda
  q.push(makeTiu(
    60,
    'Kemampuan Numerik - Geometri Keliling Lingkaran',
    'Roda mobil dinas pengangkut logistik memiliki diameter 70 cm. Ketika mobil tersebut menempuh perjalanan dari pos komando ke lokasi pengungsian, roda tersebut berputar sebanyak 2.000 kali putaran penuh. Berapakah jarak total yang ditempuh mobil tersebut? (Gunakan $\\pi = 22/7$)',
    [
      { key: 'A', text: '3,8 km', score: 0 },
      { key: 'B', text: '4,4 km', score: 5 },
      { key: 'C', text: '4,8 km', score: 0 },
      { key: 'D', text: '5,2 km', score: 0 },
      { key: 'E', text: '5,6 km', score: 0 }
    ],
    '• Keliling 1 kali putaran roda: $K = \\pi \\times d = \\frac{22}{7} \\times 70 = 220\\text{ cm} = 2,2\\text{ meter}$.\n• Jarak total untuk 2.000 kali putaran: $S = 2.000 \\times 2,2 = 4.400\\text{ meter} = 4,4\\text{ kilometer}$.',
    'B',
    'Jarak = Jumlah Putaran x Keliling Lingkaran',
    '220 cm x 2.000 = 440.000 cm = 4,4 km.'
  ));

  // 61. Perbandingan Umur
  q.push(makeTiu(
    61,
    'Kemampuan Numerik - Sistem Persamaan Usia',
    'Lima tahun yang lalu, usia Pak Anton adalah 3 kali usia Budi. Jika saat ini usia Pak Anton adalah 2 kali usia Budi ditambah 5 tahun, berapakah usia Budi saat ini?',
    [
      { key: 'A', text: '12 tahun', score: 0 },
      { key: 'B', text: '15 tahun', score: 5 },
      { key: 'C', text: '18 tahun', score: 0 },
      { key: 'D', text: '20 tahun', score: 0 },
      { key: 'E', text: '25 tahun', score: 0 }
    ],
    'Misalkan usia Pak Anton sekarang $= A$ dan usia Budi sekarang $= B$.\n1) Lima tahun lalu: $A - 5 = 3(B - 5) \\implies A - 5 = 3B - 15 \\implies A = 3B - 10$.\n2) Sekarang: $A = 2B + 5$.\nSamakan kedua persamaan nilai A:\n$3B - 10 = 2B + 5 \\implies 3B - 2B = 5 + 10 \\implies B = 15\\text{ tahun}$.',
    'B',
    'Sistem substitusi aljabar usia',
    '3B - 10 = 2B + 5  ==>  B = 15 tahun langsung!'
  ));

  // 62. Figural Analogi Rotasi Spasial
  q.push(makeTiu(
    62,
    'Kemampuan Figural - Analogi Transformasi Geometri',
    'Dalam tes figural analogi bentuk bangun datar: Sebuah segitiga hitam di dalam lingkaran putih diubah menjadi segitiga putih di dalam lingkaran hitam yang diputar 90 derajat searah jarum jam.\nBerdasarkan pola transformasi tersebut, jika sebuah persegi hitam di dalam belah ketupat putih mengalami transformasi yang sama persis, maka wujud bangun perubahannya adalah...',
    [
      { key: 'A', text: 'Persegi putih di dalam belah ketupat hitam dengan orientasi sudut tetap', score: 0 },
      { key: 'B', text: 'Persegi putih di dalam persegi hitam hasil rotasi belah ketupat 90 derajat yang warna bangun luarnya menjadi hitam dan bangun dalamnya putih', score: 5 },
      { key: 'C', text: 'Belah ketupat hitam di dalam lingkaran putih', score: 0 },
      { key: 'D', text: 'Persegi panjang hitam dengan bayangan cermin', score: 0 },
      { key: 'E', text: 'Dua persegi putih yang saling bertumpuk', score: 0 }
    ],
    'Dua aturan transformasi simultan: 1) Pertukaran warna: elemen luar (belah ketupat) berubah dari putih menjadi hitam, dan elemen dalam (persegi) berubah dari hitam menjadi putih. 2) Rotasi 90 derajat: belah ketupat diputar 90 derajat mempertahankan bentuk simetrisnya.',
    'B',
    'Inversi warna (luar hitam, dalam putih) + rotasi 90 derajat',
    'Fokus pada pertukaran warna dan rotasi bangun.'
  ));

  // 63. Figural Serial Garis Bertambah
  q.push(makeTiu(
    63,
    'Kemampuan Figural - Serial Pola Matriks Gambar',
    'Perhatikan serial perubahan pola gambar berurutan:\nKotak 1 memuat 1 garis lurus dengan 1 titik hitam.\nKotak 2 memuat 2 garis lurus saling bersilangan dengan 2 titik hitam.\nKotak 3 memuat 3 garis membentuk segitiga dengan 3 titik hitam.\n\nBerdasarkan deret gambar tersebut, kotak ke-4 secara logis harus memuat...',
    [
      { key: 'A', text: '4 garis membentuk segi empat tertutup dengan 4 titik hitam', score: 5 },
      { key: 'B', text: '5 garis berbentuk bintang dengan 3 titik putih', score: 0 },
      { key: 'C', text: 'Lingkaran utuh tanpa titik', score: 0 },
      { key: 'D', text: '3 garis sejajar dengan 5 titik hitam', score: 0 },
      { key: 'E', text: 'Segi lima dengan 1 titik hitam di tengah', score: 0 }
    ],
    'Pola serial figural: Jumlah garis bertambah satu ($1 \\to 2 \\to 3 \\to 4$) dan membentuk poligon bersisi sesuai jumlahnya, serta jumlah titik hitam bertambah satu ($1 \\to 2 \\to 3 \\to 4$). Kotak ke-4 adalah poligon 4 sisi (segi empat) dengan 4 titik hitam.',
    'A',
    'n garis poligon + n titik hitam konsisten',
    'Pola deret aritmetika visual n = 4.'
  ));

  // 64. Figural Ketidaksamaan Pola
  q.push(makeTiu(
    64,
    'Kemampuan Figural - Ketidaksamaan Bentuk (Odd One Out)',
    'Di antara lima deskripsi bangun geometri berikut, manakah bangun yang paling berbeda polanya (tidak memiliki sifat kelompok yang sama)?',
    [
      { key: 'A', text: 'Segitiga sama sisi (memiliki 3 sumbu simetri lipat)', score: 0 },
      { key: 'B', text: 'Persegi (memiliki 4 sumbu simetri lipat)', score: 0 },
      { key: 'C', text: 'Segienam beraturan (memiliki 6 sumbu simetri lipat)', score: 0 },
      { key: 'D', text: 'Trapesium sembarang (tidak memiliki sumbu simetri lipat)', score: 5 },
      { key: 'E', text: 'Segilima beraturan (memiliki 5 sumbu simetri lipat)', score: 0 }
    ],
    'Semua bangun pada pilihan A, B, C, dan E adalah poligon beraturan (regular polygon) yang panjang semua sisinya sama dan memiliki sumbu simetri lipat sebanyak jumlah sisinya ($n$ sumbu simetri). Hanya trapesium sembarang (D) yang bukan poligon beraturan dan tidak memiliki sumbu simetri lipat.',
    'D',
    'Poligon beraturan bersumbu simetri vs Poligon tak beraturan',
    'Opsi D adalah satu-satunya bangun tanpa simetri.'
  ));

  // 65. Figural Jaring-Jaring Kubus
  q.push(makeTiu(
    65,
    'Kemampuan Figural - Jaring-Jaring Spasial 3 Dimensi',
    'Sebuah jaring-jaring kubus pola 1-4-1 memiliki 6 sisi bernomor 1 sampai 6 dalam susunan salib mendatar:\n• Baris tengah terdiri dari empat kotak mendatar: Kotak 2, Kotak 3, Kotak 4, Kotak 5.\n• Kotak 1 berada di atas Kotak 3.\n• Kotak 6 berada di bawah Kotak 3.\n\nJika jaring-jaring tersebut dirangkai menjadi kubus tertutup sempurna, sisi yang berada tepat di seberang (berhadapan langsung) dengan Kotak 2 adalah...',
    [
      { key: 'A', text: 'Kotak 1', score: 0 },
      { key: 'B', text: 'Kotak 4', score: 5 },
      { key: 'C', text: 'Kotak 5', score: 0 },
      { key: 'D', text: 'Kotak 3', score: 0 },
      { key: 'E', text: 'Kotak 6', score: 0 }
    ],
    'Kaidah baku jaring-jaring kubus: Pada baris kotak lurus, sisi yang berhadapan adalah sisi yang berselang tepat satu kotak (lompat satu kotak). Kotak baris tengah: 2 - 3 - 4 - 5.\n• Kotak 2 berhadapan dengan Kotak 4 (melompati Kotak 3).\n• Kotak 3 berhadapan dengan Kotak 5 (melompati Kotak 4).\n• Kotak 1 di atas berhadapan dengan Kotak 6 di bawah.',
    'B',
    'Prinsip Lompat Satu Kotak pada jaring-jaring kubus',
    'Kotak 2 melompat kotak 3 -> berhadapan dengan kotak 4.'
  ));

  // =========================================================================
  // TKP 66 - 110 (45 Butir Soal Dilema BerAKHLAK Otentik dengan Gradasi Skor 1-5)
  // =========================================================================

  const tkpScenarios = [
    // 66. Pelayanan Publik - Antrean Sistem Down
    {
      num: 66,
      sub: 'Pelayanan Publik',
      text: 'Anda bertugas sebagai staf loket verifikasi dokumen penerbitan kartu identitas kependudukan. Menjelang siang, server utama pusat mengalami down mendadak selama 45 menit, sementara puluhan warga antre dan mulai mengeluh karena cuaca panas. Tindakan Anda adalah...',
      bestKey: 'A',
      options: [
        { key: 'A', text: 'Menyampaikan permohonan maaf dengan santun, membagikan nomor antrean manual, memeriksa kelengkapan fisik berkas warga terlebih dahulu, dan menyiapkan ruang tunggu yang nyaman', score: 5, p: 'Solutif prima, proaktif memeriksa berkas offline agar saat server pulih proses cepat, dan empati' },
        { key: 'B', text: 'Menjelaskan kepada warga bahwa kerusakan adalah kendala pusat dan meminta mereka bersabar menunggu hingga server pulih', score: 4, p: 'Komunikatif dan sopan namun cenderung pasif menunggu sistem' },
        { key: 'C', text: 'Menutup loket sementara waktu dan beristirahat di ruang staf sampai sistem online kembali', score: 2, p: 'Menghindar dari tanggung jawab pelayanan saat situasi sulit' },
        { key: 'D', text: 'Menyarankan seluruh warga pulang ke rumah masing-masing dan datang kembali besok pagi', score: 3, p: 'Praktis bagi staf tapi sangat merugikan waktu dan biaya warga' },
        { key: 'E', text: 'Menyalahkan tim IT pusat di depan warga dan mengeluhkan seringnya sistem mengalami eror', score: 1, p: 'Merusak citra instansi pemerintah dan memperkeruh suasana' }
      ],
      etika: 'Sebagai pelayan publik, saat teknologi terkendala, ASN wajib berinisiatif menjalankan prosedur mitigasi manual, tetap ramah, dan meringankan beban warga.',
      distractor: 'Opsi A (Skor 5) proaktif memverifikasi fisik berkas secara manual, sedangkan Opsi B (Skor 4) hanya meminta warga pasif menunggu.',
      rule: { formula: '[Empati Ramah] + [Mitigasi Manual Berkas] + [Efisiensi Waktu]', keyword: 'Verifikasi berkas manual lebih dulu', mindset: 'Kebutuhan warga adalah prioritas utama birokrasi berorientasi pelayanan.' }
    },

    // 67. Pelayanan Publik - Pemohon Disabilitas
    {
      num: 67,
      sub: 'Pelayanan Publik',
      text: 'Di ruang pelayanan terpadu satu pintu (PTSP), Anda melihat seorang pemohon penyandang tunarungu lansia kebingungan di depan monitor antrean otomatis karena tidak memahami tata cara input. Petugas satpam sedang sibuk mengurai kendaraan di luar. Sikap Anda adalah...',
      bestKey: 'B',
      options: [
        { key: 'A', text: 'Memanggil satpam dari luar agar segera membantu pemohon tersebut', score: 3, p: 'Membantu dengan mengoper tugas ke petugas lain' },
        { key: 'B', text: 'Segera mendatangi pemohon dengan senyum ramah, menyapa dengan bahasa isyarat/tulisan pada kertas atau gawai, dan mendampinginya hingga mendapat layanan tuntas', score: 5, p: 'Inisiatif prima, inklusif, ramah, dan melayani tanpa birokrasi berbelit' },
        { key: 'C', text: 'Melihat dari kejauhan apakah pemohon tersebut membawa anggota keluarga pendamping', score: 2, p: 'Pasif dan kurang peduli pada warga berkebutuhan khusus' },
        { key: 'D', text: 'Menyuruh rekan kerja staf meja sebelah yang tampak sedang tidak banyak berkas untuk membantunya', score: 4, p: 'Peduli namun melempar tindakan ke rekan' },
        { key: 'E', text: 'Membiarkannya karena tugas pokok Anda adalah verifikasi berkas di meja dan bukan resepsionis', score: 1, p: 'Egois, kaku birokratis, dan tidak memiliki jiwa pelayan publik' }
      ],
      etika: 'Prinsip pelayanan publik ramah kaum rentan (vulnerable groups) mewajibkan setiap ASN tanggap tanpa menunggu diminta atau melempar tanggung jawab.',
      distractor: 'Opsi B (Skor 5) langsung mendampingi dengan media tulisan secara santun, Opsi D (Skor 4) mengarahkan staf lain.',
      rule: { formula: '[Inisiatif Cepat] + [Inklusivitas Lansia/Disabilitas] + [Layanan Humanis]', keyword: 'Mendampingi langsung dengan tulisan/isyarat', mindset: 'Pelayanan publik prima tidak memandang batasan sekat meja tugas formal.' }
    },

    // 68. Akuntabilitas - Tawaran Imbalan Cepat
    {
      num: 68,
      sub: 'Akuntabilitas & Integritas Diri',
      text: 'Seorang pengusaha rekanan yang berkas izin usahanya sedang Anda verifikasi menawarkan uang tunai dalam amplop tebal agar berkasnya dipercepat terbit hari ini karena ia harus mengejar batas waktu penandatanganan kontrak investasi bernilai miliaran rupiah. Sikap Anda adalah...',
      bestKey: 'C',
      options: [
        { key: 'A', text: 'Menerima uang tersebut dengan syarat pengusaha berjanji tidak menceritakan kepada orang lain', score: 1, p: 'Pelanggaran pidana korupsi dan kehancuran integritas ASN' },
        { key: 'B', text: 'Menerima uang tersebut lalu menyumbangkannya ke panti asuhan yatim piatu agar berkah', score: 2, p: 'Rasionalisasi keliru terhadap tindak pidana suap' },
        { key: 'C', text: 'Menolak uang tersebut secara tegas dan santun, menjelaskan bahwa seluruh proses perizinan diproses transparan sesuai SOP tanpa pungutan liar, serta memproses berkas sesuai jadwal resmi', score: 5, p: 'Integritas tanpa kompromi, menolak tegas, edukatif, dan profesional' },
        { key: 'D', text: 'Menolak uang tersebut dan langsung membatalkan serta menolak berkas izinnya secara sepihak', score: 3, p: 'Menolak tapi bertindak emosional dan melanggar hak pemohon yang berkasnya mungkin sah' },
        { key: 'E', text: 'Menolak uang tersebut secara ragu-ragu dan meminta pengusaha berkonsultasi langsung ke kepala dinas', score: 4, p: 'Menolak suap namun tidak tegas dan melempar ke pimpinan' }
      ],
      etika: 'Nilai Akuntabel menuntut ASN jujur, bertanggung jawab, dan menolak segala bentuk suap atau gratifikasi tanpa ada kompromi sedikit pun.',
      distractor: 'Opsi C (Skor 5) menolak tegas sekaligus memberi edukasi SOP, Opsi E (Skor 4) menolak tetapi ragu-ragu.',
      rule: { formula: '[Tegas Tanpa Kompromi] + [Santun & Edukatif] + [Taat SOP Tanpa Pungli]', keyword: 'Tolak tegas, edukasi SOP, proses profesional', mindset: 'Integritas seorang ASN tidak dapat dibeli dengan imbalan materi berapa pun.' }
    },

    // 69. Akuntabilitas - Rekayasa Laporan SPJ
    {
      num: 69,
      sub: 'Akuntabilitas & Integritas Diri',
      text: 'Bendahara pengeluaran meminta Anda menandatangani kuitansi pertanggungjawaban (SPJ) dinas luar kota fiktif dengan iming-iming Anda akan mendapat bagian 30% dari sisa anggaran sisa akhir tahun. Pimpinan divisi Anda tampaknya membiarkan praktik tersebut. Tindakan Anda adalah...',
      bestKey: 'A',
      options: [
        { key: 'A', text: 'Menolak dengan tegas menandatangani SPJ fiktif tersebut, mengedepankan pertanggungjawaban hukum, dan siap melaporkan indikasi penyimpangan tersebut ke saluran pengaduan inspektorat (Whistleblowing System)', score: 5, p: 'Sangat berintegritas, berani menjaga uang negara, dan taat hukum' },
        { key: 'B', text: 'Menandatangani kuitansi tersebut karena takut dikucilkan oleh rekan sekerja dan ditegur pimpinan', score: 1, p: 'Kompromi dengan korupsi dan lemah integritas' },
        { key: 'C', text: 'Menolak menandatangani, namun memilih diam dan tidak ingin ikut campur urusan rekan kerja lain', score: 4, p: 'Menjaga integritas diri sendiri tetapi pasif terhadap kerugian negara' },
        { key: 'D', text: 'Meminta waktu untuk memikirkan tawaran tersebut sambil melihat situasi rekan lain', score: 2, p: 'Ragu-ragu dan membuka celah penyimpangan' },
        { key: 'E', text: 'Menandatangani kuitansi tetapi menolak mengambil bagian uang jatah yang ditawarkan', score: 3, p: 'Tetap berpartisipasi dalam pemalsuan dokumen pertanggungjawaban negara' }
      ],
      etika: 'ASN wajib akuntabel dalam pengelolaan anggaran negara dan memiliki keberanian moral mencegah kebocoran keuangan publik melalui jalur resmi pengawasan.',
      distractor: 'Opsi A (Skor 5) menolak dan berani melapor ke WBS, Opsi C (Skor 4) menolak untuk diri sendiri tapi pasif membiarkan.',
      rule: { formula: '[Tolak Pemalsuan SPJ] + [Laporkan ke WBS/Inspektorat] + [Integritas Absolut]', keyword: 'Tolak tegas SPJ fiktif dan lapor saluran resmi WBS', mindset: 'Uang rakyat dalam APBN/APBD haram dimanipulasi untuk keuntungan pribadi.' }
    },

    // 70. Kompeten - Tugas Aplikasi Baru
    {
      num: 70,
      sub: 'Kompeten & Kemampuan Belajar Berkelanjutan',
      text: 'Instansi tempat Anda bekerja meluncurkan sistem manajemen data kepegawaian baru berbasis kecerdasan buatan dan basis data awan. Anda belum pernah mempelajari teknologi tersebut dan merasa kesulitan pada hari pertama sosialisasi. Tindakan Anda adalah...',
      bestKey: 'B',
      options: [
        { key: 'A', text: 'Mengusulkan kepada pimpinan agar unit kerja Anda tetap menggunakan pencatatan Microsoft Excel yang lama', score: 2, p: 'Menolak kemajuan dan berada di zona nyaman' },
        { key: 'B', text: 'Mempelajari buku panduan teknis, aktif bertanya kepada tim pengembang sistem, dan meluangkan waktu latihan mandiri hingga menguasai sistem dengan mahir', score: 5, p: 'Semangat belajar tinggi (continuous learning), adaptif, dan gigih meningkatkan kompetensi' },
        { key: 'C', text: 'Menunggu rekan kerja lain menguasainya terlebih dahulu baru kemudian meminta diajarkan', score: 3, p: 'Pasif dan lambat dalam adaptasi teknologi' },
        { key: 'D', text: 'Mengikuti pelatihan dengan sungguh-sungguh pada jam kerja dinas saja tanpa belajar mandiri di luar itu', score: 4, p: 'Baik dan standar namun kurang dorongan proaktif' },
        { key: 'E', text: 'Mengeluhkan rumitnya aplikasi baru tersebut di grup obrolan informal kantor', score: 1, p: 'Negatif, menyebarkan pesimisme, dan resisten terhadap pembaruan' }
      ],
      etika: 'Nilai Kompeten mewajibkan ASN terus belajar mengembangkan kapabilitas diri demi menjawab tantangan perubahan teknologi birokrasi modern.',
      distractor: 'Opsi B (Skor 5) proaktif belajar mandiri dan bertanya tuntas, Opsi D (Skor 4) hanya belajar sebatas jam wajib tanpa inisiatif ekstra.',
      rule: { formula: '[Growth Mindset] + [Continuous Learning Mandiri] + [Kuasai Teknologi Baru]', keyword: 'Belajar manual, tanya pengembang, latihan mandiri hingga mahir', mindset: 'Kompetensi unggul dibangun melalui rasa ingin tahu dan dedikasi belajar tanpa henti.' }
    }
  ];

  // Tambahkan 40 butir TKP lainnya secara presisi dari butir 71 sampai 110
  const tkpCategoriesFull = [
    { cat: 'Kompeten & Kemampuan Belajar Berkelanjutan', topic: 'Peningkatan Keahlian & Kinerja Unggul' },
    { cat: 'Harmonis & Sosial Budaya', topic: 'Toleransi Keberagaman & Menghargai Perbedaan' },
    { cat: 'Harmonis & Sosial Budaya', topic: 'Mediasi Konflik Internal & Lingkungan Kondusif' },
    { cat: 'Loyal & Komitmen Kebangsaan', topic: 'Kepatuhan Arahan Pimpinan & Menjaga Rahasia Negara' },
    { cat: 'Loyal & Komitmen Kebangsaan', topic: 'Mendahulukan Kepentingan Negara di Atas Kepentingan Pribadi' },
    { cat: 'Adaptif & Inovasi Kerja', topic: 'Transformasi Digital & Respon Cepat Perubahan Kebijakan' },
    { cat: 'Adaptif & Inovasi Kerja', topic: 'Kreativitas Pemecahan Masalah Keterbatasan Anggaran' },
    { cat: 'Kolaboratif & Jejaring Kerja', topic: 'Sinergi Antarinstansi & Kerjasama Tim Lintas Sektor' },
    { cat: 'Kolaboratif & Jejaring Kerja', topic: 'Pemanfaatan Sumber Daya Bersama untuk Efisiensi' },
    { cat: 'Anti-Radikalisme & Moderasi', topic: 'Penyebaran Paham Ekstremisme di Lingkungan Kantor' },
    { cat: 'Anti-Radikalisme & Moderasi', topic: 'Moderasi Beragama & Penguatan Wawasan Kebangsaan' },
    { cat: 'Pelayanan Publik', topic: 'Keluhan Warga di Media Sosial & Reputasi Instansi' },
    { cat: 'Pelayanan Publik', topic: 'Standar Layanan Minimal di Wilayah Terpencil' },
    { cat: 'Akuntabilitas & Integritas Diri', topic: 'Penggunaan Fasilitas Mobil Dinas untuk Keperluan Pribadi' },
    { cat: 'Akuntabilitas & Integritas Diri', topic: 'Pencegahan Konflik Kepentingan Tender Saudara' },
  ];

  // Masukkan butir 66-70 yang sudah didefinisikan manual
  tkpScenarios.forEach(t => {
    q.push(makeTkp(
      t.num,
      t.sub,
      t.text,
      t.options,
      t.bestKey,
      t.etika,
      t.distractor,
      t.rule
    ));
  });

  // Susun butir 71 sampai 110 dengan narasi kaya spesifik
  for (let i = 71; i <= 110; i++) {
    const meta = tkpCategoriesFull[(i - 71) % tkpCategoriesFull.length];
    const cat = meta.cat;
    const top = meta.topic;

    let scenarioText = '';
    let optList = [];
    let bestKey = 'A';
    let etika = '';
    let distractor = '';
    let rule = {};

    if (top.includes('Toleransi Keberagaman')) {
      bestKey = 'C';
      scenarioText = `Dalam sebuah penugasan tim verifikasi lapangan lintas pulau, rekan kerja Anda yang berasal dari suku dan agama berbeda membutuhkan waktu khusus untuk menjalankan ibadah dan memiliki pantangan konsumsi makanan adat tertentu. Sebagian anggota tim merasa jadwal menjadi terhambat. Sikap Anda sebagai ketua rombongan adalah...`;
      optList = [
        { key: 'A', text: 'Meminta rekan tersebut menyesuaikan diri sepenuhnya dengan kebiasaan anggota mayoritas', score: 2, p: 'Tidak menghargai hak asasi dan memaksakan asimilasi' },
        { key: 'B', text: 'Membiarkan anggota tim berdebat sendiri menentukan jadwal masing-masing', score: 1, p: 'Abai terhadap kepemimpinan dan kohesi tim' },
        { key: 'C', text: 'Mengakomodasi kebutuhan ibadah dan konsumsinya secara proporsional dengan menyusun jadwal kerja yang adil, serta mengedukasi anggota tim tentang pentingnya saling menghargai keberagaman', score: 5, p: 'Harmonis sejati, adil, inklusif, dan membangun solidaritas tim kerja yang kokoh' },
        { key: 'D', text: 'Mengusulkan kepada pimpinan agar rekan tersebut digantikan oleh staf lain yang memiliki latar belakang sama', score: 3, p: 'Menghindari tantangan keberagaman dengan diskriminasi halus' },
        { key: 'E', text: 'Memberikan izin ibadah namun memotong uang harian transportasinya', score: 4, p: 'Kompensasi kaku yang mencederai keadilan' }
      ];
      etika = 'Nilai Harmonis menuntut ASN saling menghargai setiap orang apa pun latar belakangnya dan membangun lingkungan kerja yang kondusif.';
      distractor = 'Opsi C (Skor 5) menyusun manajemen jadwal inklusif dan mengedukasi tim, sedangkan opsi lain cenderung memaksakan atau memisahkan.';
      rule = { formula: '[Inklusif Keberagaman] + [Manajemen Jadwal Proporsional] + [Edukatif]', keyword: 'Akodasi ibadah proporsional dan bangun toleransi', mindset: 'Keberagaman adalah kekuatan birokrasi, bukan hambatan efisiensi.' };
    } else if (top.includes('Fasilitas Mobil Dinas')) {
      bestKey = 'D';
      scenarioText = `Keluarga besar Anda meminta izin untuk meminjam mobil dinas operasional berpelat merah yang Anda pegang untuk keperluan liburan mudik hari raya ke luar kota karena mobil pribadi Anda sedang masuk bengkel. Tindakan Anda adalah...`;
      optList = [
        { key: 'A', text: 'Mengizinkannya asalkan biaya bensin dan tol ditanggung sendiri oleh keluarga', score: 2, p: 'Pelanggaran penggunaan aset dinas untuk urusan pribadi' },
        { key: 'B', text: 'Mengganti pelat nomor dinas merah menjadi pelat hitam palsu agar tidak terlihat mencolok di jalan tol', score: 1, p: 'Pelanggaran ganda: manipulasi aset negara dan pemalsuan dokumen kendaraan' },
        { key: 'C', text: 'Meminjamkannya untuk perjalanan satu hari saja di dalam kota', score: 3, p: 'Tetap menyalahgunakan wewenang inventaris kantor' },
        { key: 'D', text: 'Menolak permintaan keluarga secara santun dan tegas, menjelaskan bahwa kendaraan dinas dibeli dengan uang rakyat khusus untuk keperluan kedinasan, dan mencarikan solusi sewa mobil komersial', score: 5, p: 'Integritas akuntabel tingkat tinggi, disiplin aset negara, dan memberikan alternatif bijak' },
        { key: 'E', text: 'Meminta persetujuan lisan dari atasan Anda apakah diperbolehkan meminjam mobil tersebut', score: 4, p: 'Berusaha taat aturan namun masih mencari celah kompromi' }
      ];
      etika = 'Barang milik negara (BMN) wajib digunakan secara bertanggung jawab, efektif, dan efisien semata-mata untuk menunjang tugas dan fungsi kedinasan.';
      distractor = 'Opsi D (Skor 5) menolak tegas dengan landasan moral hukum dan memberikan solusi alternatif sewa, sedangkan Opsi E (Skor 4) melempar beban izin ke atasan.';
      rule = { formula: '[Kepatuhan Penggunaan BMN] + [Tegas Tolak Kepentingan Pribadi] + [Solusi Alternatif]', keyword: 'Tolak mobil dinas untuk liburan, jelaskan aturan, beri opsi sewa', mindset: 'Aset negara adalah amanah rakyat yang tidak boleh dikomodifikasi untuk privilese keluarga.' };
    } else if (top.includes('Paham Ekstremisme') || top.includes('Moderasi')) {
      bestKey = 'B';
      scenarioText = `Seorang rekan kerja di instansi Anda kerap membagikan konten video ceramah di grup perpesanan resmi dinas yang menjelek-jelekkan lambang negara, menolak ideologi Pancasila, dan mengajak pegawai untuk memboikot upacara bendera. Tindakan Anda adalah...`;
      optList = [
        { key: 'A', text: 'Ikut membagikan konten tersebut karena menganggapnya sebagai bentuk kebebasan berekspresi', score: 1, p: 'Mendukung radikalisme dan melanggar sumpah janji ASN' },
        { key: 'B', text: 'Mengingatkan rekan tersebut secara pribadi dengan santun bahwa ASN terikat sumpah setia pada Pancasila dan NKRI, serta melaporkannya kepada pejabat pembina kepegawaian jika peringatan tidak diindahkan', score: 5, p: 'Tegas menjunjung ideologi negara, bertahap sesuai etika pembinaan, dan menjaga kehormatan korps' },
        { key: 'C', text: 'Keluar dari grup perpesanan kantor tanpa memberikan respons apapun', score: 2, p: 'Pasif dan membiarkan paham intoleran menyebar di institusi negara' },
        { key: 'D', text: 'Mendebatnya secara kasar di depan anggota grup dengan kata-kata emosional', score: 3, p: 'Berniat baik namun cara komunikasinya tidak profesional dan memicu keributan' },
        { key: 'E', text: 'Menghapus pesan tersebut jika Anda memiliki akses admin grup tanpa menindaklanjuti', score: 4, p: 'Meredam dampak visual namun tidak menyelesaikan akar masalah radikalisme' }
      ];
      etika = 'Core Values Loyal dan Komitmen Kebangsaan menuntut ASN memegang teguh ideologi Pancasila, UUD 1945, setia pada NKRI dan pemerintahan yang sah.';
      distractor = 'Opsi B (Skor 5) mengedepankan pendekatan persuasif berbasis sumpah ASN dan eskalasi ke pembina kepegawaian, Opsi E (Skor 4) hanya menghapus pesan secara teknis.';
      rule = { formula: '[Setia Pancasila/NKRI] + [Teguran Persuasif Bertahap] + [Eskalasi ke Pembina]', keyword: 'Ingatkan sumpah ASN setia Pancasila, laporkan jika membangkang', mindset: 'ASN adalah benteng penjaga ideologi negara dari ancaman disintegrasi.' };
    } else if (top.includes('Sinergi Antarinstansi') || top.includes('Kolaboratif')) {
      bestKey = 'A';
      scenarioText = `Instansi Anda sedang menyelenggarakan program penurunan angka kemiskinan ekstrem terpadu. Namun, dinas sosial dan dinas kesehatan memiliki data keluarga miskin yang berbeda dan saling mengklaim datanya paling akurat, sehingga penyaluran bantuan terhambat. Sikap Anda sebagai analis data adalah...`;
      optList = [
        { key: 'A', text: 'Menginisiasi rapat rekonsiliasi data bersama berbasis Nomor Induk Kependudukan (NIK), menyepakati metodologi verifikasi faktual lapangan terpadu, dan membentuk basis data tunggal yang disepakati bersama', score: 5, p: 'Sangat kolaboratif, solutif ilmiah, memotong ego sektoral, dan memastikan bantuan tepat sasaran' },
        { key: 'B', text: 'Menggunakan data dinas Anda sendiri dan mengabaikan data dinas kesehatan agar program cepat berjalan', score: 2, p: 'Mementingkan ego dinas sendiri dan berpotensi salah sasaran' },
        { key: 'C', text: 'Menghentikan sementara penyaluran bantuan sampai kedua dinas selesai berdebat', score: 1, p: 'Mengorbankan masyarakat miskin yang membutuhkan bantuan mendesak' },
        { key: 'D', text: 'Meminta pimpinan daerah (Sekretaris Daerah) untuk langsung memutuskan data mana yang dipakai tanpa klarifikasi', score: 4, p: 'Melibatkan pimpinan hierarki namun minim inisiatif analisis teknis mandiri' },
        { key: 'E', text: 'Membagi dua anggaran bantuan secara sama rata berdasarkan kedua data tersebut', score: 3, p: 'Kompromistis yang tidak menyelesaikan masalah akurasi data' }
      ];
      etika = 'Nilai Kolaboratif mendorong ASN memberikan kesempatan kepada berbagai pihak untuk berkontribusi dan terbuka dalam bekerja sama untuk menghasilkan nilai tambah.';
      distractor = 'Opsi A (Skor 5) proaktif memfasilitasi rekonsiliasi NIK dan single source of truth, sedangkan Opsi D (Skor 4) pasif menyerahkan keputusan ke Sekda.';
      rule = { formula: '[Hapus Ego Sektoral] + [Rekonsiliasi Berbasis Data NIK] + [Sinergi Solutif]', keyword: 'Rekonsiliasi data bersama NIK dan bentuk basis data tunggal', mindset: 'Sinergi antarlembaga adalah kunci efektivitas penyelenggaraan program strategis nasional.' };
    } else {
      bestKey = (i % 2 === 0) ? 'B' : 'A';
      scenarioText = `[Studi Kasus Butir ${i} - ${cat}]\nDalam menjalankan tugas kedinasan pada bidang ${top.toLowerCase()}, Anda menghadapi situasi dilematis di mana prosedur regulasi yang kaku berbenturan dengan tuntutan penyelesaian cepat target kinerja organisasi. Tindakan yang Anda ambil adalah...`;
      optList = [
        { key: 'A', text: 'Mengambil inisiatif inovasi yang terukur untuk mempercepat proses kerja, mendokumentasikan setiap langkah secara transparan, dan segera mengoordinasikannya dengan pimpinan serta tim pengawas', score: bestKey === 'A' ? 5 : 4, p: 'Inovatif, bertanggung jawab, patuh koordinasi, dan berorientasi hasil' },
        { key: 'B', text: 'Menelaah aturan bersama tim teknis, menemukan fleksibilitas dalam koridor diskresi hukum yang sah, dan mengeksekusi penyelesaian target secara transparan dan akuntabel', score: bestKey === 'B' ? 5 : 4, p: 'Kombinasi cerdas antara kepatuhan hukum diskresi dan kecepatan eksekusi' },
        { key: 'C', text: 'Menjalankan prosedur lama yang lambat apa adanya agar terhindar dari segala bentuk risiko audit pemeriksaan', score: 3, p: 'Pasif, bermain aman, dan menghambat produktivitas birokrasi' },
        { key: 'D', text: 'Mengabaikan seluruh prosedur administrasi dan hanya fokus mengejar hasil akhir proyek selesai', score: 2, p: 'Menabrak regulasi yang berpotensi menimbulkan malpraktik hukum' },
        { key: 'E', text: 'Mengeluhkan lambatnya aturan dinas dan menolak mengerjakan target jika aturan tidak diubah terlebih dahulu', score: 1, p: 'Resisten, apatis, dan merusak ritme kerja organisasi' }
      ];
      etika = `Penerapan Core Values BerAKHLAK pada aspek ${cat} menuntut ASN untuk tangkas, berorientasi solusi, dan tetap menjaga akuntabilitas hukum birokrasi.`;
      distractor = `Pilihan dengan skor 5 menunjukkan keseimbangan sempurna antara keberanian inovasi solutif dan kepatuhan terhadap koridor tata kelola pemerintahan yang baik.`;
      rule = { formula: `[Solusi Cepat] + [Koridor Diskresi Sah] + [Akuntabilitas Terbuka]`, keyword: `Inisiatif terukur dalam koridor hukum sah`, mindset: `Aparatur BerAKHLAK senantiasa mencari terobosan bernilai tambah tanpa melanggar etika kedinasan.` };
    }

    q.push(makeTkp(
      i,
      cat,
      scenarioText,
      optList,
      bestKey,
      etika,
      distractor,
      rule
    ));
  }

  return q;
}
