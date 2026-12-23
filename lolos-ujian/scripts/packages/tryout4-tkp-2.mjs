import { makeTkp } from '../helpers/builder.mjs';

export function getTryout4TkpPart2() {
  return [
    // 89. TIK & Adaptif - Keamanan Siber & Email Phishing
    makeTkp(
      89,
      'Adaptif & Teknologi Informasi',
      'Saat memeriksa kotak masuk surel (*email*) kedinasan, Anda menerima pesan mendesak yang mengatasnamakan Kepala Biro SDM berisi tautan verifikasi pembaruan rekening gaji dalam waktu 2 jam. Namun, Anda menyadari alamat domain pengirim tampak sedikit janggal dan tidak memakai domain resmi `.go.id`. Tindakan paling tepat yang Anda ambil adalah...',
      [
        { key: 'A', text: 'Segera mengeklik tautan tersebut karena khawatir gaji bulan ini tertunda jika melewati batas dua jam', score: 1, p: 'Rentan serangan phishing dan membahayakan kredensial jaringan kantor' },
        { key: 'B', text: 'Tidak mengeklik tautan maupun mengunduh lampiran, segera melaporkan surel mencurigakan tersebut ke tim keamanan siber (CSIRT) instansi, dan memperingatkan rekan kerja di grup resmi agar waspada', score: 5, p: 'Literasi keamanan siber tinggi, tanggap melindungi data instansi dan rekan kerja' },
        { key: 'C', text: 'Langsung menghapus surel tersebut dari kotak masuk pribadi tanpa memberitahu siapa pun agar fokus bekerja', score: 4, p: 'Aman untuk diri sendiri namun membiarkan rekan kerja lain tetap rentan tertipu' },
        { key: 'D', text: 'Membalas surel pengirim tersebut untuk menanyakan apakah pesan itu asli dari Biro SDM', score: 2, p: 'Mengonfirmasi keaktifan alamat surel kepada penyerang siber (social engineering)' },
        { key: 'E', text: 'Meneruskan surel lengkap beserta tautannya ke grup kantor untuk menanyakan apakah rekan lain juga menerimanya', score: 3, p: 'Berisiko membuat rekan lain tanpa sengaja mengeklik tautan berbahaya tersebut' }
      ],
      'B',
      'Kedaulatan data pemerintahan bergantung pada kesadaran keamanan siber setiap pegawai. Melaporkan indikasi *phishing* ke tim TI/CSIRT dan mengingatkan rekan tanpa menyebarkan tautan aktif adalah langkah standar keamanan informasi.',
      'Opsi B (Skor 5) melindungi diri sekaligus mengamankan seluruh instansi lewat laporan CSIRT, sedangkan Opsi C (Skor 4) hanya mengamankan akun pribadi.',
      {
        formula: '[Jangan Klik Tautan] + [Lapor Tim Siber/CSIRT] + [Peringatkan Rekan Tanpa Sebar Link]',
        keyword: 'Laporkan ke CSIRT dan peringatkan rekan kerja',
        mindset: 'Satu klik ceroboh dapat melumpuhkan basis data nasional; kewaspadaan adalah tameng utama.'
      }
    ),

    // 90. TIK & Kompeten - Pemanfaatan AI Secara Etis
    makeTkp(
      90,
      'Kompeten & Teknologi Informasi',
      'Anda diminta menyusun ringkasan analisis kebijakan dari kumpulan data sensitif dan rahasia negara dalam waktu singkat. Seorang rekan menyarankan agar Anda langsung menyalin seluruh dokumen rahasia tersebut ke dalam layanan kecerdasan buatan (*AI chatbot*) publik gratis di internet agar ringkasan selesai dalam lima menit. Sikap Anda adalah...',
      [
        { key: 'A', text: 'Mengikuti saran rekan tersebut sepenuhnya agar pekerjaan cepat selesai sebelum jam pulang kantor', score: 1, p: 'Pelanggaran berat kebocoran rahasia negara ke server pihak ketiga publik' },
        { key: 'B', text: 'Menolak memasukkan data rahasia ke layanan AI publik, menyusun analisis secara mandiri dengan memanfaatkan perangkat lunak resmi terotorisasi instansi, serta mengingatkan rekan tentang risiko kebocoran data sensitif', score: 5, p: 'Cerdas digital, taat etika keamanan informasi, menjaga kerahasiaan negara, dan mengedukasi rekan' },
        { key: 'C', text: 'Menolak menggunakan teknologi apa pun termasuk aplikasi pengolah angka resmi dan mengerjakan seluruh tabel secara manual di kertas', score: 2, p: 'Anti-teknologi secara berlebihan dan menghambat efisiensi kerja' },
        { key: 'D', text: 'Mengunggah dokumen tersebut setelah menghapus nama instansinya saja tanpa memeriksa rincian angka rahasia lainnya', score: 3, p: 'Masih berisiko tinggi membocorkan substansi data rahasia negara' },
        { key: 'E', text: 'Menolak saran tersebut dan mengerjakannya sendiri tanpa perlu menjelaskan risiko keamanan datanya kepada rekan', score: 4, p: 'Menjaga keamanan data pribadi namun melewatkan kesempatan mencegah kebocoran dari rekan lain' }
      ],
      'B',
      'ASN Kompeten dan Adaptif memanfaatkan teknologi secara cerdas namun tetap mematuhi batas etika dan regulasi perlindungan data sensitif pemerintahan.',
      'Opsi B (Skor 5) menjaga rahasia negara dengan perangkat resmi sekaligus mengedukasi rekan, sedangkan Opsi E (Skor 4) hanya menolak untuk diri sendiri.',
      {
        formula: '[Tolak Unggah Data Rahasia ke AI Publik] + [Gunakan Tools Resmi] + [Edukasi Keamanan]',
        keyword: 'Tolak input data rahasia ke AI publik dan pakai perangkat resmi',
        mindset: 'Efisiensi teknologi tidak pernah boleh mengorbankan kerahasiaan data negara.'
      }
    ),

    // 91. TIK & Adaptif - Otomatisasi Pekerjaan Repetitif
    makeTkp(
      91,
      'Adaptif & Teknologi Informasi',
      'Setiap akhir bulan, staf di unit Anda harus menghabiskan tiga hari penuh untuk merekapitulasi ribuan baris data transaksi dari puluhan file secara manual dengan cara salin-tempel (*copy-paste*), sehingga sering terjadi kesalahan ketik (*human error*). Anda menguasai pembuatan skrip otomatisasi *spreadsheet* sederhana yang dapat memangkas waktu rekap menjadi sepuluh menit. Tindakan Anda adalah...',
      [
        { key: 'A', text: 'Menggunakan skrip tersebut diam-diam hanya untuk tugas Anda sendiri agar Anda tampak bekerja jauh lebih cepat dari rekan lain', score: 2, p: 'Individualistis dan tidak membawa manfaat perbaikan sistem bagi organisasi' },
        { key: 'B', text: 'Merancang templat otomatisasi yang telah diuji akurasinya, memaparkannya kepada pimpinan untuk disetujui sebagai alat bantu unit, lalu melatih seluruh rekan agar semua staf dapat bekerja lebih akurat dan efisien', score: 5, p: 'Inovatif, akuntabel lewat uji akurasi & izin pimpinan, serta kolaboratif memberdayakan tim' },
        { key: 'C', text: 'Tetap mengerjakan secara manual seperti kebiasaan lama karena khawatir inovasi Anda dianggap menyalahi kebiasaan senior', score: 3, p: 'Terjebak zona nyaman dan membiarkan inefisiensi berlanjut' },
        { key: 'D', text: 'Mengusulkan ide otomatisasi tersebut saat rapat evaluasi sambil berharap tim TI pusat kelak membuatkan aplikasinya', score: 4, p: 'Memiliki gagasan bagus tetapi pasif padahal mampu membuat prototipe solusi cepat' },
        { key: 'E', text: 'Mengeluhkan lambatnya proses kerja manual di hadapan pimpinan tanpa menawarkan langkah perbaikan nyata', score: 1, p: 'Hanya mengkritik tanpa memberikan solusi padahal memiliki kapabilitas' }
      ],
      'B',
      'Nilai Adaptif dan Kompeten tercermin saat ASN menggunakan keahlian digitalnya untuk menciptakan inovasi terukur, memvalidasinya bersama pimpinan, dan membagikannya agar seluruh tim naik kelas.',
      'Opsi B (Skor 5) langsung membangun, menguji, meminta persetujuan, dan melatih tim, sedangkan Opsi D (Skor 4) baru sebatas mengusulkan tanpa aksi nyata.',
      {
        formula: '[Ciptakan Solusi Teruji] + [Minta Persetujuan Pimpinan] + [Transfer Ilmu ke Tim]',
        keyword: 'Uji akurasi templat otomatisasi, ajukan ke pimpinan, latih rekan',
        mindset: 'Inovasi sejati bernilai ketika dapat direplikasi dan meringankan kerja seluruh organisasi.'
      }
    ),

    // 92. Kompeten - Pembelajaran Berkelanjutan & Perubahan Regulasi
    makeTkp(
      92,
      'Kompeten & Kemampuan Belajar Berkelanjutan',
      'Pemerintah baru saja mengesahkan undang-undang baru yang mengubah secara mendasar tata cara perhitungan dan pelaporan objek kerja di bidang Anda, padahal jadwal bimbingan teknis resmi dari pusat baru akan dilaksanakan dua bulan lagi sementara masyarakat sudah mulai menanyakan aturannya. Langkah Anda adalah...',
      [
        { key: 'A', text: 'Menunggu hingga jadwal bimbingan teknis resmi tiba baru mulai membaca isi undang-undang tersebut', score: 3, p: 'Pasif dan tidak siap menjawab pertanyaan publik selama masa tunggu' },
        { key: 'B', text: 'Menolak menjawab seluruh pertanyaan masyarakat dengan alasan belum mendapatkan pelatihan resmi dari kementerian', score: 2, p: 'Menghambat informasi publik dan rendah inisiatif belajar mandiri' },
        { key: 'C', text: 'Segera mengunduh naskah resmi undang-undang serta aturan turunannya, mempelajarinya secara mandiri, lalu mengajak rekan sejawat mengadakan diskusi bedah aturan (*knowledge sharing*) sambil mengonfirmasi poin krusial ke unit regulasi pusat', score: 5, p: 'Pembelajar sejati (lifelong learner), proaktif, teliti memverifikasi poin krusial, dan berbagi ilmu' },
        { key: 'D', text: 'Membaca ringkasan berita singkat di media daring lalu langsung memberikan tafsir pribadi kepada masyarakat', score: 1, p: 'Ceroboh dan berisiko memberikan informasi hukum yang keliru kepada publik' },
        { key: 'E', text: 'Mempelajari naskah undang-undang secara mandiri di waktu luang agar siap ketika pelatihan resmi dimulai', score: 4, p: 'Mandiri belajar namun belum menginisiasi diskusi penyelarasan pemahaman tim dan konfirmasi pusat' }
      ],
      'C',
      'ASN Kompeten tidak menunggu disuapi pelatihan untuk menguasai regulasi baru. Belajar mandiri dari sumber primer, mengonfirmasi ke otoritas regulasi, dan berbagi ilmu bersama tim menjamin akurasi layanan.',
      'Opsi C (Skor 5) mengombinasikan belajar mandiri, forum *knowledge sharing*, dan validasi ke unit regulasi, sedangkan Opsi E (Skor 4) hanya belajar sendiri tanpa penyelarasan tim.',
      {
        formula: '[Pelajari Sumber Primer Mandiri] + [Bedah Bersama Tim] + [Konfirmasi Otoritas Resmi]',
        keyword: 'Unduh naskah resmi, diskusi tim, konfirmasi poin krusial',
        mindset: 'Penguasaan regulasi yang cepat dan akurat adalah modal kepercayaan masyarakat.'
      }
    ),

    // 93. Adaptif - Perubahan Target Mendadak Pimpinan
    makeTkp(
      93,
      'Adaptif & Inovasi Kerja',
      'Anda telah menyusun rencana presentasi proyeksi anggaran untuk rapat kerja minggu depan secara sangat rinci. Tiba-tiba siang ini terjadi dinamika kebijakan fiskal mendadak sehingga pimpinan meminta seluruh skenario proyeksi diubah menggunakan asumsi makro terbaru dan harus siap besok pagi pukul 08.00. Reaksi Anda adalah...',
      [
        { key: 'A', text: 'Menolak permintaan tersebut karena waktu satu malam tidak manusiawi untuk merombak hasil kerja sepekan', score: 1, p: 'Kaku, resisten terhadap dinamika strategis organisasi, dan kurang daya juang' },
        { key: 'B', text: 'Segera menerima tantangan tersebut dengan tenang, memetakan variabel kunci yang paling terdampak oleh asumsi baru, berkoordinasi membagi pembaruan data bersama tim, dan menyusun sajian proyeksi akurat sebelum pukul 08.00', score: 5, p: 'Sangat tangkas (agile), fokus pada variabel prioritas, kolaboratif, dan menjaga ketepatan waktu serta akurasi' },
        { key: 'C', text: 'Mengubah angka-angka akhir pada salindia presentasi secara perkiraan kasar agar terlihat sudah disesuaikan besok pagi', score: 2, p: 'Tidak akuntabel dan menyesatkan pengambilan keputusan pimpinan' },
        { key: 'D', text: 'Mengerjakan revisi seluruh dokumen sendirian hingga dini hari meskipun berisiko kelelahan dan melewatkan beberapa validasi', score: 4, p: 'Dedikasi tinggi namun kurang cerdas memprioritaskan variabel kunci dan berkoordinasi dengan tim' },
        { key: 'E', text: 'Meminta izin pimpinan agar presentasi besok tetap memakai data lama lalu revisinya menyusul pekan depan', score: 3, p: 'Kurang responsif terhadap urgensi pengambilan keputusan strategis' }
      ],
      'B',
      'Ketangkasan (*agility*) menghadapi perubahan mendadak membutuhkan ketenangan berpikir, fokus pada variabel esensial, koordinasi tim, dan akurasi data tanpa mengorbankan integritas angka.',
      'Opsi B (Skor 5) tangkas memetakan variabel kunci dan menggerakkan koordinasi tim agar akurat tepat waktu, sedangkan Opsi D (Skor 4) bekerja sendiri secara kurang efektif.',
      {
        formula: '[Tetap Tenang & Tangkas] + [Prioritaskan Variabel Kunci] + [Koordinasi Tim Akurat]',
        keyword: 'Petakan variabel terdampak dan bagi pembaruan bersama tim',
        mindset: 'Perubahan mendadak diuji bukan oleh panik, melainkan oleh ketenangan dan strategi kerja.'
      }
    ),

    // 94. Kompeten - Menjaga Kualitas di Tengah Keterbatasan Waktu
    makeTkp(
      94,
      'Kompeten & Kemampuan Belajar Berkelanjutan',
      'Anda ditunjuk mewakili instansi menjadi narasumber dalam seminar publik tentang tata kelola keuangan daerah tiga hari lagi karena narasumber utama mendadak sakit. Tema tersebut masih berkaitan dengan bidang Anda, namun ada beberapa studi kasus terbaru yang belum sepenuhnya Anda kuasai secara mendalam. Sikap Anda adalah...',
      [
        { key: 'A', text: 'Menolak penugasan tersebut dengan alasan persiapan tiga hari terlalu mepet dan takut mengecewakan audiens', score: 2, p: 'Kurang percaya diri dan menghindari kesempatan pengabdian saat instansi membutuhkan' },
        { key: 'B', text: 'Menerima amanah tersebut dengan penuh tanggung jawab, segera mempelajari referensi studi kasus terkini, berdiskusi dengan narasumber utama maupun kolega ahli untuk mematangkan materi, dan berlatih penyampaian agar tampil prima', score: 5, p: 'Bertanggung jawab, pembelajar cepat, kolaboratif menggali referensi ahli, dan menjaga mutu reputasi instansi' },
        { key: 'C', text: 'Menerima tugas tersebut lalu hanya membacakan bahan salindia lama milik narasumber utama apa adanya saat seminar', score: 3, p: 'Formalitas dan berisiko tidak mampu menjawab sesi tanya jawab secara substansial' },
        { key: 'D', text: 'Menerima tugas tersebut dengan syarat panitia meniadakan sesi tanya jawab agar tidak muncul pertanyaan sulit', score: 1, p: 'Tidak profesional dan mengurangi esensi edukasi publik' },
        { key: 'E', text: 'Menerima tugas tersebut dan langsung mempelajari sendiri bahan dari internet tanpa perlu berkonsultasi dengan kolega ahli di kantor', score: 4, p: 'Sigap dan mandiri namun melewatkan validasi substansi dari pakar internal instansi' }
      ],
      'B',
      'Kompetensi terbaik dibangun melalui kesiapan memikul amanah, persiapan matang, kesediaan berkonsultasi dengan pakar internal, dan komitmen menghadirkan kinerja terbaik bagi nama baik instansi.',
      'Opsi B (Skor 5) memadukan kesiapan tanggung jawab, riset kasus terbaru, dan konsultasi pakar internal, sedangkan Opsi E (Skor 4) hanya belajar sendiri tanpa validasi ahli.',
      {
        formula: '[Terima Amanah] + [Riset Intensif & Konsultasi Ahli] + [Tampil Prima]',
        keyword: 'Pelajari kasus terkini, konsultasi kolega ahli, latih penyampaian',
        mindset: 'Tanggung jawab mendadak adalah panggung pembuktian kapasitas seorang ASN unggul.'
      }
    ),

    // 95. TIK & Adaptif - Rapat Daring & Etika Kerja Fleksibel
    makeTkp(
      95,
      'Adaptif & Teknologi Informasi',
      'Instansi Anda menerapkan skema kerja fleksibel (*Flexible Working Arrangement* / WFA) dua hari dalam sepekan guna meningkatkan efisiensi energi kantor. Namun, beberapa anggota tim mulai sulit dihubungi pada jam kerja saat bekerja dari rumah dan sering mematikan kamera tanpa respons saat rapat daring berlangsung. Sikap Anda dalam menyikapi budaya kerja digital ini adalah...',
      [
        { key: 'A', text: 'Ikut bersikap santai saat jadwal kerja dari rumah karena merasa tidak diawasi langsung oleh pimpinan', score: 1, p: 'Menyalahgunakan kepercayaan fleksibilitas kerja dan rendah disiplin diri' },
        { key: 'B', text: 'Menunjukkan keteladanan disiplin tinggi selama WFA (responsif, hadir aktif di rapat daring, laporan progres jelas) sekaligus mengusulkan penyusunan kesepakatan etika kerja digital (*working agreement*) yang transparan bersama tim', score: 5, p: 'Berintegritas, disiplin mandiri, adaptif kerja modern, dan membangun tata kelola tim yang sehat' },
        { key: 'C', text: 'Mengusulkan kepada pimpinan agar kebijakan kerja fleksibel segera dihapuskan seluruhnya agar semua wajib masuk kantor', score: 3, p: 'Menghilangkan manfaat efisiensi modern hanya karena lemahnya kesepakatan disiplin' },
        { key: 'D', text: 'Tetap bekerja disiplin secara pribadi saat WFA tanpa peduli dengan perilaku rekan lain yang sulit dihubungi', score: 4, p: 'Disiplin pribadi baik namun belum berkontribusi memperbaiki efektivitas koordinasi tim' },
        { key: 'E', text: 'Menyindir rekan-rekan yang tidak aktif rapat daring melalui status media sosial pribadi Anda', score: 2, p: 'Tidak profesional dan merusak hubungan kerja tim' }
      ],
      'B',
      'Fleksibilitas kerja modern menuntut kedewasaan disiplin mandiri (*self-management*), akuntabilitas luaran (*output-based*), dan kesepakatan etika komunikasi digital yang disepakati bersama.',
      'Opsi B (Skor 5) menjadi teladan disiplin sekaligus mengusulkan *working agreement* tim, sedangkan Opsi D (Skor 4) hanya disiplin untuk diri sendiri.',
      {
        formula: '[Teladan Disiplin Mandiri] + [Komunikasi Responsif] + [Kesepakatan Kerja Digital]',
        keyword: 'Tunjukkan teladan disiplin dan susun kesepakatan etika kerja daring',
        mindset: 'Kebebasan lokasi kerja harus selalu diimbangi tanggung jawab dan keterjangkauan komunikasi.'
      }
    ),

    // 96. Akuntabilitas & Integritas - Hadiah Pernikahan dari Vendor
    makeTkp(
      96,
      'Akuntabilitas & Integritas Diri',
      'Anda baru saja melangsungkan resepsi pernikahan secara sederhana. Keesokan harinya saat membuka bingkisan tamu, Anda menemukan sebuah kotak berisi emas batangan bernilai puluhan juta rupiah disertai kartu ucapan dari direktur perusahaan yang sedang mengikuti proses tender pengawasan di unit kerja Anda. Langkah paling berintegritas yang Anda lakukan adalah...',
      [
        { key: 'A', text: 'Menyimpannya karena merasa itu merupakan hadiah pernikahan wajar dan bukan terkait langsung dengan urusan kantor', score: 1, p: 'Pelanggaran gratifikasi berat karena pemberi memiliki benturan kepentingan aktif' },
        { key: 'B', text: 'Menjual emas tersebut lalu menyumbangkan seluruh uangnya ke rumah ibadah agar tidak membebani hati nurani', score: 2, p: 'Menyalahi prosedur hukum pelaporan gratifikasi negara' },
        { key: 'C', text: 'Mengembalikan langsung kepada pengirim atau segera melaporkannya melalui Unit Pengendalian Gratifikasi (UPG) / aplikasi GOL KPK dalam batas waktu maksimal 30 hari kerja sesuai ketentuan hukum yang berlaku', score: 5, p: 'Taat hukum mutlak, sangat berintegritas, memahami mekanisme resmi UPG/KPK, dan bebas konflik kepentingan' },
        { key: 'D', text: 'Menitipkannya di brankas kantor hingga proses tender selesai baru kemudian memutuskan akan diapakan', score: 3, p: 'Ragu-ragu dan berisiko melewati batas waktu hukum pelaporan gratifikasi' },
        { key: 'E', text: 'Mengembalikan barang tersebut secara diam-diam lewat kurir tanpa membuat bukti serah terima atau catatan laporan ke UPG', score: 4, p: 'Berniat baik menolak gratifikasi namun belum terdokumentasi akuntabel sebagai perlindungan hukum' }
      ],
      'C',
      'Hadiah dari pihak yang memiliki hubungan jabatan atau benturan kepentingan aktif (peserta tender) adalah gratifikasi yang dilarang. Melaporkannya secara resmi ke UPG/KPK (maksimal 30 hari kerja) menjaga integritas dan perlindungan hukum ASN.',
      'Opsi C (Skor 5) menempuh jalur akuntabel resmi UPG/KPK sesuai hukum, sedangkan Opsi E (Skor 4) mengembalikan secara diam-diam tanpa jejak administrasi resmi.',
      {
        formula: '[Kenali Benturan Kepentingan] + [Tolak/Laporkan ke UPG/KPK <= 30 Hari Kerja] + [Terdokumentasi]',
        keyword: 'Laporkan resmi melalui UPG/KPK maksimal 30 hari kerja',
        mindset: 'Integritas sejati tidak mengenal kompromi meski dibungkus etiket hadiah seremonial.'
      }
    ),

    // 97. Akuntabilitas & Integritas - Permintaan Bocoran Soal/Kisi Seleksi
    makeTkp(
      97,
      'Akuntabilitas & Integritas Diri',
      'Anda ditugaskan menjadi anggota tim panitia teknis penyusun jadwal dan pengawas seleksi pegawai baru di instansi Anda. Seorang paman dekat yang dahulu banyak membantu biaya sekolah Anda menghubungi Anda dan memohon agar Anda membantu meloloskan putranya atau minimal membocorkan informasi penilaian internal. Sikap Anda adalah...',
      [
        { key: 'A', text: 'Menolak permintaan tersebut secara sangat santun dan tegas, menjelaskan bahwa sistem seleksi berjalan objektif transparan dan Anda terikat sumpah integritas, serta tetap mendoakan dan memberi semangat agar sepupu belajar dari materi resmi publik', score: 5, p: 'Integritas kokoh anti-nepotisme, tetap santun menjaga silaturahmi keluarga tanpa melanggar hukum' },
        { key: 'B', text: 'Memberikan sedikit gambaran soal wawancara secara lisan saja sebagai bentuk balas budi atas jasa paman dahulu', score: 1, p: 'Pelanggaran berat integritas, kebocoran rahasia seleksi, dan praktik nepotisme' },
        { key: 'C', text: 'Memblokir nomor telepon paman dan memutus komunikasi keluarga selama proses seleksi berlangsung', score: 3, p: 'Menjaga integritas tetapi cara komunikasinya kasar dan merusak hubungan kekeluargaan' },
        { key: 'D', text: 'Mengatakan Anda tidak bisa membantu karena seluruh sistem diawasi komputer secara ketat sehingga percuma mencoba', score: 4, p: 'Menolak dengan baik tetapi terkesan menolak karena takut sistem, bukan karena kesadaran prinsip integritas' },
        { key: 'E', text: 'Mengusulkan kepada rekan panitia lain agar memberikan perhatian khusus saat menilai berkas sepupu Anda', score: 2, p: 'Tetap merupakan upaya intervensi kolusi/nepotisme' }
      ],
      'A',
      'Utang budi keluarga tidak boleh dibayar dengan mengkhianati sumpah jabatan dan merampas hak peserta lain yang jujur. Menolak dengan santun, tegas berprinsip, dan mendorong persiapan jujur adalah standar integritas tertinggi.',
      'Opsi A (Skor 5) menolak berlandaskan kesadaran prinsip sumpah integritas secara santun, sedangkan Opsi D (Skor 4) menolak dengan alasan teknis ketakutan pada pengawasan sistem.',
      {
        formula: '[Tolak Tegas Berprinsip] + [Komunikasi Santun Keluarga] + [Dukung Persiapan Jujur]',
        keyword: 'Tolak santun-tegas berdasar sumpah integritas dan dukung belajar resmi',
        mindset: 'Menghormati jasa keluarga paling mulia adalah dengan menjadi aparatur yang jujur dan bersih.'
      }
    ),

    // 98. Akuntabilitas & Integritas - Mengakui Kekeliruan Perhitungan
    makeTkp(
      98,
      'Akuntabilitas & Integritas Diri',
      'Satu jam setelah Anda menyerahkan berkas ringkasan perhitungan proyeksi penerimaan yang akan digunakan pimpinan dalam rapat lintas kementerian sore ini, Anda menyadari ada satu rumus sel yang salah referensi sehingga hasil akhir meleset cukup signifikan. Pimpinan belum menyadari kesalahan tersebut. Tindakan Anda adalah...',
      [
        { key: 'A', text: 'Segera melapor secara jujur dan proaktif kepada pimpinan sebelum rapat dimulai, mengakui kekeliruan rumus tersebut, sekaligus langsung menyerahkan dokumen revisi yang sudah diverifikasi ulang secara teliti', score: 5, p: 'Sangat akuntabel, jujur berani mengakui kesalahan, proaktif membawa solusi revisi sebelum berdampak buruk' },
        { key: 'B', text: 'Diam saja dan berharap tidak ada peserta rapat yang menanyakan rincian angka tersebut secara mendalam', score: 1, p: 'Tidak jujur dan membahayakan kualitas keputusan strategis pimpinan serta reputasi instansi' },
        { key: 'C', text: 'Menunggu hingga pimpinan menanyakan atau menemukan sendiri kesalahan itu baru Anda memperbaikinya', score: 2, p: 'Menghindari tanggung jawab dan berisiko mempermalukan pimpinan di forum eksternal' },
        { key: 'D', text: 'Melaporkan kesalahan tersebut kepada pimpinan sambil meminta maaf, lalu baru mulai menghitung ulang setelah rapat selesai', score: 4, p: 'Jujur melapor namun kurang sigap langsung menyiapkan perbaikan sebelum rapat berlangsung' },
        { key: 'E', text: 'Menyalahkan format file mentah yang dikirimkan rekan seksi lain sebagai penyebab rumus Anda bergeser', score: 3, p: 'Mencari kambing hitam dan tidak menunjukkan kepemilikan tanggung jawab' }
      ],
      'A',
      'Akuntabilitas sejati diukur dari keberanian mengakui kesalahan lebih awal sebelum menimbulkan kerugian keputusan, disertai kesiapan langsung menghadirkan data perbaikan yang valid.',
      'Opsi A (Skor 5) langsung melapor jujur sekaligus menyerahkan versi revisi terverifikasi sebelum rapat, sedangkan Opsi D (Skor 4) melapor tetapi belum membawa perbaikan.',
      {
        formula: '[Lapor Jujur Segera] + [Bawa Solusi Revisi Valid] + [Cegah Dampak Keputusan]',
        keyword: 'Segera akui jujur dan serahkan revisi terverifikasi sebelum rapat',
        mindset: 'Keberanian meralat kekeliruan lebih awal menyelamatkan wibawa organisasi.'
      }
    ),

    // 99. Akuntabilitas & Integritas - Disiplin Waktu & Kehadiran
    makeTkp(
      99,
      'Akuntabilitas & Integritas Diri',
      'Suatu pagi terjadi kemacetan luar biasa akibat kecelakaan truk di jalan utama menuju kantor sehingga Anda memperkirakan akan terlambat 15 menit dari batas absensi pagi. Seorang rekan yang sudah tiba di kantor mengirim pesan menawarkan jasa untuk membantu melakukan presensi atas nama Anda atau menuliskan keterangan izin dinas luar fiktif. Sikap Anda adalah...',
      [
        { key: 'A', text: 'Menerima tawaran rekan agar catatan tunjangan kinerja bulan ini tidak terkena potongan keterlambatan', score: 1, p: 'Pemalsuan presensi/keterangan dinas dan melanggar integritas disiplin ASN' },
        { key: 'B', text: 'Menolak tegas tawaran tersebut, mengabarkan kondisi kemacetan secara jujur kepada atasan langsung, melakukan presensi sesuai jam kedatangan sebenarnya, serta menuntaskan seluruh target pekerjaan hari itu secara penuh', score: 5, p: 'Jujur, siap menerima konsekuensi aturan disiplin, komunikatif ke atasan, dan tetap berkomitmen pada kinerja' },
        { key: 'C', text: 'Memilih putar balik dan mengajukan cuti sakit dadakan agar tidak tercatat terlambat di sistem kehadiran', score: 2, p: 'Manipulasi alasan sakit dan mengorbankan produktivitas kerja satu hari penuh' },
        { key: 'D', text: 'Menolak tawaran rekan, lalu datang diam-diam ke meja kerja tanpa perlu memberi kabar keterlambatan kepada atasan', score: 4, p: 'Jujur menolak kecurangan namun kurang komunikatif dalam tata krama kedinasan' },
        { key: 'E', text: 'Menolak kali ini saja tetapi meminta rekan tetap siap membantu lain kali jika ada rapat pagi penting', score: 3, p: 'Integritas tidak konsisten dan membuka peluang pelanggaran di masa depan' }
      ],
      'B',
      'Integritas dimulai dari hal paling sederhana: kejujuran presensi. Menolak manipulasi kehadiran, melapor jujur, dan siap menanggung konsekuensi administratif jauh lebih terhormat daripada mengorbankan kejujuran demi nominal potongan tunjangan.',
      'Opsi B (Skor 5) jujur menolak kecurangan, komunikatif melapor ke atasan, dan tetap menuntaskan target, sedangkan Opsi D (Skor 4) tidak memberi kabar keterlambatan.',
      {
        formula: '[Tolak Manipulasi Presensi] + [Kabar Jujur ke Atasan] + [Tuntaskan Kinerja]',
        keyword: 'Presensi sesuai jam asli dan kabari atasan secara jujur',
        mindset: 'Hal kecil yang jujur adalah fondasi kepercayaan untuk amanah besar.'
      }
    ),

    // 100. Akuntabilitas & Integritas - Efisiensi Anggaran Perjalanan Dinas
    makeTkp(
      100,
      'Akuntabilitas & Integritas Diri',
      'Anda dan dua rekan ditugaskan melakukan perjalanan dinas pemantauan ke luar provinsi selama tiga hari. Setelah kegiatan lapangan selesai dengan tuntas pada hari kedua sore, sebenarnya seluruh agenda telah rampung dan tim dapat kembali lebih awal dengan menghemat biaya penginapan satu malam. Namun, rekan Anda mengajak tetap tinggal hingga hari ketiga untuk berwisata karena anggaran hotel tiga malam sudah cair. Sikap Anda adalah...',
      [
        { key: 'A', text: 'Menyetujui ajakan rekan untuk jalan-jalan di hari ketiga karena surat tugas memang tertulis selama tiga hari', score: 1, p: 'Pemborosan uang rakyat dan penyalahgunaan perjalanan dinas untuk wisata pribadi' },
        { key: 'B', text: 'Mengajak tim kembali ke kantor segera setelah seluruh agenda dinas dan berita acara tuntas, serta menyusun pertanggungjawaban (*at cost*) sesuai biaya riil dengan mengembalikan sisa dana yang tidak terpakai ke kas negara', score: 5, p: 'Sangat akuntabel, hemat uang negara (prinsip at cost), berintegritas tinggi, dan disiplin tugas' },
        { key: 'C', text: 'Memilih pulang lebih awal sendirian sambil membiarkan kedua rekan tetap tinggal menikmati sisa hari di hotel', score: 4, p: 'Menjaga integritas pribadi namun kurang berupaya mengingatkan tim untuk akuntabel bersama' },
        { key: 'D', text: 'Tetap tinggal di kamar hotel pada hari ketiga untuk beristirahat tanpa ikut jalan-jalan agar tidak melanggar etika', score: 3, p: 'Tetap menimbulkan pemborosan biaya penginapan negara tanpa agenda kerja' },
        { key: 'E', text: 'Menyetujui berwisata asalkan tidak mengunggah foto liburan ke media sosial agar tidak diketahui pimpinan', score: 2, p: 'Menyembunyikan pelanggaran etika penggunaan anggaran negara' }
      ],
      'B',
      'Pengelolaan APBN menganut prinsip efisiensi dan *at cost* (biaya riil). Setiap rupiah sisa perjalanan dinas yang tidak diperlukan wajib dikembalikan ke kas negara sebagai bentuk tanggung jawab terhadap uang pajak rakyat.',
      'Opsi B (Skor 5) mengajak seluruh tim pulang efisien dan mengembalikan sisa anggaran ke kas negara, sedangkan Opsi C (Skor 4) hanya menyelamatkan diri sendiri.',
      {
        formula: '[Prinsip At Cost] + [Ajak Tim Efisien] + [Kembalikan Sisa Dana ke Kas Negara]',
        keyword: 'Pertanggungjawaban biaya riil dan kembalikan sisa dana',
        mindset: 'Anggaran dinas adalah amanah pajak rakyat, bukan bonus liburan aparatur.'
      }
    ),

    // 101. Profesionalisme - Keseimbangan Tugas Utama vs Ajakan Bisnis
    makeTkp(
      101,
      'Akuntabilitas & Integritas Diri',
      'Seorang rekan sekantor menjalankan bisnis sampingan penjualan daring yang cukup ramai. Akhir-akhir ini, ia sering meninggalkan meja kerjanya pada jam pelayanan untuk mengemas paket pesanan dan meminta Anda menutupi pekerjaannya jika kepala seksi menanyakan keberadaannya. Tindakan paling profesional yang Anda lakukan adalah...',
      [
        { key: 'A', text: 'Membantu menutupinya demi rasa solidaritas pertemanan di kantor agar ia tidak mendapat surat peringatan', score: 1, p: 'Ikut berbohong dan menormalisasi pengabaian kewajiban jam kerja ASN' },
        { key: 'B', text: 'Menolak permintaan untuk menutupi kesalahannya secara santun, mengingatkannya secara empat mata agar menjalankan usaha sampingan hanya di luar jam kerja dinas tanpa mengorbankan tugas negara, dan melaporkan secara berjenjang jika perilaku berulang mengganggu layanan', score: 5, p: 'Profesional, jujur, menegakkan disiplin kerja dengan cara persuasif berjenjang, dan menjaga mutu layanan' },
        { key: 'C', text: 'Menolak membantunya dan membiarkan ia menanggung sendiri akibatnya tanpa perlu menegurnya secara pribadi', score: 4, p: 'Menjaga integritas diri tetapi kurang kepedulian mengingatkan rekan secara konstruktif' },
        { key: 'D', text: 'Menerima permintaannya dengan syarat ia memberikan komisi dari hasil penjualan barangnya kepada Anda', score: 2, p: 'Transaksional dan memperparah pelanggaran disiplin kerja' },
        { key: 'E', text: 'Langsung memfoto aktivitas pengemasan paketnya secara diam-diam dan menyebarkannya ke grup pegawai lain', score: 3, p: 'Tidak beretika dalam pembinaan rekan kerja dan memicu kegaduhan internal' }
      ],
      'B',
      'ASN terikat ketentuan jam kerja dan kewajiban mendahulukan tugas negara. Solidaritas sejati bukan menutupi pelanggaran disiplin, melainkan mengingatkan rekan secara santun agar kembali profesional.',
      'Opsi B (Skor 5) menolak menutupi kesalahan sekaligus melakukan pembinaan persuasif berjenjang, sedangkan Opsi C (Skor 4) membiarkan tanpa upaya mengingatkan.',
      {
        formula: '[Tolak Tutupi Pelanggaran] + [Ingatkan Empat Mata Santun] + [Eskalasi Berjenjang]',
        keyword: 'Tolak menutupi, ingatkan jalankan usaha di luar jam kerja',
        mindset: 'Teman kerja yang baik menyelamatkan rekannya dari pelanggaran disiplin, bukan menutupinya.'
      }
    ),

    // 102. Profesionalisme - Menjaga Aset Inventaris Laptop Kantor
    makeTkp(
      102,
      'Akuntabilitas & Integritas Diri',
      'Anda dipinjami perangkat laptop inventaris Barang Milik Negara (BMN) berperforma tinggi oleh kantor untuk menunjang pengolahan data analisis. Suatu akhir pekan, adik Anda meminta izin memasang beberapa gim berat bajakan di laptop dinas tersebut untuk dimainkan bersama teman-temannya. Sikap Anda adalah...',
      [
        { key: 'A', text: 'Mengizinkannya selama dua jam saja asalkan seluruh berkas gim dihapus kembali sebelum hari Senin pagi', score: 2, p: 'Membahayakan keamanan sistem dari malware perangkat lunak bajakan' },
        { key: 'B', text: 'Menolak secara tegas namun ramah, menjelaskan bahwa perangkat tersebut adalah aset negara berisi data kerja penting yang rentan virus dari aplikasi ilegal, serta menawarkan solusi menggunakan perangkat pribadi di rumah', score: 5, p: 'Bertanggung jawab penuh atas keamanan BMN, patuh hukum hak cipta & keamanan data, komunikatif' },
        { key: 'C', text: 'Mengizinkannya memasang gim tersebut selama membeli lisensi resmi menggunakan uang pribadi adik Anda', score: 3, p: 'Tetap menyalahi peruntukan inventaris kantor untuk hiburan pribadi' },
        { key: 'D', text: 'Menolak permintaan tersebut dengan menyembunyikan laptop di lemari terkunci tanpa memberikan penjelasan apa pun', score: 4, p: 'Berhasil mengamankan aset tetapi kurang mengedukasi keluarga mengenai etika aset negara' },
        { key: 'E', text: 'Membuatkan akun pengguna (*user account*) terpisah di laptop kantor tersebut agar berkas kerja tidak tercampur dengan gim', score: 1, p: 'Tetap membuka celah keamanan malware dan menyalahgunakan BMN' }
      ],
      'B',
      'Setiap ASN wajib memelihara dan mengamankan Barang Milik Negara (BMN) yang dipercayakan kepadanya dari penyalahgunaan pribadi maupun risiko keamanan siber (*malware*/perangkat lunak bajakan).',
      'Opsi B (Skor 5) menolak tegas secara edukatif dan menawarkan alternatif perangkat pribadi, sedangkan Opsi D (Skor 4) hanya menyembunyikan tanpa komunikasi edukatif.',
      {
        formula: '[Lindungi Aset BMN] + [Cegah Risiko Malware] + [Edukasi Keluarga Ramah]',
        keyword: 'Tolak tegas-ramah karena BMN berisi data kerja dan rawan malware',
        mindset: 'Perangkat dinas membawa data negara yang keamanannya melekat pada integritas pemegangnya.'
      }
    ),

    // 103. Profesionalisme - Menghadapi Bujukan Keringanan Sanksi Audit
    makeTkp(
      103,
      'Akuntabilitas & Integritas Diri',
      'Sebagai auditor internal, Anda menemukan ketidaksesuaian prosedur keuangan di sebuah satuan kerja daerah yang dipimpin oleh mantan dosen pembimbing skripsi Anda semasa kuliah dahulu. Beliau mengajak Anda makan siang berdua dan secara halus berharap temuan tersebut cukup dicatat secara lisan tanpa masuk laporan resmi. Sikap Anda adalah...',
      [
        { key: 'A', text: 'Tetap menghormati beliau sebagai mantan dosen secara personal, namun menyampaikan secara tegas dan santun bahwa sebagai auditor Anda wajib menjaga independensi serta mencatat seluruh temuan objektif sesuai bukti audit demi perbaikan tata kelola satuan kerja beliau', score: 5, p: 'Independensi audit mutlak, berintegritas tinggi, tetap beradab santun, dan berorientasi perbaikan tata kelola' },
        { key: 'B', text: 'Meringankan redaksi temuan dalam laporan tertulis agar hubungan baik dengan mantan dosen tetap terjaga', score: 1, p: 'Menggadaikan independensi profesi auditor dan menyembunyikan fakta audit' },
        { key: 'C', text: 'Meminta beliau segera mengembalikan selisih keuangan hari ini agar temuan tidak perlu dicatat di laporan', score: 2, p: 'Menghilangkan jejak audit (*audit trail*) dan melanggar standar pelaporan pemeriksaan' },
        { key: 'D', text: 'Menghindari pertemuan makan siang tersebut dan langsung menyerahkan berkas temuan kepada ketua tim tanpa berkomunikasi lagi', score: 4, p: 'Menjaga independensi namun kurang proaktif memberi klarifikasi profesional serta melaporkan potensi benturan ke ketua tim' },
        { key: 'E', text: 'Mencatat temuan secara lengkap namun membiarkan beliau membaca draf rahasia tim pemeriksa sebelum pembahasan resmi', score: 3, p: 'Melanggar protokol kerahasiaan kertas kerja pemeriksaan' }
      ],
      'A',
      'Independensi dan objektivitas adalah nyawa profesi pengawasan. Rasa hormat personal kepada guru atau senior tidak boleh mengurangi ketegasan pelaporan fakta demi perbaikan tata kelola pemerintahan yang bersih.',
      'Opsi A (Skor 5) menjaga ketegasan independensi dengan komunikasi beradab yang menekankan tujuan perbaikan tata kelola, sedangkan Opsi D (Skor 4) cenderung pasif menghindar.',
      {
        formula: '[Jaga Independensi Mutlak] + [Santun Menghormati Personal] + [Catat Fakta Objektif]',
        keyword: 'Hormati personal namun tegas catat temuan objektif demi perbaikan',
        mindset: 'Laporan audit yang jujur justru merupakan bentuk kepedulian terbaik untuk menyehatkan organisasi.'
      }
    ),

    // 104. Anti-Radikalisme & Loyal - Konten Intoleran di Grup Alumni
    makeTkp(
      104,
      'Anti-Radikalisme & Moderasi',
      'Di grup perpesanan alumni sekolah kedinasan Anda, seorang anggota mengunggah tulisan panjang yang mengajak menolak sistem pemerintahan demokrasi Pancasila, menyebut sistem konstitusi RI tidak sah, dan menganjurkan pegawai negeri bersikap pasif dalam menjalankan program pemerintah. Tindakan terbaik Anda adalah...',
      [
        { key: 'A', text: 'Menyampaikan tanggapan moderat yang tenang, terdidik, dan berbasis fakta konstitusi untuk meluruskan narasi tersebut bahwa Pancasila adalah konsensus luhur pemersatu bangsa dan ASN terikat sumpah setia NKRI, sekaligus mengingatkan pengurus grup menertibkan konten anti-Pancasila', score: 5, p: 'Berani melakukan kontra-narasi moderat yang santun-ilmiah, teguh membela ideologi Pancasila, dan proaktif menjaga ruang digital' },
        { key: 'B', text: 'Menghapus pesan tersebut dari layar ponsel Anda dan diam saja agar tidak memicu perdebatan panjang di grup', score: 3, p: 'Pasif membiarkan narasi anti-Pancasila memengaruhi anggota grup lain' },
        { key: 'C', text: 'Menyerang pengirim pesan dengan kata-kata kasar dan mengancam melaporkannya ke aparat keamanan secara emosional', score: 2, p: 'Niat membela ideologi namun cara agresif emosional justru memperkeruh polarisasi' },
        { key: 'D', text: 'Menghubungi admin grup secara pribadi agar menghapus pesan tersebut tanpa perlu memberikan pelurusan pemahaman di grup', score: 4, p: 'Tindakan kuratif baik namun belum menghadirkan kontra-narasi edukatif bagi anggota yang telanjur membaca' },
        { key: 'E', text: 'Menyimpan tulisan tersebut untuk dibagikan ulang di grup lain guna melihat tanggapan masyarakat luas', score: 1, p: 'Turut menyebarluaskan propaganda anti-Pancasila dan melanggar kesetiaan ASN' }
      ],
      'A',
      'ASN wajib menjadi garda depan moderasi dan penjaga ideologi Pancasila. Menghadapi propaganda anti-NKRI di ruang digital dilakukan melalui kontra-narasi tenang, cerdas, berbasis konsensus kebangsaan, serta penertiban etika grup.',
      'Opsi A (Skor 5) menghadirkan pelurusan narasi moderat yang mencerdaskan sekaligus menertibkan grup, sedangkan Opsi D (Skor 4) hanya meminta hapus pesan tanpa edukasi.',
      {
        formula: '[Kontra-Narasi Moderat & Santun] + [Tegaskan Sumpah Pancasila/NKRI] + [Tertibkan Grup]',
        keyword: 'Luruskan tenang berbasis konstitusi dan ingatkan pengurus grup',
        mindset: 'Diam di hadapan propaganda pemecah bangsa memberi ruang tumbuh bagi radikalisme.'
      }
    ),

    // 105. Anti-Radikalisme & Loyal - Penolakan Hormat Bendera oleh Rekan
    makeTkp(
      105,
      'Anti-Radikalisme & Moderasi',
      'Saat mengikuti upacara bendera peringatan Hari Kemerdekaan di halaman kantor, Anda melihat seorang staf baru di barisan sebelah sengaja tidak mengangkat tangan untuk memberi hormat kepada Sang Merah Putih dan bergumam bahwa menghormati bendera bertentangan dengan keyakinan barunya. Sikap paling tepat yang Anda lakukan setelah upacara selesai adalah...',
      [
        { key: 'A', text: 'Langsung menegur dan memarahinya keras-keras di tengah lapangan upacara agar dilihat seluruh peserta', score: 2, p: 'Tidak bijak, mempermalukan di depan umum, dan berpotensi memicu resistensi ekstrem' },
        { key: 'B', text: 'Mengajaknya berdialog secara persuasif dan empat mata mengenai makna penghormatan bendera sebagai simbol penghargaan jasa pahlawan dan wujud kesetiaan ASN pada NKRI (bukan penyembahan), serta melaporkan kepada pejabat pembina kepegawaian jika ia tetap bersikukuh menolak aturan', score: 5, p: 'Persuasif humanis, meluruskan pemahaman kebangsaan secara tepat, dan tetap tegas pada mekanisme pembinaan ASN' },
        { key: 'C', text: 'Menganggap hal itu sebagai hak kebebasan berkeyakinan individu sehingga tidak perlu dipermasalahkan', score: 1, p: 'Mengabaikan pelanggaran kewajiban dasar kesetiaan ASN terhadap simbol negara' },
        { key: 'D', text: 'Langsung melaporkan kejadian tersebut secara tertulis ke bagian kepegawaian tanpa mengajaknya bicara terlebih dahulu', score: 4, p: 'Tegas mengikuti prosedur pelaporan namun melewatkan pendekatan dialog persuasif awal' },
        { key: 'E', text: 'Menjauhi staf baru tersebut dan menyarankan rekan lain tidak mengajaknya bergabung dalam kegiatan kantor', score: 3, p: 'Mengucilkan justru mendorong individu semakin terisolasi masuk ke lingkaran eksklusif radikal' }
      ],
      'B',
      'Penanganan indikasi awal intoleransi/radikalisme pada rekan ASN dilakukan melalui dialog persuasif yang mencerahkan makna kebangsaan, diikuti eskalasi pembinaan resmi apabila tidak menunjukkan perubahan.',
      'Opsi B (Skor 5) memadukan edukasi persuasif empat mata dan ketegasan eskalasi ke pembina jika tetap menolak, sedangkan Opsi D (Skor 4) langsung melapor tanpa dialog persuasif.',
      {
        formula: '[Dialog Persuasif Mencerahkan] + [Luruskan Makna Simbol Negara] + [Eskalasi Pembina Jika Membangkang]',
        keyword: 'Dialog empat mata luruskan makna simbol negara, lapor jika bersikukuh',
        mindset: 'Deradikalisasi paling efektif memadukan pendekatan hati yang teduh dan ketegasan aturan negara.'
      }
    ),

    // 106. Anti-Radikalisme & Moderasi - Kajian Eksklusif di Fasilitas Kantor
    makeTkp(
      106,
      'Anti-Radikalisme & Moderasi',
      'Anda adalah pengurus kegiatan kerohanian di lingkungan kantor. Sekelompok kecil pegawai mengusulkan untuk mengundang penceramah dari luar yang rekam jejak ceramahnya di media sosial dikenal sering mengafirkan kelompok berbeda pandangan dan merendahkan pemeluk agama lain. Keputusan Anda sebagai pengurus adalah...',
      [
        { key: 'A', text: 'Menyetujui usulan tersebut dengan syarat panitia meminta penceramah berbicara lembut saja selama di kantor', score: 2, p: 'Berisiko tinggi menyusupkan paham intoleran ke dalam fasilitas resmi negara' },
        { key: 'B', text: 'Menolak usulan tersebut secara bijaksana dan transparan dengan berpedoman pada prinsip moderasi beragama instansi, lalu menawarkan daftar penceramah kredibel yang dikenal menyejukkan, inklusif, dan memperkuat persatuan bangsa', score: 5, p: 'Tegas menjaga moderasi beragama di instansi negara, santun komunikatif, dan memberikan alternatif solutif' },
        { key: 'C', text: 'Menyetujui usulan tersebut agar Anda tidak dituduh membatasi aspirasi kelompok tertentu', score: 1, p: 'Gagal menjaga ruang publik instansi dari paham intoleransi' },
        { key: 'D', text: 'Menolak usulan tersebut tanpa penjelasan lalu meniadakan seluruh jadwal kajian kerohanian selama satu semester', score: 3, p: 'Menghilangkan kegiatan pembinaan rohani positif secara menyeluruh' },
        { key: 'E', text: 'Menolak secara halus dengan alasan anggaran honorarium penceramah eksternal belum tersedia bulan ini', score: 4, p: 'Berhasil mencegah penceramah intoleran namun belum menegakkan alasan prinsip moderasi secara terbuka' }
      ],
      'B',
      'Fasilitas pembinaan rohani di instansi pemerintah harus menjadi ruang penguatan **moderasi beragama** (komitmen kebangsaan, toleransi, anti-kekerasan, akomodatif budaya), bukan panggung ujaran kebencian.',
      'Opsi B (Skor 5) tegas menolak berbasis prinsip moderasi sekaligus menawarkan alternatif penceramah inklusif, sedangkan Opsi E (Skor 4) memakai alasan teknis anggaran tanpa edukasi prinsip.',
      {
        formula: '[Tolak Tegas Narasi Intoleran] + [Tegakkan Prinsip Moderasi] + [Tawarkan Narasumber Inklusif]',
        keyword: 'Tolak bijak berdasar moderasi beragama dan tawarkan penceramah menyejukkan',
        mindset: 'Pembinaan spiritual ASN harus menumbuhkan kasih sayang, toleransi, dan cinta tanah air.'
      }
    ),

    // 107. Loyal & Komitmen Kebangsaan - Penugasan Mendadak ke Wilayah Perbatasan
    makeTkp(
      107,
      'Loyal & Komitmen Kebangsaan',
      'Setelah dua tahun bekerja nyaman di kantor pusat ibu kota, Anda menerima surat keputusan mutasi rotasi dinas untuk memperkuat unit pelayanan baru di pulau terluar perbatasan negara selama tiga tahun. Keluarga Anda awalnya sempat berat melepas kepergian Anda. Sikap loyalitas ASN yang paling tepat adalah...',
      [
        { key: 'A', text: 'Mencari celah koneksi pejabat tinggi di pusat agar surat keputusan mutasi tersebut dapat dibatalkan', score: 1, p: 'Melanggar sumpah kesediaan ditempatkan di seluruh NKRI dan menempuh jalur kolusi' },
        { key: 'B', text: 'Menerima penugasan tersebut dengan lapang dada sebagai wujud pengabdian kepada NKRI, memberikan pengertian penuh kasih kepada keluarga agar tenang, dan mempersiapkan diri secara optimal untuk membangun layanan terbaik di wilayah perbatasan', score: 5, p: 'Loyalitas paripurna, siap mengabdi di seluruh pelosok NKRI, dewasa mengelola komunikasi keluarga, dan berorientasi kontribusi' },
        { key: 'C', text: 'Menerima mutasi tersebut secara terpaksa namun mengajukan cuti panjang terlebih dahulu sebelum berangkat agar dapat menunda penempatan', score: 2, p: 'Rendah keikhlasan pengabdian dan menghambat percepatan operasional unit baru' },
        { key: 'D', text: 'Menjalankan surat tugas tersebut dengan patuh meski secara batin merasa kecewa karena jauh dari kenyamanan kota besar', score: 4, p: 'Patuh menjalankan perintah dinas tetapi belum memaknai tugas perbatasan secara antusias dan solutif' },
        { key: 'E', text: 'Mempertimbangkan untuk mengundurkan diri dari status ASN karena tidak siap meninggalkan zona nyaman di ibu kota', score: 3, p: 'Tidak selaras dengan komitmen awal seleksi ASN siap ditempatkan di seluruh Indonesia' }
      ],
      'B',
      'Core Values Loyal menuntut ASN mendahulukan kepentingan bangsa dan negara di atas kepentingan pribadi, termasuk kesediaan penuh mengabdi di wilayah 3T demi pemerataan kehadiran negara.',
      'Opsi B (Skor 5) menerima dengan ikhlas, menenangkan keluarga, dan mempersiapkan kontribusi optimal, sedangkan Opsi D (Skor 4) menjalankan sekadar kepatuhan pasif dengan rasa kecewa.',
      {
        formula: '[Siap Mengabdi Seluruh NKRI] + [Komunikasi Bijak Keluarga] + [Persiapan Kontribusi Optimal]',
        keyword: 'Terima lapang dada, beri pengertian keluarga, siap membangun perbatasan',
        mindset: 'Penempatan di perbatasan adalah kehormatan menjadi wajah terdepan NKRI.'
      }
    ),

    // 108. Loyal & Komitmen Kebangsaan - Menjaga Nama Baik Instansi di Ruang Publik
    makeTkp(
      108,
      'Loyal & Komitmen Kebangsaan',
      'Ketika menghadiri acara reuni keluarga besar, beberapa kerabat melontarkan kritik pedas dan generalisasi bahwa "seluruh pegawai di instansi Anda korup dan lamban bekerja" berdasarkan pemberitaan kasus oknum di televisi. Anda tahu mayoritas rekan kerja Anda bekerja sangat jujur dan keras. Tanggapan Anda yang paling bijaksana adalah...',
      [
        { key: 'A', text: 'Ikut membenarkan tudingan tersebut dan menceritakan keburukan-keburukan internal kantor agar dianggap jujur oleh keluarga', score: 1, p: 'Merusak martabat instansi sendiri dan membocorkan persoalan internal secara tidak etis' },
        { key: 'B', text: 'Menanggapi dengan kepala dingin dan rendah hati, mengakui bahwa perbuatan oknum harus diproses hukum tanpa toleransi, sekaligus menjelaskan secara objektif berbagai reformasi digital serta sistem pengawasan ketat yang sedang berjalan untuk membuktikan perbaikan nyata', score: 5, p: 'Loyal cerdas, tidak defensif buta, objektif berbasis fakta reformasi, dan menjaga kehormatan korps' },
        { key: 'C', text: 'Marah besar dan berdebat panas membela instansi sambil menuduh media massa sengaja memfitnah pegawai negeri', score: 2, p: 'Defensif emosional dan tidak menunjukkan sikap terbuka terhadap kontrol publik' },
        { key: 'D', text: 'Tersenyum sopan lalu mengalihkan pembicaraan ke topik lain agar suasana reuni keluarga tetap ceria', score: 4, p: 'Menjaga suasana santai namun melewatkan kesempatan meluruskan informasi reformasi secara objektif' },
        { key: 'E', text: 'Memilih segera pulang dari acara reuni karena merasa tersinggung profesi Anda direndahkan', score: 3, p: 'Reaktif personal dan tidak mampu menjalankan peran humas alami ASN' }
      ],
      'B',
      'Loyalitas sehat terhadap instansi bukan berarti membela oknum yang salah, melainkan tegas menolak perilaku oknum sekaligus mengedukasi masyarakat secara santun mengenai upaya reformasi dan bukti kerja keras mayoritas ASN.',
      'Opsi B (Skor 5) bersikap objektif mengakui penindakan oknum sekaligus memaparkan fakta reformasi, sedangkan Opsi D (Skor 4) hanya mengalihkan topik tanpa meluruskan persepsi.',
      {
        formula: '[Tenang & Rendah Hati] + [Tegas Tolak Oknum] + [Paparkan Bukti Reformasi Objektif]',
        keyword: 'Akui penindakan oknum dan jelaskan fakta reformasi secara objektif',
        mindset: 'Cara terbaik membela nama baik instansi adalah lewat objektivitas dan keteladanan kinerja.'
      }
    ),

    // 109. Anti-Radikalisme & Moderasi - Deteksi Dini Konten Ekstremisme Remaja
    makeTkp(
      109,
      'Anti-Radikalisme & Moderasi',
      'Sebagai ASN yang juga dipercaya menjadi pembina karang taruna di lingkungan tempat tinggal Anda, Anda melihat seorang remaja tetangga mulai sering membagikan kutipan ekstrem yang membenarkan aksi kekerasan atas nama agama dan menjauhi kegiatan kebersamaan pemuda kampung. Langkah pencegahan dini paling tepat yang Anda ambil adalah...',
      [
        { key: 'A', text: 'Membiarkannya karena urusan pola pikir remaja sepenuhnya merupakan tanggung jawab pribadi orang tuanya', score: 1, p: 'Apatis terhadap bahaya radikalisasi generasi muda di lingkungan sekitar' },
        { key: 'B', text: 'Mendekati remaja tersebut secara humanis melalui kegiatan positif karang taruna, mengajak berdialog hangat tanpa menghakimi, berkomunikasi bijak dengan orang tua serta tokoh masyarakat moderat untuk pendampingan, dan berkoordinasi dengan aparat terkait bila terindikasi jaringan berbahaya', score: 5, p: 'Pencegahan dini (early warning) komprehensif, humanis, kolaboratif dengan keluarga & tokoh lokal, serta taat jalur keamanan' },
        { key: 'C', text: 'Mengeluarkan remaja tersebut dari keanggotaan karang taruna agar tidak memengaruhi pemuda kampung lainnya', score: 2, p: 'Pengucilan justru mempercepat proses radikalisasi ekstremisme' },
        { key: 'D', text: 'Memberitahukan kekhawatiran Anda kepada ketua RT saja agar pengurus kampung yang menindaklanjuti', score: 4, p: 'Ada kepedulian melapor tetapi belum aktif melibatkan pendekatan humanis sebagai pembina pemuda' },
        { key: 'E', text: 'Menegurnya secara terbuka di depan seluruh anggota karang taruna agar ia merasa malu dan berhenti', score: 3, p: 'Mempermalukan di muka umum memicu sikap defensif dan permusuhan sosial' }
      ],
      'B',
      'Pencegahan radikalisme (*countering violent extremism*) sejak dini mengandalkan pendekatan humanis inklusif, merangkul kembali ke ruang sosial positif, melibatkan keluarga dan tokoh moderat, serta kewaspadaan koordinasi aparat jika terindikasi jaringan.',
      'Opsi B (Skor 5) merangkul humanis, menggandeng keluarga dan tokoh moderat, serta waspada koordinasi aparat, sedangkan Opsi D (Skor 4) hanya melempar ke ketua RT.',
      {
        formula: '[Rangkul Humanis] + [Libatkan Keluarga & Tokoh Moderat] + [Koordinasi Aparat Jika Berbahaya]',
        keyword: 'Dekati humanis tanpa menghakimi, gandeng orang tua & tokoh moderat',
        mindset: 'Merangkul lebih dini jauh lebih menyelamatkan daripada mengucilkan.'
      }
    ),

    // 110. Loyal & Anti-Radikalisme - Berita Hoaks Kebijakan Negara di Lingkungan Masyarakat
    makeTkp(
      110,
      'Loyal & Komitmen Kebangsaan',
      'Menjelang peluncuran kebijakan penyesuaian subsidi dan tarif layanan publik pemerintah, beredar luas pesan berantai provokatif di grup warga yang memelintir isi aturan resmi dan menghasut masyarakat melakukan aksi perusakan fasilitas umum. Sebagai ASN yang memahami naskah regulasi aslinya, tindakan paling bertanggung jawab yang Anda lakukan adalah...',
      [
        { key: 'A', text: 'Membiarkan pesan berantai tersebut beredar karena merasa bukan tugas resmi Anda untuk meluruskan opini warga di luar jam kantor', score: 2, p: 'Pasif membiarkan provokasi anarkis dan hoaks berkembang di masyarakat' },
        { key: 'B', text: 'Segera membagikan tautan naskah regulasi resmi dan infografis klarifikasi dari otoritas pemerintah dengan bahasa sederhana yang menyejukkan, mengajak warga memeriksa fakta sebelum bertindak, serta mengimbau penyampaian aspirasi secara damai sesuai koridor hukum', score: 5, p: 'Loyal, komunikatif edukatif, meredam provokasi anarkis berbasis fakta resmi, dan menjaga ketertiban umum' },
        { key: 'C', text: 'Mengikuti emosi sebagian warga dengan ikut mengeluhkan kebijakan pemerintah di grup tersebut agar dianggap pro-rakyat', score: 1, p: 'Melanggar loyalitas ASN dan memperkeruh eskalasi konflik sosial' },
        { key: 'D', text: 'Hanya menuliskan komentar singkat bahwa berita itu hoaks tanpa menyertakan sumber resmi atau penjelasan yang mudah dipahami warga', score: 4, p: 'Berani menyanggah hoaks namun kurang meyakinkan karena tidak menyertakan bukti sumber resmi' },
        { key: 'E', text: 'Keluar dari grup warga untuk menghindari perdebatan mengenai kebijakan pemerintah', score: 3, p: 'Menghindar dari peran ASN sebagai penyampai informasi publik yang menenangkan' }
      ],
      'B',
      'Sebagai pelaksana kebijakan publik sekaligus perekat bangsa, ASN berperan aktif meluruskan disinformasi provokatif menggunakan sumber resmi yang mudah dipahami masyarakat serta mendorong penyampaian aspirasi secara damai dan konstitusional.',
      'Opsi B (Skor 5) menyajikan bukti sumber resmi secara menyejukkan dan mengarahkan aspirasi damai, sedangkan Opsi D (Skor 4) hanya menyebut hoaks tanpa data rujukan.',
      {
        formula: '[Sajikan Sumber Resmi Sederhana] + [Bahasa Menyejukkan] + [Arahkan Aspirasi Damai]',
        keyword: 'Bagikan infografis resmi dan imbau penyampaian aspirasi damai',
        mindset: 'Informasi jernih dari seorang ASN mampu meredam kepanikan dan menjaga ketertiban publik.'
      }
    )
  ];
}
