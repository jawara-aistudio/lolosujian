import { makeTkp } from '../helpers/builder.mjs';

export function getTryout4TkpPart1() {
  return [
    // 66. Pelayanan Publik - Wajib Pajak Lansia Gagap Digital
    makeTkp(
      66,
      'Pelayanan Publik',
      'Menjelang batas akhir pelaporan SPT Tahunan, ruang pelayanan pajak dipadati antrean panjang. Seorang pensiunan guru berusia 70 tahun datang dengan ponsel lama karena kebingungan mengisi e-Filing secara daring dan hampir menangis takut dikenai denda keterlambatan. Sikap paling tepat yang Anda lakukan sebagai petugas loket adalah...',
      [
        { key: 'A', text: 'Menyerahkan brosur langkah pengisian e-Filing dan meminta beliau membacanya perlahan di kursi tunggu', score: 3, p: 'Normatif, memberi informasi namun belum membantu menyelesaikan hambatan teknis lansia' },
        { key: 'B', text: 'Meminta beliau kembali besok bersama cucunya yang lebih paham menggunakan telepon pintar', score: 2, p: 'Menambah beban waktu dan biaya transportasi warga lansia' },
        { key: 'C', text: 'Menenangkan beliau dengan ramah, memandunya langkah demi langkah menggunakan komputer asistensi kantor hingga pelaporan tuntas, dan mencetakkan bukti terima resminya', score: 5, p: 'Berorientasi pelayanan prima, humanis, inklusif, dan menuntaskan masalah warga' },
        { key: 'D', text: 'Meminta petugas keamanan membantu mencarikan kursi duduk sambil menunggu giliran petugas khusus asistensi selesai istirahat', score: 4, p: 'Peduli dan sopan namun masih pasif menunggu petugas lain' },
        { key: 'E', text: 'Menegur beliau agar seharusnya melapor sejak bulan Januari supaya tidak merepotkan petugas saat antrean penuh', score: 1, p: 'Tidak empatik, menyalahkan wajib pajak, dan mencederai etika pelayanan publik' }
      ],
      'C',
      'Core Values Berorientasi Pelayanan menuntut ASN responsif, ramah, cekatan, dan solutif terutama terhadap kelompok rentan seperti lansia agar hak dan kewajiban warga terpenuhi tanpa hambatan.',
      'Opsi C (Skor 5) langsung memfasilitasi asistensi hingga tuntas dan memberi kepastian bukti terima, sedangkan Opsi D (Skor 4) masih pasif menunda dan menyerahkan ke petugas lain.',
      {
        formula: '[Tenangkan dengan Empati] + [Asistensi Langsung Tuntas] + [Bukti Kepastian]',
        keyword: 'Pandu langkah demi langkah hingga tuntas',
        mindset: 'Pelayanan publik unggul hadir menjembatani kesenjangan literasi digital warga.'
      }
    ),

    // 67. Pelayanan Publik - Kesalahan Data Sertifikat Warga
    makeTkp(
      67,
      'Pelayanan Publik',
      'Seorang warga mendatangi kantor pelayanan dengan nada sangat marah karena terdapat kesalahan penulisan nama pada dokumen izin usahanya yang baru terbit kemarin, padahal dokumen itu harus dipakai siang ini untuk pengajuan kredit bank. Setelah Anda cek, kekeliruan input memang berasal dari rekan satu tim Anda. Tindakan Anda adalah...',
      [
        { key: 'A', text: 'Menjelaskan bahwa kesalahan itu diperbuat oleh rekan shift kemarin dan memintanya menunggu rekan tersebut datang', score: 2, p: 'Melempar tanggung jawab internal instansi kepada warga' },
        { key: 'B', text: 'Meminta maaf secara tulus atas nama instansi, segera memprioritaskan penerbitan ulang dokumen revisi melalui jalur percepatan sesuai SOP, dan memastikan akurasi data sebelum diserahkan', score: 5, p: 'Bertanggung jawab penuh atas nama instansi, proaktif memperbaiki kesalahan, dan solutif' },
        { key: 'C', text: 'Meminta warga tersebut mengisi formulir permohonan revisi dari awal dan mengantre kembali selama lima hari kerja normal', score: 3, p: 'Kaku prosedural padahal kesalahan bukan berasal dari pihak pemohon' },
        { key: 'D', text: 'Menerima keluhannya dengan tenang lalu melaporkan berkas tersebut ke kepala seksi untuk menunggu disposisi persetujuan cetak ulang', score: 4, p: 'Tenang dan mengikuti hierarki namun cenderung lambat untuk kebutuhan mendesak' },
        { key: 'E', text: 'Meminta warga tersebut tidak berteriak di ruang publik karena akan mengganggu kenyamanan pegawai lain', score: 1, p: 'Defensif, tidak solutif, dan memicu eskalasi emosi pemohon' }
      ],
      'B',
      'Saat terjadi kekeliruan internal instansi, ASN wajib bersikap akuntabel atas nama organisasi, tidak saling menyalahkan di depan publik, dan segera memulihkan hak warga secara cepat.',
      'Opsi B (Skor 5) langsung mengambil alih tanggung jawab organisasi dan memproses percepatan sesuai SOP, sedangkan Opsi D (Skor 4) hanya melapor ke atasan tanpa upaya percepatan aktif.',
      {
        formula: '[Akui & Minta Maaf atas Nama Instansi] + [Perbaikan Cepat Sesuai SOP] + [Cek Akurasi]',
        keyword: 'Prioritaskan perbaikan revisi tanpa menyalahkan rekan',
        mindset: 'Di hadapan masyarakat, ASN adalah satu wajah organisasi yang bertanggung jawab penuh.'
      }
    ),

    // 68. Pelayanan Publik - Transparansi Biaya & Calo
    makeTkp(
      68,
      'Pelayanan Publik',
      'Saat bertugas di pos pelayanan perizinan, Anda melihat seorang oknum calo di halaman parkir menawarkan jasa "jalur cepat" berbiaya jutaan rupiah kepada warga desa yang baru datang. Warga tersebut tampak ragu dan hampir menyerahkan berkas aslinya kepada calo itu. Langkah paling tepat yang Anda ambil adalah...',
      [
        { key: 'A', text: 'Membiarkannya karena area halaman parkir berada di luar kewenangan meja pelayanan di dalam gedung', score: 1, p: 'Apatis terhadap praktik pungli dan merugikan masyarakat' },
        { key: 'B', text: 'Menghampiri warga tersebut dengan santun, mengedukasi bahwa seluruh layanan resmi gratis/transparan tanpa perantara, memandunya masuk ke loket resmi, serta melaporkan aktivitas calo ke petugas keamanan dan pimpinan', score: 5, p: 'Proaktif melindungi warga, edukatif, menutup celah percaloan, dan melapor sesuai prosedur' },
        { key: 'C', text: 'Memasang pengumuman tambahan bertuliskan "Awas Calo" di pintu masuk gedung keesokan harinya', score: 3, p: 'Bersifat jangka panjang normatif namun membiarkan korban saat itu tertipu' },
        { key: 'D', text: 'Memanggil satpam untuk mengusir oknum calo tersebut tanpa perlu menemui warga yang kebingungan', score: 4, p: 'Tegas menertibkan namun belum langsung memberikan pendampingan kepada warga' },
        { key: 'E', text: 'Merekam kejadian tersebut dengan ponsel pribadi untuk diunggah sebagai konten peringatan di akun media sosial pribadi', score: 2, p: 'Tidak menyelesaikan masalah secara langsung dan melanggar etika penanganan insiden' }
      ],
      'B',
      'Pelayanan publik bersih menuntut ASN aktif melindungi masyarakat dari praktik percaloan dengan memberikan pendampingan langsung dan menegakkan transparansi prosedur.',
      'Opsi B (Skor 5) menyelamatkan warga sekaligus menindaklanjuti sistem keamanan, sedangkan Opsi D (Skor 4) hanya meminta satpam bertindak tanpa membimbing warga.',
      {
        formula: '[Lindungi Warga Langsung] + [Edukasi Layanan Resmi] + [Koordinasi Keamanan]',
        keyword: 'Hampiri warga, pandu ke loket resmi, laporkan calo',
        mindset: 'Memberantas calo dimulai dari kepastian bahwa layanan resmi mudah, cepat, dan ramah.'
      }
    ),

    // 69. Pelayanan Publik - Komplain Viral di Media Sosial
    makeTkp(
      69,
      'Pelayanan Publik',
      'Anda adalah admin pengelola layanan pengaduan publik sebuah instansi. Suatu sore, sebuah unggahan keluhan warga mengenai lambatnya pencairan klaim layanan menjadi viral di media sosial dengan ribuan komentar negatif. Setelah ditelusuri, keterlambatan terjadi karena pemohon belum mengunggah satu dokumen syarat wajib. Sikap Anda adalah...',
      [
        { key: 'A', text: 'Membalas kolom komentar secara terbuka dengan membeberkan seluruh data pribadi dan kesalahan pemohon agar citra instansi bersih', score: 1, p: 'Melanggar perlindungan data pribadi dan bersikap defensif terhadap warga' },
        { key: 'B', text: 'Menghapus komentar-komentar negatif dan menutup kolom komentar akun resmi instansi sementara waktu', score: 2, p: 'Anti-kritik dan menurunkan kepercayaan publik secara drastis' },
        { key: 'C', text: 'Menjawab secara profesional dan empatik di kolom publik tanpa membuka data privasi, menghubungi pemohon melalui pesan langsung untuk membantu melengkapi dokumen yang kurang, dan menjadikannya bahan evaluasi kejelasan panduan aplikasi', score: 5, p: 'Komunikasi krisis publik elegan, jaga privasi, solutif tuntas, dan perbaikan sistemik' },
        { key: 'D', text: 'Menyampaikan tanggapan standar bahwa permohonan sedang diproses sesuai ketentuan lalu menyerahkan tindak lanjutnya kepada bidang humas', score: 4, p: 'Aman dan sopan namun kurang cepat memfasilitasi kelengkapan berkas pemohon' },
        { key: 'E', text: 'Membiarkan unggahan tersebut mereda sendiri karena kesalahan teknis berada di pihak pemohon', score: 3, p: 'Pasif terhadap reputasi pelayanan publik dan kebutuhan informasi warga' }
      ],
      'C',
      'Manajemen pengaduan publik modern mengedepankan respons empatik, perlindungan data pribadi, penyelesaian akar masalah pemohon, dan perbaikan berkelanjutan pada panduan layanan.',
      'Opsi C (Skor 5) menyelesaikan kasus pemohon secara privat-empatik sekaligus memperbaiki sistem, sedangkan Opsi D (Skor 4) hanya memberi jawaban normatif dan menunggu humas.',
      {
        formula: '[Respons Empatik Jaga Privasi] + [Bantu Tuntaskan Berkas] + [Evaluasi Sistem]',
        keyword: 'Tanggap profesional, hubungi privat, perbaiki panduan',
        mindset: 'Setiap keluhan publik adalah data berharga untuk meningkatkan mutu layanan.'
      }
    ),

    // 70. Pelayanan Publik - Penugasan Layanan Bergerak Wilayah Terpencil
    makeTkp(
      70,
      'Pelayanan Publik',
      'Instansi Anda mengadakan program layanan keliling pembuatan dokumen kependudukan ke desa terpencil yang hanya dapat diakses melalui jalan berlumpur selama tiga jam perjalanan. Saat tiba di lokasi, hujan deras turun dan jumlah warga yang hadir melebihi kuota target harian dua kali lipat. Tindakan tim Anda yang paling tepat adalah...',
      [
        { key: 'A', text: 'Menghentikan layanan tepat ketika kuota awal terpenuhi agar tim dapat pulang sebelum jalanan makin gelap', score: 2, p: 'Kurang empatik terhadap warga terpencil yang telah menempuh perjalanan jauh' },
        { key: 'B', text: 'Menata ulang alur kerja tim agar lebih efisien, memperpanjang waktu layanan semaksimal mungkin dengan tetap menjaga keselamatan perjalanan pulang, serta mendata sisa berkas warga secara terverifikasi untuk dikirimkan hasilnya lewat aparat desa', score: 5, p: 'Adaptif, solutif maksimal, tetap memperhatikan keselamatan, dan tidak meninggalkan warga pulang dengan tangan kosong' },
        { key: 'C', text: 'Melayani warga sesuai urutan datang hingga jam dinas selesai, lalu meminta sisanya datang sendiri ke kantor pusat di kabupaten', score: 3, p: 'Formalitas jam kerja tanpa solusi bagi keterbatasan akses warga desa' },
        { key: 'D', text: 'Menghubungi pimpinan di kantor pusat untuk meminta izin menambah jam lembur tim di lokasi', score: 4, p: 'Baik dan patuh koordinasi namun belum menyiapkan skema pengelolaan antrean berkas sisa' },
        { key: 'E', text: 'Membatalkan kegiatan layanan keliling karena cuaca hujan berisiko merusak perangkat komputer', score: 1, p: 'Menyerah pada kendala lapangan dan mengecewakan antusiasme masyarakat' }
      ],
      'B',
      'Pelayanan jemput bola di wilayah 3T menuntut daya juang tinggi, kreativitas pengelolaan antrean, dan kepastian penyelesaian layanan bagi warga yang aksesnya terbatas.',
      'Opsi B (Skor 5) memaksimalkan layanan sekaligus memberi skema distribusi berkas sisa lewat aparat desa, sedangkan Opsi D (Skor 4) baru sebatas meminta izin lembur.',
      {
        formula: '[Optimalkan Alur Layanan] + [Data Sisa Berkas Terverifikasi] + [Kirim via Aparat Desa]',
        keyword: 'Efisiensikan alur dan fasilitasi pengiriman sisa berkas',
        mindset: 'Kehadiran negara paling dirasakan saat melayani warga di pelosok tersulit.'
      }
    ),

    // 71. Pelayanan Publik - Prioritas Jam Istirahat vs Pemohon Darurat
    makeTkp(
      71,
      'Pelayanan Publik',
      'Dua menit sebelum bel waktu istirahat siang berbunyi, seorang ibu menggendong balita yang sedang demam datang ke loket layanan BPJS/kesehatan untuk mengurus aktivasi darurat kepesertaan agar anaknya segera mendapat tindakan rawat inap. Rekan-rekan Anda sudah bersiap keluar mencari makan siang. Sikap Anda adalah...',
      [
        { key: 'A', text: 'Menunda waktu istirahat sejenak dengan ikhlas untuk segera memproses aktivasi darurat tersebut hingga tuntas, lalu bergantian istirahat setelah kondisi tertangani', score: 5, p: 'Prioritas kemanusiaan dan pelayanan darurat tanpa menunda, dedikasi tinggi' },
        { key: 'B', text: 'Meminta ibu tersebut menunggu di ruang tunggu selama satu jam hingga loket dibuka kembali pukul 13.00', score: 2, p: 'Kaku birokratis dan mengabaikan urgensi keselamatan balita' },
        { key: 'C', text: 'Menerima berkasnya terlebih dahulu agar ia tenang, namun baru memproses input sistem setelah selesai makan siang', score: 3, p: 'Tampak ramah tetapi tetap menunda penanganan kondisi medis darurat' },
        { key: 'D', text: 'Menanyakan apakah ada rekan lain yang belum lapar untuk menggantikan Anda melayani ibu tersebut', score: 4, p: 'Ada kepedulian namun mengandalkan kesediaan orang lain terlebih dahulu' },
        { key: 'E', text: 'Menyarankan ibu tersebut membayar secara mandiri dulu di rumah sakit karena loket akan segera tutup istirahat', score: 1, p: 'Tidak sensitif terhadap kondisi darurat dan kemampuan ekonomi warga' }
      ],
      'A',
      'Dalam pelayanan publik, kondisi darurat kemanusiaan (kesehatan/keselamatan) harus selalu diprioritaskan di atas rutinitas jam istirahat pribadi melalui pengaturan giliran kerja yang fleksibel.',
      'Opsi A (Skor 5) langsung menunda istirahat sejenak demi menuntaskan kasus darurat, sedangkan Opsi D (Skor 4) mencoba melempar ke rekan yang belum lapar.',
      {
        formula: '[Prioritas Kemanusiaan Darurat] + [Tunda Istirahat Sejenak] + [Tuntas Cepat]',
        keyword: 'Proses aktivasi darurat hingga tuntas terlebih dahulu',
        mindset: 'Sedikit pengorbanan kenyamanan petugas dapat menyelamatkan nyawa masyarakat.'
      }
    ),

    // 72. Pelayanan Publik - Permintaan Layanan di Luar Kewenangan Instansi
    makeTkp(
      72,
      'Pelayanan Publik',
      'Seorang petani datang jauh-jauh dari kecamatan lain ke kantor dinas Anda untuk mengurus bantuan bibit unggul, padahal setelah Anda periksa, program bantuan tersebut dikelola oleh dinas pertanian di gedung berbeda yang berjarak dua kilometer. Tindakan terbaik Anda adalah...',
      [
        { key: 'A', text: 'Memberi tahu singkat bahwa beliau salah kantor dan memintanya mencari sendiri gedung dinas pertanian', score: 2, p: 'Benar secara kewenangan tetapi dingin dan kurang membantu warga' },
        { key: 'B', text: 'Menjelaskan dengan ramah instansi yang berwenang, menuliskan alamat lengkap serta daftar syarat berkas yang diperlukan agar tidak bolak-balik, dan membantu menghubungi loket informasi dinas terkait untuk memastikan layanan tersedia', score: 5, p: 'Sangat empatik, informatif, membantu kepastian layanan lintas dinas tanpa melangkahi wewenang' },
        { key: 'C', text: 'Menjelaskan dengan sopan bahwa program tersebut berada di dinas pertanian lalu menunjukkan arah jalannya dari depan pintu', score: 4, p: 'Sopan dan membantu arah namun belum memastikan kelengkapan syarat dan ketersediaan layanan' },
        { key: 'D', text: 'Menerima berkas pengajuan petani tersebut dan berjanji akan mengurusnya sendiri meski bukan kewenangan dinas Anda', score: 3, p: 'Niat baik tetapi menyalahi prosedur kewenangan antarinstansi dan berisiko berkas tertahan' },
        { key: 'E', text: 'Menyalahkan petugas desa yang tidak memberi informasi jelas sehingga warga salah alamat', score: 1, p: 'Tidak solutif dan merendahkan aparat pemerintahan lain' }
      ],
      'B',
      'Prinsip *no wrong door policy* dalam pelayanan publik mendorong ASN memberikan rujukan informasi yang akurat, ramah, dan tuntas meski layanan berada di instansi lain, tanpa melanggar batas kewenangan.',
      'Opsi B (Skor 5) memastikan warga mendapat info syarat dan konfirmasi loket tujuan agar tidak bolak-balik, sedangkan Opsi C (Skor 4) hanya menunjukkan arah jalan.',
      {
        formula: '[Ramah & Jelas Kewenangan] + [Info Syarat Lengkap] + [Koordinasi Rujukan]',
        keyword: 'Beri info lengkap, bantu konfirmasi dinas tujuan agar tidak bolak-balik',
        mindset: 'Birokrasi yang baik memastikan tidak ada warga pulang kebingungan.'
      }
    ),

    // 73. Pelayanan Publik - Evaluasi Standar Layanan Berkelanjutan
    makeTkp(
      73,
      'Pelayanan Publik',
      'Hasil survei Indeks Kepuasan Masyarakat (IKM) triwulan ini di unit Anda masih mendapat nilai sangat baik (91,5), namun terdapat catatan kecil dari beberapa pemohon mengenai ruang laktasi yang kurang terawat dan informasi alur layanan yang tulisannya terlalu kecil. Sikap Anda dalam rapat evaluasi adalah...',
      [
        { key: 'A', text: 'Mengusulkan perbaikan segera ruang laktasi, memperbesar papan infografis alur layanan dengan huruf ramah baca, serta menambahkan kanal umpan balik cepat agar kualitas layanan terus meningkat', score: 5, p: 'Perbaikan tiada henti (continuous improvement), peka detail inklusif, tidak cepat puas' },
        { key: 'B', text: 'Mencatat masukan tersebut sebagai bahan pertimbangan apabila masih ada sisa anggaran pada akhir tahun depan', score: 4, p: 'Menerima masukan tetapi kurang urgensi dan menunda perbaikan sederhana' },
        { key: 'C', text: 'Menganggap catatan tersebut wajar karena tidak mungkin memuaskan 100 persen pengunjung dan skor IKM sudah sangat tinggi', score: 2, p: 'Cepat berpuas diri dan mengabaikan suara minoritas pengguna layanan' },
        { key: 'D', text: 'Menyerahkan urusan ruang laktasi sepenuhnya kepada bagian rumah tangga tanpa perlu dibahas di rapat kinerja', score: 3, p: 'Parsial dan kurang kolaboratif dalam peningkatan mutu layanan' },
        { key: 'E', text: 'Menghapus kolom saran terbuka pada kuesioner IKM berikutnya agar penilaian lebih ringkas', score: 1, p: 'Menutup ruang evaluasi publik dan anti terhadap perbaikan' }
      ],
      'A',
      'ASN berorientasi pelayanan wajib melakukan perbaikan tiada henti (*continuous improvement*), menghargai setiap detail saran warga termasuk fasilitas ibu menyusui dan aksesibilitas informasi.',
      'Opsi A (Skor 5) langsung mengeksekusi perbaikan konkret dan kanal umpan balik, sedangkan Opsi B (Skor 4) menunda hingga akhir tahun depan.',
      {
        formula: '[Anti Cepat Puas] + [Tindak Lanjut Detail Inklusif] + [Perbaikan Berkelanjutan]',
        keyword: 'Segera perbaiki ruang laktasi dan papan informasi ramah baca',
        mindset: 'Skor tinggi bukan akhir perjalanan, melainkan standar minimal untuk ditingkatkan.'
      }
    ),

    // 74. Jejaring Kerja & Kolaboratif - Ego Sektoral Antarunit
    makeTkp(
      74,
      'Kolaboratif & Jejaring Kerja',
      'Anda ditugaskan memimpin proyek penyusunan laporan kinerja lintas bidang yang melibatkan Bidang Anggaran, Bidang Operasional, dan Bidang TI. Dua kepala bidang saling bersikukuh bahwa format pelaporan bidang merekalah yang paling benar sehingga pengumpulan data mandek selama sepekan. Tindakan Anda adalah...',
      [
        { key: 'A', text: 'Membuat dua versi laporan terpisah agar masing-masing bidang merasa dihargai pendapatnya', score: 2, p: 'Tidak efisien dan merusak kesatuan standar laporan organisasi' },
        { key: 'B', text: 'Memfasilitasi rapat koordinasi teknis bersama, memetakan kebutuhan data utama pimpinan, dan merancang templat terpadu yang mengakomodasi indikator esensial setiap bidang secara objektif', score: 5, p: 'Kolaboratif, mediator konstruktif, berorientasi tujuan bersama, dan mengikis ego sektoral' },
        { key: 'C', text: 'Melaporkan kebuntuan tersebut kepada pimpinan tertinggi dan menunggu keputusan format baku yang dipilih atasan', score: 4, p: 'Patuh struktur namun minim upaya menjembatani kesepakatan tim terlebih dahulu' },
        { key: 'D', text: 'Menggunakan format dari bidang yang datanya paling cepat masuk agar tenggat waktu tetap terkejar', score: 3, p: 'Pragmatis jangka pendek namun berisiko menghilangkan indikator penting bidang lain' },
        { key: 'E', text: 'Mengundurkan diri dari posisi ketua tim proyek karena perbedaan pendapat antarkepala bidang sulit disatukan', score: 1, p: 'Menghindar dari tanggung jawab kepemimpinan dan gagal berkolaborasi' }
      ],
      'B',
      'Nilai Kolaboratif menuntut kemampuan membangun sinergi lintas unit, mendengarkan perspektif setiap bidang, dan menyatukan standar kerja demi kepentingan organisasi di atas ego sektoral.',
      'Opsi B (Skor 5) aktif memfasilitasi kompromi objektif berbasis kebutuhan organisasi, sedangkan Opsi C (Skor 4) langsung melempar keputusan ke atasan.',
      {
        formula: '[Mediasi Lintas Bidang] + [Acuan Tujuan Bersama] + [Templat Terpadu Objektif]',
        keyword: 'Fasilitasi rapat teknis dan rancang templat terpadu',
        mindset: 'Kolaborasi unggul menyatukan keunggulan tiap unit menjadi satu kekuatan bersama.'
      }
    ),

    // 75. Jejaring Kerja & Kolaboratif - Rekan Baru Kesulitan Adaptasi
    makeTkp(
      75,
      'Kolaboratif & Jejaring Kerja',
      'Seorang CPNS baru baru saja ditempatkan di tim audit Anda. Pada bulan pertama, ia terlihat sangat canggung, sering keliru menggunakan aplikasi kertas kerja, dan takut bertanya sehingga memperlambat penyelesaian berkas tim. Padahal Anda sendiri memiliki beban target pekerjaan yang padat. Sikap Anda adalah...',
      [
        { key: 'A', text: 'Mengambil alih seluruh bagian pekerjaannya setiap kali ia lambat agar target tim tidak terganggu', score: 3, p: 'Membantu sesaat tetapi menghambat kemandirian belajar pegawai baru' },
        { key: 'B', text: 'Meluangkan waktu terjadwal untuk membimbing dasar penggunaan aplikasi secara ramah, membagikan panduan ringkas, serta membuka ruang tanya jawab agar ia segera mandiri dan berkontribusi optimal', score: 5, p: 'Kolaboratif, suportif, memberdayakan rekan, dan membangun kapasitas tim jangka panjang' },
        { key: 'C', text: 'Menyuruhnya mempelajari sendiri buku manual tebal di rumah agar tidak mengganggu fokus kerja senior di kantor', score: 2, p: 'Individualistis dan menciptakan iklim kerja yang tidak ramah' },
        { key: 'D', text: 'Mengusulkan kepada atasan agar CPNS tersebut diikutsertakan dalam pelatihan formal pada batch bulan depan', score: 4, p: 'Konstruktif tetapi kurang cepat menjawab kebutuhan adaptasi tim bulan ini' },
        { key: 'E', text: 'Mengeluhkan kinerjanya di grup rekan senior karena merasa tim Anda mendapatkan pegawai yang kurang siap', score: 1, p: 'Merusak psikologis tim, tidak suportif, dan tidak profesional' }
      ],
      'B',
      'Dalam tim kerja ASN, keberhasilan bersifat kolektif. Membimbing rekan baru agar cepat mandiri merupakan investasi kolaboratif yang memperkuat produktivitas seluruh unit.',
      'Opsi B (Skor 5) aktif melakukan pendampingan terstruktur menuju kemandirian, sedangkan Opsi D (Skor 4) pasif menunggu jadwal pelatihan bulan depan.',
      {
        formula: '[Mentoring Terjadwal] + [Panduan Praktis] + [Dorong Kemandirian Tim]',
        keyword: 'Luangkan waktu bimbingan terjadwal agar segera mandiri',
        mindset: 'Tim yang kuat tumbuh ketika anggota senior memberdayakan anggota baru.'
      }
    ),

    // 76. Jejaring Kerja & Kolaboratif - Kemitraan dengan Kampus/Komunitas
    makeTkp(
      76,
      'Kolaboratif & Jejaring Kerja',
      'Unit Anda mendapat amanah mengedukasi literasi keuangan dan kesadaran pajak bagi pelaku UMKM muda di seluruh kabupaten, namun jumlah staf penyuluh sangat terbatas. Gagasan strategis paling efektif yang Anda ajukan adalah...',
      [
        { key: 'A', text: 'Menjalankan penyuluhan seadanya sesuai jumlah staf yang ada walaupun hanya menjangkau sebagian kecil kecamatan', score: 3, p: 'Pasif menerima keterbatasan tanpa terobosan jejaring kerja' },
        { key: 'B', text: 'Membangun kemitraan strategis dengan perguruan tinggi (Relawan Pajak mahasiswa), asosiasi UMKM lokal, dan dinas koperasi guna memperluas jangkauan edukasi secara terstruktur dan terukur', score: 5, p: 'Pemanfaatan jejaring pentahelix (kolaboratif strategis), memperluas dampak dengan sumber daya efisien' },
        { key: 'C', text: 'Meminta penambahan anggaran perekrutan pegawai honorer baru untuk menjadi tenaga penyuluh lapangan', score: 2, p: 'Membebani anggaran negara tanpa memanfaatkan potensi kolaborasi ekosistem' },
        { key: 'D', text: 'Mengunggah materi presentasi ke situs web instansi dan mengimbau pelaku UMKM mengunduhnya secara mandiri', score: 4, p: 'Efisien secara digital namun kurang interaktif dan kurang menyentuh UMKM akar rumput' },
        { key: 'E', text: 'Menunda pelaksanaan program edukasi hingga tahun depan menunggu formasi CPNS penyuluh baru tersedia', score: 1, p: 'Menghambat target program publik dan tidak memiliki daya inisiatif' }
      ],
      'B',
      'Core Values Kolaboratif mendorong pemanfaatan berbagai sumber daya bersama (*pentahelix*: pemerintah, akademisi, komunitas, bisnis, media) untuk melipatgandakan dampak layanan publik.',
      'Opsi B (Skor 5) menggerakkan jejaring lintas pemangku kepentingan secara aktif, sedangkan Opsi D (Skor 4) hanya mengandalkan unggahan satu arah.',
      {
        formula: '[Sinergi Pentahelix] + [Berbagi Sumber Daya] + [Perluas Dampak Terukur]',
        keyword: 'Gandeng perguruan tinggi, asosiasi UMKM, dan dinas terkait',
        mindset: 'Keterbatasan internal dapat dilampaui melalui jejaring kolaborasi yang kokoh.'
      }
    ),

    // 77. Jejaring Kerja & Kolaboratif - Perbedaan Gaya Kerja Antargenerasi
    makeTkp(
      77,
      'Kolaboratif & Jejaring Kerja',
      'Anda tergabung dalam tim penyusun kajian kebijakan bersama seorang analis senior yang terbiasa bekerja dengan dokumen cetak dan diskusi tatap muka panjang, sementara Anda dan anggota muda lainnya lebih nyaman berkolaborasi cepat lewat dokumen daring (*cloud*). Perbedaan gaya kerja ini mulai memicu gesekan kecil. Sikap Anda adalah...',
      [
        { key: 'A', text: 'Memaksa analis senior segera meninggalkan cara lama karena sudah tidak relevan dengan zaman digital', score: 1, p: 'Tidak menghormati senior dan memicu konflik antargenerasi' },
        { key: 'B', text: 'Mengajak tim menyepakati pola kerja hibrida: memanfaatkan dokumen *cloud* untuk efisiensi pembaruan data sekaligus menjadwalkan sesi diskusi tatap muka terarah serta menyiapkan ringkasan cetak bagi senior jika dibutuhkan', score: 5, p: 'Sangat kolaboratif, menghargai kekuatan lintas generasi, adaptif, dan menjaga produktivitas tim' },
        { key: 'C', text: 'Bekerja terpisah sesuai kenyamanan masing-masing lalu menggabungkan seluruh naskah sehari sebelum tenggat waktu', score: 3, p: 'Minim sinergi dan berisiko menghasilkan dokumen yang tidak selaras' },
        { key: 'D', text: 'Mengikuti sepenuhnya pola kerja cetak milik analis senior demi menjaga kesopanan meskipun prosesnya jauh lebih lambat', score: 4, p: 'Menghormati senior tetapi mengorbankan efisiensi kolaborasi modern tim' },
        { key: 'E', text: 'Meminta ketua proyek memindahkan analis senior tersebut ke tim lain yang tidak banyak menggunakan teknologi', score: 2, p: 'Eksklusif dan menyia-nyiakan pengalaman substantif analis senior' }
      ],
      'B',
      'Kolaborasi lintas generasi menyatukan ketajaman pengalaman senior dengan kelincahan teknologi generasi muda melalui kesepakatan kerja yang saling menghormati.',
      'Opsi B (Skor 5) merancang jembatan kerja hibrida yang memanfaatkan kelebihan semua pihak, sedangkan Opsi D (Skor 4) terlalu pasif mengorbankan efisiensi.',
      {
        formula: '[Hormati Pengalaman Senior] + [Pola Kerja Hibrida] + [Sinergi Lintas Generasi]',
        keyword: 'Sepakati kolaborasi hibrida dokumen cloud dan diskusi terarah',
        mindset: 'Perbedaan gaya kerja bukan penghalang, melainkan pelengkap ketangguhan tim.'
      }
    ),

    // 78. Jejaring Kerja & Kolaboratif - Kritik Tajam Saat Rapat Tim
    makeTkp(
      78,
      'Kolaboratif & Jejaring Kerja',
      'Dalam rapat evaluasi proyek lintas divisi, seorang rekan dari unit lain mengkritik tajam bagian analisis data yang Anda susun di hadapan pimpinan dengan nada cukup keras karena menganggap proyeksi Anda terlalu optimistis. Reaksi profesional yang paling tepat Anda tunjukkan adalah...',
      [
        { key: 'A', text: 'Membalas kritik tersebut dengan mencari kesalahan pada laporan divisi rekan tersebut agar posisi Anda seimbang', score: 1, p: 'Emosional, defensif, dan mengubah rapat menjadi pertengkaran personal' },
        { key: 'B', text: 'Menyimak poin kritiknya dengan kepala dingin, mengapresiasi masukan objektif yang disampaikan, memaparkan dasar metodologi data Anda secara tenang, serta mengajak mengkalibrasi ulang asumsi bersama demi akurasi proyek', score: 5, p: 'Dewasa secara emosional, terbuka pada kritik konstruktif, berbasis data, dan berorientasi mutu tim' },
        { key: 'C', text: 'Langsung mengiyakan seluruh kritiknya tanpa klarifikasi agar suasana rapat cepat mereda', score: 3, p: 'Pasif dan tidak mempertahankan validitas data yang sebenarnya perlu diuji bersama' },
        { key: 'D', text: 'Mencatat kritiknya dalam diam dan baru membicarakannya secara empat mata seusai rapat agar tidak memicu debat terbuka', score: 4, p: 'Menjaga ketenangan rapat tetapi kurang memberi kejelasan metodologi di hadapan pimpinan' },
        { key: 'E', text: 'Menunjukkan sikap tersinggung dan membatasi komunikasi dengan rekan tersebut pada proyek-proyek berikutnya', score: 2, p: 'Baper/personal dan merusak jejaring kerja jangka panjang' }
      ],
      'B',
      'Kemampuan menerima kritik secara objektif tanpa terbawa emosi merupakan pilar utama jejaring kerja sehat dan pengambilan keputusan berbasis bukti (*evidence-based policy*).',
      'Opsi B (Skor 5) tetap tenang, menjelaskan metodologi berbasis data, dan membuka ruang kalibrasi bersama, sedangkan Opsi D (Skor 4) menunda klarifikasi penting di forum rapat.',
      {
        formula: '[Kendali Emosi] + [Apresiasi Masukan Objektif] + [Kalibrasi Berbasis Data]',
        keyword: 'Simak tenang, paparkan metodologi, kalibrasi bersama',
        mindset: 'Kritik terhadap data adalah kritik terhadap pekerjaan, bukan serangan terhadap harga diri.'
      }
    ),

    // 79. Jejaring Kerja & Kolaboratif - Membantu Unit Lain Saat Beban Puncak
    makeTkp(
      79,
      'Kolaboratif & Jejaring Kerja',
      'Pekerjaan rutin di seksi Anda telah rampung dua hari lebih cepat dari jadwal. Sementara itu, seksi tetangga di sebelah ruangan sedang kewalahan lembur karena dua stafnya sedang dirawat sakit menjelang batas akhir penyerahan laporan audit BPK. Sikap Anda adalah...',
      [
        { key: 'A', text: 'Memanfaatkan waktu luang tersebut untuk bersantai karena seluruh target kinerja pribadi Anda sudah tuntas', score: 2, p: 'Individualistis dan kurang memiliki kepekaan kolektif terhadap organisasi' },
        { key: 'B', text: 'Menawarkan bantuan secara proaktif kepada kepala seksi Anda dan kepala seksi terkait untuk membantu tugas administratif/kompilasi data yang sesuai kewenangan agar laporan instansi tepat waktu', score: 5, p: 'Solidaritas organisasi tinggi, kolaboratif lintas seksi, tetap patuh koordinasi pimpinan' },
        { key: 'C', text: 'Menunggu hingga kepala kantor menerbitkan surat perintah perbantuan resmi baru Anda bersedia membantu', score: 4, p: 'Patuh prosedur tetapi pasif menunggu instruksi di tengah kondisi mendesak' },
        { key: 'D', text: 'Langsung mengambil berkas dari meja seksi sebelah dan mengerjakannya tanpa koordinasi agar cepat selesai', score: 3, p: 'Niat baik namun melangkahi tata kelola kewenangan dan keamanan berkas audit' },
        { key: 'E', text: 'Menyarankan seksi sebelah meminta perpanjangan waktu saja kepada tim auditor BPK', score: 1, p: 'Tidak solutif dan mempertaruhkan ketepatan waktu pelaporan instansi' }
      ],
      'B',
      'Semangat kolaboratif melampaui batas sekat ruangan. Menawarkan bantuan secara terkoordinasi dengan pimpinan saat unit lain mengalami kondisi darurat mencerminkan kepedulian terhadap misi bersama instansi.',
      'Opsi B (Skor 5) proaktif menawarkan bantuan dengan tetap menghormati koordinasi pimpinan dan kewenangan berkas, sedangkan Opsi C (Skor 4) pasif menunggu perintah.',
      {
        formula: '[Proaktif Tawarkan Bantuan] + [Koordinasi Pimpinan] + [Sesuai Kewenangan]',
        keyword: 'Tawarkan bantuan terkoordinasi demi ketepatan waktu instansi',
        mindset: 'Keberhasilan audit instansi adalah tanggung jawab seluruh aparatur, bukan satu seksi saja.'
      }
    ),

    // 80. Jejaring Kerja & Kolaboratif - Pertukaran Informasi Lintas Instansi
    makeTkp(
      80,
      'Kolaboratif & Jejaring Kerja',
      'Dalam forum koordinasi lintas instansi (Bea Cukai, Pajak, dan Perdagangan), Anda diminta berbagi data indikator anomali impor guna memetakan potensi penghindaran pajak. Beberapa rekan di unit Anda ragu berbagi data karena khawatir unit lain yang akan mendapat apresiasi kinerja lebih besar. Pandangan Anda adalah...',
      [
        { key: 'A', text: 'Menahan data strategis tersebut agar hanya instansi Anda yang mencatat capaian pengungkapan kasus', score: 1, p: 'Ego sektoral ekstrem yang mengorbankan kepentingan penerimaan negara' },
        { key: 'B', text: 'Mendorong pertukaran data secara aman melalui protokol perjanjian kerja sama resmi (*joint analysis*) karena sinergi pengawasan akan memaksimalkan penerimaan negara secara bersama', score: 5, p: 'Kolaboratif tingkat tinggi, aman secara regulasi data, dan menempatkan kepentingan negara di atas ego unit' },
        { key: 'C', text: 'Memberikan sebagian kecil data yang sudah kedaluwarsa saja sebagai bentuk formalitas kehadiran rapat', score: 2, p: 'Manipulatif dan menghambat efektivitas pengawasan terpadu' },
        { key: 'D', text: 'Menyampaikan bahwa Anda setuju berbagi data tetapi menyerahkan keputusan boleh tidaknya sepenuhnya kepada rapat pimpinan', score: 4, p: 'Mendukung sinergi secara prinsip namun kurang aktif mengusulkan mekanisme protokol resmi' },
        { key: 'E', text: 'Menyetujui pertukaran data hanya jika instansi lain memberikan imbal balik data dengan jumlah yang persis sama', score: 3, p: 'Transaksional dan memperlambat kolaborasi pengamanan keuangan negara' }
      ],
      'B',
      'Sinergi *joint program* antarinstansi adalah kunci mencegah kebocoran negara. Pertukaran data dilakukan secara akuntabel lewat protokol resmi demi tujuan bersama yang lebih besar.',
      'Opsi B (Skor 5) mendorong *joint analysis* lewat protokol resmi demi kepentingan negara, sedangkan Opsi D (Skor 4) masih pasif menyerahkan tanpa inisiatif mekanisme.',
      {
        formula: '[Hapus Ego Instansi] + [Protokol Pertukaran Data Aman] + [Tujuan Penerimaan Negara]',
        keyword: 'Joint analysis lewat perjanjian resmi demi penerimaan negara',
        mindset: 'Apresiasi terbesar ASN adalah terjaganya kepentingan negara, bukan pujian sektoral.'
      }
    ),

    // 81. Sosial Budaya & Harmonis - Penempatan Mutasi di Daerah Adat Baru
    makeTkp(
      81,
      'Harmonis & Sosial Budaya',
      'Anda baru saja menerima surat keputusan penempatan dinas pertama di sebuah kabupaten terpencil yang mayoritas penduduknya memiliki bahasa daerah, dialek, serta adat istiadat yang sangat berbeda dengan daerah asal Anda. Beberapa warga lokal tampak sungkan dan menjaga jarak karena menganggap Anda "orang pusat". Tindakan Anda adalah...',
      [
        { key: 'A', text: 'Tetap menjaga jarak profesional dan hanya berinteraksi dengan sesama pegawai perantau dari kota besar', score: 1, p: 'Eksklusif, gagal beradaptasi sosial, dan memperkuat sekat psikologis dengan warga' },
        { key: 'B', text: 'Aktif mempelajari adat istiadat serta ungkapan sapaan bahasa daerah setempat, bersikap rendah hati, dan terlibat dalam kegiatan sosial warga agar terbangun kedekatan yang harmonis', score: 5, p: 'Sangat adaptif kultural, rendah hati, inklusif, dan membangun kepercayaan masyarakat lokal' },
        { key: 'C', text: 'Menjalankan tugas kantor dengan ramah seperti biasa sambil menunggu warga setempat membuka diri terlebih dahulu', score: 4, p: 'Sopan dan profesional namun pasif dalam menjembatani jarak budaya' },
        { key: 'D', text: 'Mengadakan acara perkenalan formal di kantor dan meminta warga menyesuaikan diri dengan gaya komunikasi nasional', score: 3, p: 'Terlalu birokratis dan kurang peka pada kearifan lokal' },
        { key: 'E', text: 'Mengajukan permohonan mutasi kembali ke provinsi asal setelah masa percobaan selesai karena merasa tidak cocok dengan lingkungan', score: 2, p: 'Rendah daya tahan adaptasi dan melanggar semangat pengabdian seluruh NKRI' }
      ],
      'B',
      'Sebagai perekat bangsa, ASN harus mampu beradaptasi dengan keragaman budaya di seluruh wilayah penempatan dengan sikap rendah hati dan menghormati kearifan lokal.',
      'Opsi B (Skor 5) proaktif belajar budaya lokal dan membaur di masyarakat, sedangkan Opsi C (Skor 4) pasif menunggu warga mendekat.',
      {
        formula: '[Pelajari Kearifan Lokal] + [Rendah Hati & Inklusif] + [Aktif Membaur]',
        keyword: 'Pelajari sapaan lokal, rendah hati, terlibat kegiatan warga',
        mindset: 'Di mana bumi dipijak, di situ langit dijunjung oleh aparatur perekat bangsa.'
      }
    ),

    // 82. Sosial Budaya & Harmonis - Candaan Stereotip Suku di Kantor
    makeTkp(
      82,
      'Harmonis & Sosial Budaya',
      'Saat jam istirahat di ruang makan kantor, beberapa rekan kerja melontarkan lelucon yang menyinggung logat bicara dan stereotip negatif suku daerah asal salah seorang staf junior. Staf junior tersebut hanya tersenyum kaku, namun raut wajahnya tampak tidak nyaman. Sikap Anda adalah...',
      [
        { key: 'A', text: 'Ikut tertawa ringan agar tidak dianggap terlalu kaku dan merusak keakraban ruang makan', score: 1, p: 'Menormalisasi perundungan berbasis SARA di lingkungan kerja' },
        { key: 'B', text: 'Mengalihkan pembicaraan secara elegan dengan mengangkat sisi positif keberagaman budaya, kemudian mengingatkan rekan-rekan tersebut secara santun namun tegas bahwa candaan stereotip suku tidak pantas di lingkungan ASN', score: 5, p: 'Berani menjaga martabat rekan, bijak meredam suasana tanpa mempermalukan, dan tegas menolak SARA' },
        { key: 'C', text: 'Diam saja saat makan siang, lalu menghampiri staf junior tersebut setelahnya untuk menghiburnya', score: 4, p: 'Empatik kepada korban tetapi belum menghentikan kebiasaan candaan stereotip rekan lain' },
        { key: 'D', text: 'Langsung memarahi rekan-rekan tersebut di depan banyak orang sambil mengancam akan melaporkannya ke atasan', score: 3, p: 'Berniat membela namun cara konfrontatif berlebihan dapat memicu konflik berkepanjangan' },
        { key: 'E', text: 'Segera meninggalkan ruang makan tanpa berkata apa-apa karena tidak ingin terlibat urusan pribadi mereka', score: 2, p: 'Apatis terhadap ketidaknyamanan rekan dan pelanggaran etika harmonis' }
      ],
      'B',
      'Nilai Harmonis menuntut lingkungan kerja yang aman, inklusif, dan bebas dari diskriminasi maupun *microaggression* berbasis suku, agama, ras, dan antargolongan.',
      'Opsi B (Skor 5) menyelamatkan suasana secara elegan sekaligus mengedukasi pelaku dengan tegas-santun, sedangkan Opsi C (Skor 4) hanya menghibur korban tanpa koreksi.',
      {
        formula: '[Redam Situasi Elegan] + [Lindungi Martabat Korban] + [Ingatkan Tegas & Santun]',
        keyword: 'Alihkan elegan dan ingatkan santun-tegas tolak stereotip suku',
        mindset: 'Candaan tidak pernah boleh merendahkan martabat identitas budaya siapa pun.'
      }
    ),

    // 83. Sosial Budaya & Harmonis - Pengaturan Jadwal Piket Hari Raya
    makeTkp(
      83,
      'Harmonis & Sosial Budaya',
      'Menjelang libur panjang hari raya keagamaan, instansi pelayanan publik Anda tetap harus menyiagakan petugas piket layanan darurat. Anda sebagai koordinator jadwal harus membagi tugas piket secara adil bagi pegawai yang beragam latar belakang agamanya. Pendekatan terbaik Anda adalah...',
      [
        { key: 'A', text: 'Mengundi seluruh nama pegawai secara acak mutlak tanpa mempertimbangkan siapa yang sedang merayakan hari raya', score: 3, p: 'Tampak setara matematis tetapi tidak peka terhadap makna keagamaan pegawai' },
        { key: 'B', text: 'Memprioritaskan pegawai yang tidak sedang merayakan hari raya tersebut untuk mengisi piket utama secara musyawarah dengan prinsip resiprokal (saling bergantian pada hari raya agama lain) serta memastikan kompensasi hak cuti pengganti yang adil', score: 5, p: 'Harmonis, adil berkeadaban, resiprokal lintas agama, dan menjamin hak pegawai serta kelancaran layanan' },
        { key: 'C', text: 'Meminta pegawai yang beragama berbeda wajib mengisi seluruh jadwal piket tanpa perlu berdiskusi terlebih dahulu', score: 2, p: 'Otoriter dan kurang menghargai komunikasi kekeluargaan' },
        { key: 'D', text: 'Menawarkan jadwal piket kepada siapa pun yang bersedia secara sukarela, dan bila kurang baru diserahkan kepada pimpinan', score: 4, p: 'Menghargai kesukarelaan namun berisiko menimbulkan ketidakpastian kesiapan piket' },
        { key: 'E', text: 'Menutup sementara layanan darurat selama dua hari agar seluruh pegawai dapat berlibur bersama', score: 1, p: 'Melanggar kewajiban pelayanan publik darurat yang tidak boleh terhenti' }
      ],
      'B',
      'Toleransi aktif di lingkungan kerja diwujudkan lewat semangat saling menopang lintas iman secara musyawarah dan bergantian saat hari besar keagamaan masing-masing.',
      'Opsi B (Skor 5) membangun sistem bergantian resiprokal lintas agama secara musyawarah beserta hak pengganti, sedangkan Opsi D (Skor 4) terlalu bergantung pada sukarelawan pasif.',
      {
        formula: '[Toleransi Resiprokal] + [Musyawarah Terbuka] + [Hak Pengganti Adil]',
        keyword: 'Bergantian saling menopang saat hari raya agama lain',
        mindset: 'Saling menjaga saat rekan merayakan hari besar adalah wujud nyata Bhinneka Tunggal Ika.'
      }
    ),

    // 84. Sosial Budaya & Harmonis - Mediasi Konflik Personal di Ruang Kerja
    makeTkp(
      84,
      'Harmonis & Sosial Budaya',
      'Dua orang rekan kerja satu tim Anda terlibat perselisihan pribadi akibat kesalahpahaman pembagian tugas sehingga keduanya tidak saling menyapa selama seminggu terakhir. Suasana ruangan menjadi sangat canggung dan alur koordinasi berkas mulai terganggu. Sebagai rekan sejawat yang dipercaya keduanya, tindakan Anda adalah...',
      [
        { key: 'A', text: 'Berpihak kepada rekan yang paling dekat dengan Anda agar ia merasa mendapat dukungan moral', score: 1, p: 'Memperuncing kubu-kubuan dan merusak keharmonisan tim' },
        { key: 'B', text: 'Mendengarkan perspektif masing-masing secara netral dan empatik, lalu memfasilitasi pertemuan santai untuk menjernihkan kesalahpahaman serta menyepakati pembagian peran kerja yang jelas', score: 5, p: 'Netral, konstruktif, memulihkan harmoni sekaligus memperbaiki kejelasan alur kerja' },
        { key: 'C', text: 'Tidak mencampuri urusan mereka sama sekali karena menganggap konflik orang dewasa akan selesai sendiri', score: 2, p: 'Membiarkan gangguan koordinasi tim berlarut-larut' },
        { key: 'D', text: 'Menyarankan keduanya segera melapor kepada kepala subbagian agar pimpinan yang menengahi', score: 4, p: 'Cukup baik namun belum mencoba jalur mediasi kekeluargaan terlebih dahulu' },
        { key: 'E', text: 'Meminta izin bekerja dari ruang lain sementara waktu agar Anda tetap bisa fokus menyelesaikan tugas sendiri', score: 3, p: 'Menjaga fokus pribadi tetapi abai terhadap kesehatan ekosistem kerja tim' }
      ],
      'B',
      'Membangun lingkungan kerja yang kondusif adalah tanggung jawab bersama setiap ASN. Pendekatan mediasi yang netral, empatik, dan fokus pada kejelasan tugas menyelesaikan akar konflik.',
      'Opsi B (Skor 5) aktif mendengarkan dua sisi secara netral dan memfasilitasi kejelasan tugas, sedangkan Opsi D (Skor 4) langsung menyerahkan ke atasan tanpa upaya kekeluargaan.',
      {
        formula: '[Netral Dua Sisi] + [Mediasi Kekeluargaan] + [Perjelas Pembagian Tugas]',
        keyword: 'Dengarkan netral, fasilitasi dialog jernih, perjelas peran',
        mindset: 'Harmoni tim terjaga ketika kesalahpahaman diluruskan dengan kepala dingin.'
      }
    ),

    // 85. Sosial Budaya & Harmonis - Kegiatan Sosial Kemasyarakatan Lingkungan
    makeTkp(
      85,
      'Harmonis & Sosial Budaya',
      'Di lingkungan kompleks perumahan tempat Anda tinggal, warga setempat mengadakan kerja bakti rutin pembersihan saluran drainase untuk mencegah banjir menjelang musim hujan. Namun, pagi itu Anda juga berencana beristirahat penuh setelah menjalani dinas luar kota selama tiga hari. Sikap Anda sebagai ASN di masyarakat adalah...',
      [
        { key: 'A', text: 'Tetap tidur di rumah dan mengunci pagar rapat-rapat agar tidak terganggu suara warga', score: 1, p: 'Anti-sosial dan mencederai keteladanan ASN di tengah masyarakat' },
        { key: 'B', text: 'Tetap menyempatkan diri hadir ikut bergotong royong semampunya bersama warga sekaligus mempererat silaturahmi, lalu beristirahat setelah kegiatan selesai', score: 5, p: 'Menjunjung nilai gotong royong, keteladanan sosial ASN, dan kepedulian lingkungan bersama' },
        { key: 'C', text: 'Mengirimkan sumbangan makanan ringan dan minuman kepada pengurus RT sambil berpamitan sopan karena kondisi fisik lelah', score: 4, p: 'Tetap berkontribusi dan menjaga etika sosial meski tidak hadir langsung secara fisik' },
        { key: 'D', text: 'Membayar tukang harian untuk menggantikan kehadiran Anda tanpa perlu menemui pengurus RT', score: 3, p: 'Memenuhi kontribusi tenaga secara transaksional tetapi kehilangan makna silaturahmi' },
        { key: 'E', text: 'Mengusulkan di grup warga agar kerja bakti ditiadakan saja karena sudah ada petugas kebersihan kota', score: 2, p: 'Melemahkan semangat gotong royong masyarakat' }
      ],
      'B',
      'ASN juga berperan sebagai teladan sosial di lingkungan tempat tinggal. Berpartisipasi langsung dalam gotong royong membangun modal sosial dan kepedulian bersama terhadap lingkungan.',
      'Opsi B (Skor 5) hadir langsung bergotong royong merawat kebersamaan warga, sedangkan Opsi C (Skor 4) hanya berkontribusi konsumsi tanpa kehadiran fisik.',
      {
        formula: '[Hadir Gotong Royong] + [Keteladanan Sosial] + [Rawat Silaturahmi Warga]',
        keyword: 'Sempatkan hadir bergotong royong bersama warga',
        mindset: 'Kehadiran tulus ASN di tengah masyarakat menumbuhkan kepercayaan sosial.'
      }
    ),

    // 86. Sosial Budaya & Harmonis - Penolakan Kelompok Eksklusif di Kantor
    makeTkp(
      86,
      'Harmonis & Sosial Budaya',
      'Di instansi tempat Anda bekerja, mulai terbentuk kelompok-kelompok informal tertutup (*geng*) berdasarkan kesamaan asal almamater kampus sehingga informasi peluang pengembangan diri dan kerja sama tim sering hanya beredar di kalangan internal kelompok tertentu. Sikap Anda menghadapi fenomena ini adalah...',
      [
        { key: 'A', text: 'Segera bergabung ke kelompok almamater paling dominan agar karier Anda aman dan cepat naik', score: 1, p: 'Memperkuat eksklusivisme dan merusak asas meritokrasi serta persatuan korps' },
        { key: 'B', text: 'Membuka pergaulan lintas latar belakang secara inklusif, membagikan informasi pengembangan diri secara terbuka di forum resmi kantor, dan mengajak rekan-rekan menanggalkan sekat almamater demi soliditas korps', score: 5, p: 'Perekat persatuan birokrasi, inklusif, adil dalam akses informasi, dan profesional' },
        { key: 'C', text: 'Menjaga jarak dari semua kelompok yang ada dan memilih bekerja secara individual tanpa banyak berinteraksi', score: 3, p: 'Aman dari politik kelompok tetapi kurang berkontribusi membangun budaya inklusif' },
        { key: 'D', text: 'Tetap bergaul baik dengan siapa saja di kantor namun tidak berani menegur praktik penyebaran informasi tertutup tersebut', score: 4, p: 'Inklusif secara personal namun belum berupaya membuka transparansi informasi tim' },
        { key: 'E', text: 'Membentuk kelompok tandingan dari alumni kampus lain agar kekuatan pengaruh di kantor seimbang', score: 2, p: 'Memperparah polarisasi dan fragmentasi organisasi' }
      ],
      'B',
      'Birokrasi profesional berlandaskan kesetaraan dan meritokrasi, bukan eksklusivisme almamater atau daerah asal. ASN wajib membuka akses kolaborasi secara merata bagi semua rekan.',
      'Opsi B (Skor 5) aktif meruntuhkan sekat lewat keterbukaan informasi di forum resmi, sedangkan Opsi D (Skor 4) baru sebatas inklusif personal tanpa memperbaiki akses informasi.',
      {
        formula: '[Inklusif Lintas Latar] + [Transparansi Informasi Resmi] + [Soliditas Korps]',
        keyword: 'Bagikan informasi terbuka di forum resmi dan bergaul inklusif',
        mindset: 'Satu korps ASN hanya mengenal satu bendera pengabdian, bukan sekat almamater.'
      }
    ),

    // 87. Sosial Budaya & Harmonis - Empati Terhadap Rekan yang Tertimpa Musibah
    makeTkp(
      87,
      'Harmonis & Sosial Budaya',
      'Salah seorang rekan kerja satu bidang dengan Anda baru saja mengalami musibah rumah tinggalnya terendam banjir bandang sehingga ia harus mengambil izin darurat mengurus keluarganya. Padahal pekan ini ia memegang jadwal piket presentasi laporan penting. Tindakan Anda dan tim yang paling mencerminkan nilai harmonis adalah...',
      [
        { key: 'A', text: 'Menginisiasi penggalangan solidaritas bantuan cepat bagi keluarganya sekaligus berkoordinasi dengan atasan dan tim untuk berbagi mengambil alih persiapan presentasi agar ia dapat fokus menangani musibah tanpa beban pikiran kerja', score: 5, p: 'Empati tulus, gotong royong kerja nyata, meringankan beban psikologis rekan, dan menjaga kinerja unit tetap tuntas' },
        { key: 'B', text: 'Mengirimkan ucapan turut prihatin di grup obrolan kantor dan mendoakan agar banjir segera surut', score: 3, p: 'Sopan secara lisan namun belum memberikan dukungan konkret pada beban kerja maupun musibah' },
        { key: 'C', text: 'Meminta ia tetap mengirimkan materi presentasi dari lokasi pengungsian malam ini agar jadwal rapat tidak mundur', score: 1, p: 'Tidak berempati pada situasi darurat kemanusiaan rekan' },
        { key: 'D', text: 'Membantu menggantikan tugas presentasinya setelah mendapat penunjukan resmi dari kepala bidang', score: 4, p: 'Bersedia membantu namun pasif menunggu ditunjuk dan belum menggerakkan empati sosial' },
        { key: 'E', text: 'Meminta rapat presentasi ditunda sampai bulan depan hingga rekan tersebut kembali masuk kantor', score: 2, p: 'Menghambat target organisasi padahal tim bisa saling menopang' }
      ],
      'A',
      'Nilai Harmonis berarti suka menolong orang lain (*helping each other*). Ketika rekan tertimpa musibah, dukungan solidaritas kemanusiaan dan gotong royong tugas menjaga kehangatan tim sekaligus kesinambungan target kerja.',
      'Opsi A (Skor 5) memadukan empati kemanusiaan dan inisiatif gotong royong pekerjaan secara terkoordinasi, sedangkan Opsi D (Skor 4) masih menunggu penunjukan atasan.',
      {
        formula: '[Solidaritas Kemanusiaan] + [Gotong Royong Tugas Terkoordinasi] + [Jaga Target]',
        keyword: 'Galang solidaritas dan bagi tugas presentasi bersama tim',
        mindset: 'Harmoni sejati diuji saat salah satu anggota tim membutuhkan uluran tangan.'
      }
    ),

    // 88. TIK & Adaptif - Migrasi Sistem Core Tax / Aplikasi Baru
    makeTkp(
      88,
      'Adaptif & Teknologi Informasi',
      'Kementerian tempat Anda mengabdi meluncurkan pembaruan sistem inti administrasi digital secara menyeluruh untuk menggantikan puluhan aplikasi lama yang terpisah. Pada dua pekan pertama masa transisi, masih muncul beberapa *bug* minor sehingga banyak pegawai mengeluh dan ingin kembali ke sistem lama. Sikap Anda adalah...',
      [
        { key: 'A', text: 'Ikut menandatangani petisi informal pegawai agar implementasi sistem baru ditunda hingga tahun depan', score: 1, p: 'Resisten terhadap transformasi digital nasional' },
        { key: 'B', text: 'Tetap menggunakan sistem baru dengan disiplin, mendokumentasikan setiap kendala teknis secara rinci untuk dikirimkan sebagai umpan balik perbaikan ke tim pengembang, serta membantu rekan sekitar beradaptasi', score: 5, p: 'Sangat adaptif, konstruktif dalam perbaikan sistem, dan menjadi agen perubahan digital' },
        { key: 'C', text: 'Mengerjakan pencatatan ganda di aplikasi lama dan aplikasi baru secara diam-diam agar data pribadi aman', score: 3, p: 'Tidak efisien dan berisiko menimbulkan ketidaksinkronan data' },
        { key: 'D', text: 'Menggunakan sistem baru sebisanya dan menunggu pembaruan perbaikan resmi dari tim TI pusat saat muncul kendala', score: 4, p: 'Patuh menjalankan transisi tetapi pasif tanpa memberi umpan balik teknis yang terstruktur' },
        { key: 'E', text: 'Menunda input seluruh berkas baru hingga aplikasi benar-benar stabil tanpa kendala sedikit pun', score: 2, p: 'Menghambat layanan harian dan menumpuk pekerjaan' }
      ],
      'B',
      'Transformasi digital birokrasi selalu memiliki fase transisi. ASN Adaptif berperan aktif sebagai penguji konstruktif yang melaporkan *bug* terstruktur dan mendorong adopsi positif di lingkungan kerja.',
      'Opsi B (Skor 5) proaktif melaporkan kendala teknis terstruktur dan membantu rekan, sedangkan Opsi D (Skor 4) pasif menunggu perbaikan pusat.',
      {
        formula: '[Disiplin Adopsi Sistem Baru] + [Laporkan Bug Terstruktur] + [Bantu Rekan Adaptasi]',
        keyword: 'Dokumentasikan kendala ke pengembang dan bantu rekan beradaptasi',
        mindset: 'Setiap pembaruan sistem menjadi matang berkat umpan balik aktif penggunanya.'
      }
    )
  ];
}
