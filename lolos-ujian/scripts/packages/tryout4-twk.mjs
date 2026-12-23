import { makeTwk } from '../helpers/builder.mjs';

export function getTryout4Twk() {
  return [
    // 1. Pancasila Sila 1
    makeTwk(
      1,
      'Pancasila & Pengamalan',
      'Di sebuah asrama pendidikan kedinasan yang menampung taruna dari seluruh provinsi, jadwal kegiatan pembinaan fisik pagi kerap beririsan dengan waktu ibadah subuh dan kebaktian pagi sebagian taruna. Pengasuh asrama menyusun ulang jeda waktu khusus sebelum apel pagi agar seluruh taruna dapat beribadah dengan khusyuk tanpa mengurangi jam pembinaan kedisiplinan. Analisis sikap pengasuh tersebut mencerminkan pengamalan Pancasila, khususnya...',
      [
        { key: 'A', text: 'Sila ke-5, karena membagi jam kegiatan belajar dan olahraga secara proporsional bagi seluruh penghuni asrama', score: 0 },
        { key: 'B', text: 'Sila ke-3, karena menyatukan seluruh taruna dari berbagai daerah dalam satu jadwal apel pagi bersama', score: 0 },
        { key: 'C', text: 'Sila ke-1, karena menjamin kebebasan dan memfasilitasi pelaksanaan ibadah sesuai keyakinan masing-masing tanpa diskriminasi', score: 5 },
        { key: 'D', text: 'Sila ke-4, karena menyesuaikan peraturan asrama berdasarkan keluhan mayoritas peserta didik di dalam forum', score: 0 },
        { key: 'E', text: 'Sila ke-2, karena meringankan beban fisik taruna baru yang belum terbiasa dengan rutinitas bangun pagi', score: 0 }
      ],
      'Sila ke-1 (Ketuhanan Yang Maha Esa) mengamanatkan penghormatan dan jaminan kebebasan menjalankan ibadah sesuai agama dan kepercayaan masing-masing. Menyusun jadwal kedinasan yang menghargai waktu ibadah tanpa mengorbankan disiplin merupakan implementasi konkret toleransi aktif Sila ke-1.',
      'C',
      'Fasilitasi waktu ibadah tanpa diskriminasi, toleransi aktif, Sila 1.',
      'Menguji kemampuan membedakan antara keadilan prosedural (Sila 5) dengan jaminan kebebasan beribadah (Sila 1).'
    ),

    // 2. Pancasila Sila 2
    makeTwk(
      2,
      'Pancasila & Pengamalan',
      'Dalam kasus penertiban pedagang kaki lima di kawasan trotoar protokol, petugas Satpol PP tidak melakukan perampasan dagangan secara represif, melainkan melakukan pendataan humanis, membantu pengangkutan barang ke lokasi relokasi pasar rakyat yang layak, serta memastikan keluarga pedagang tetap mendapat akses bantuan modal mikro. Pendekatan penegakan aturan yang bermartabat tersebut merupakan cerminan utama...',
      [
        { key: 'A', text: 'Sila ke-2, karena menegakkan ketertiban umum dengan tetap menjunjung tinggi harkat, martabat, dan hak asasi manusia', score: 5 },
        { key: 'B', text: 'Sila ke-1, karena menunjukkan rasa belas kasihan yang diajarkan oleh seluruh kitab suci agama', score: 0 },
        { key: 'C', text: 'Sila ke-3, karena mempertahankan estetika tata kota sebagai kebanggaan seluruh warga daerah', score: 0 },
        { key: 'D', text: 'Sila ke-4, karena mengutamakan negosiasi jangka panjang sebelum menerapkan peraturan daerah', score: 0 },
        { key: 'E', text: 'Sila ke-5, karena menghapuskan pungutan retribusi pasar bagi seluruh pedagang kecil di kota', score: 0 }
      ],
      'Sila ke-2 (Kemanusiaan yang Adil dan Beradab) menekankan bahwa setiap tindakan negara, termasuk penertiban hukum, wajib memperlakukan warga sesuai harkat dan martabat kemanusiaannya serta menghindari kesewenang-wenangan.',
      'A',
      'Penertiban humanis, tanpa represif, menjunjung harkat martabat manusia, Sila 2.',
      'Kasus dilema penegakan Perda vs perlindungan hak asasi warga kecil.'
    ),

    // 3. Pancasila Sila 3
    makeTwk(
      3,
      'Pancasila & Pengamalan',
      'Pemerintah membangun proyek konektivitas infrastruktur strategis berupa jaringan tol laut dan jembatan udara perintis yang menghubungkan sentra industri di Jawa dengan wilayah pegunungan Papua agar disparitas harga kebutuhan pokok menurun drastis serta rasa keterikatan antardaerah semakin kokoh. Dari sudut pandang ideologi negara, dimensi persatuan dalam proyek konektivitas wilayah tersebut merupakan perwujudan...',
      [
        { key: 'A', text: 'Sila ke-1, sebagai bentuk syukur atas kekayaan geografis negara kepulauan', score: 0 },
        { key: 'B', text: 'Sila ke-2, sebagai solidaritas pengiriman logistik darurat pascabencana alam', score: 0 },
        { key: 'C', text: 'Sila ke-4, sebagai realisasi aspirasi perwakilan daerah dalam sidang parlemen', score: 0 },
        { key: 'D', text: 'Sila ke-3, karena memperkokoh integrasi nasional dan keutuhan wilayah nusantara sebagai satu kesatuan ekonomi serta bangsa', score: 5 },
        { key: 'E', text: 'Sila ke-5, karena memberikan subsidi tiket pesawat gratis bagi seluruh penumpang domestik', score: 0 }
      ],
      'Sila ke-3 (Persatuan Indonesia) berkaitan erat dengan integrasi nasional, Wawasan Nusantara, dan penghapusan isolasi geografis agar seluruh wilayah dari Sabang sampai Merauke terhubung sebagai satu kesatuan utuh.',
      'D',
      'Konektivitas tol laut, integrasi nasional, kesatuan wilayah, Sila 3.',
      'Menghubungkan kebijakan infrastruktur kewilayahan dengan penguatan kohesi Sila ke-3.'
    ),

    // 4. Pancasila Sila 4
    makeTwk(
      4,
      'Pancasila & Pengamalan',
      'Dalam perumusan Rancangan Undang-Undang tentang Kesejahteraan Ibu dan Anak, panitia kerja parlemen mengundang organisasi profesi bidan, serikat pekerja, akademisi hukum, dan perwakilan ibu rumah tangga melalui forum Rapat Dengar Pendapat Umum (RDPU) secara terbuka agar substansi regulasi mencerminkan aspirasi publik secara menyeluruh. Praktik partisipasi bermakna (*meaningful participation*) tersebut selaras dengan nilai...',
      [
        { key: 'A', text: 'Sila ke-1, karena mengedepankan nilai moral keluarga yang luhur dalam perundangan', score: 0 },
        { key: 'B', text: 'Sila ke-4, karena menempatkan hikmat kebijaksanaan dalam permusyawaratan dan keterbukaan aspirasi rakyat sebagai dasar pengambilan kebijakan', score: 5 },
        { key: 'C', text: 'Sila ke-2, karena memperjuangkan hak cuti melahirkan bagi pekerja perempuan di sektor formal', score: 0 },
        { key: 'D', text: 'Sila ke-3, karena menyatukan organisasi profesi dari berbagai daerah dalam satu rapat nasional', score: 0 },
        { key: 'E', text: 'Sila ke-5, karena memberikan jaminan tunjangan persalinan yang merata di seluruh puskesmas', score: 0 }
      ],
      'Sila ke-4 (Kerakyatan yang Dipimpin oleh Hikmat Kebijaksanaan dalam Permusyawaratan/Perwakilan) menuntut proses legislasi yang demokratis, inklusif, dan mendengarkan suara rakyat secara deliberatif sebelum keputusan mengikat ditetapkan.',
      'B',
      'Meaningful participation, RDPU, musyawarah perwakilan, Sila 4.',
      'Pengaitan doktrin pembentukan UU partisipatif (putusan MK) dengan Sila ke-4.'
    ),

    // 5. Pancasila Sila 5
    makeTwk(
      5,
      'Pancasila & Pengamalan',
      'Kebijakan tarif Pajak Penghasilan (PPh) Orang Pribadi di Indonesia menganut sistem tarif progresif sesuai UU Harmonisasi Peraturan Perpajakan, di mana warga berpenghasilan tinggi dikenai persentase tarif lebih besar sementara warga berpenghasilan di bawah batas Penghasilan Tidak Kena Pajak (PTKP) dibebaskan dari kewajiban bayar pajak. Filosofi keadilan distributif pada kebijakan fiskal tersebut merupakan pengejawantahan...',
      [
        { key: 'A', text: 'Sila ke-2, karena meringankan beban hidup warga negara melalui program bantuan langsung tunai', score: 0 },
        { key: 'B', text: 'Sila ke-3, karena mengumpulkan penerimaan negara untuk membiayai pengadaan alutsista pertahanan', score: 0 },
        { key: 'C', text: 'Sila ke-4, karena tarif pajak tersebut disahkan bersama antara Presiden dan Dewan Perwakilan Rakyat', score: 0 },
        { key: 'D', text: 'Sila ke-1, karena membayar pajak merupakan wujud amanah keimanan seorang warga negara', score: 0 },
        { key: 'E', text: 'Sila ke-5, karena mewujudkan keadilan sosial melalui redistribusi pendapatan sesuai kemampuan ekonomi warga', score: 5 }
      ],
      'Pajak progresif dan pembebasan PTKP mencerminkan keadilan distributif (proporsional sesuai kemampuan memikul beban) untuk meredam kesenjangan ekonomi dan membiayai kesejahteraan publik, yang merupakan inti Sila ke-5.',
      'E',
      'Tarif pajak progresif, PTKP, keadilan distributif fiskal, Sila 5.',
      'Sangat khas untuk seleksi Kedinasan/PKN STAN: mengaitkan instrumen fiskal dengan Pancasila.'
    ),

    // 6. Pancasila sebagai Sumber dari Segala Sumber Hukum
    makeTwk(
      6,
      'Pancasila & Filsafat Hukum Negara',
      'Dalam Pasal 2 Undang-Undang Nomor 12 Tahun 2011 dinyatakan bahwa Pancasila merupakan sumber segala sumber hukum negara. Konsekuensi yuridis utama dari kedudukan Pancasila sebagai norma fundamental negara (*Staatsfundamentalnorm*) terhadap seluruh peraturan perundang-undangan di Indonesia adalah...',
      [
        { key: 'A', text: 'Pancasila dapat langsung dijadikan pasal dakwaan pidana tanpa perlu dijabarkan ke dalam Kitab Undang-Undang Hukum Pidana', score: 0 },
        { key: 'B', text: 'Seluruh materi muatan UUD 1945, undang-undang, hingga peraturan daerah tidak boleh bertentangan dengan nilai-nilai Pancasila', score: 5 },
        { key: 'C', text: 'Pancasila memiliki kedudukan sejajar dengan Undang-Undang dan dapat diubah melalui sidang paripurna DPR', score: 0 },
        { key: 'D', text: 'Peraturan daerah yang bersumber dari hukum adat lokal dikecualikan dari kewajiban penyelarasan terhadap Pancasila', score: 0 },
        { key: 'E', text: 'Mahkamah Agung berwenang mengamandemen sila-sila Pancasila apabila terjadi perubahan konstelasi hukum global', score: 0 }
      ],
      'Sebagai *Staatsfundamentalnorm* (norma dasar pembentuk negara) menurut teori Hans Nawiasky, Pancasila berada di atas UUD 1945 sebagai cita hukum (*rechtsidee*) yang memandu serta membatasi substansi seluruh hierarki hukum di bawahnya.',
      'B',
      'Staatsfundamentalnorm, sumber segala sumber hukum, tidak boleh bertentangan.',
      'Konsep hierarki teori hukum Nawiasky & Pasal 2 UU 12/2011.'
    ),

    // 7. UUD 1945 - Pasal 23A Pajak & Pungutan Memaksa
    makeTwk(
      7,
      'UUD 1945 & Keuangan Negara',
      'Pasal 23A UUD 1945 menyatakan bahwa "Pajak dan pungutan lain yang bersifat memaksa untuk keperluan negara diatur dengan undang-undang". Apabila sebuah kementerian menerbitkan Peraturan Menteri yang menciptakan jenis pungutan baru bersifat memaksa kepada masyarakat tanpa landasan delegasi undang-undang, analisis konstitusional yang tepat adalah...',
      [
        { key: 'A', text: 'Pungutan tersebut sah selama seluruh dananya disetorkan langsung ke rekening kas umum negara', score: 0 },
        { key: 'B', text: 'Pungutan tersebut bertentangan dengan asas *no taxation without representation* karena setiap beban memaksa warga wajib disetujui DPR dalam bentuk undang-undang', score: 5 },
        { key: 'C', text: 'Pungutan tersebut dapat berlaku sementara selama 6 bulan sebelum dimintakan persetujuan Mahkamah Agung', score: 0 },
        { key: 'D', text: 'Menteri keuangan memiliki kewenangan absolut menetapkan tarif pajak baru tanpa keterlibatan parlemen', score: 0 },
        { key: 'E', text: 'Pungutan tersebut tetap mengikat wajib pajak selama diumumkan melalui situs resmi kementerian', score: 0 }
      ],
      'Pasal 23A UUD 1945 mencerminkan prinsip konstitusional *no taxation without representation*: pemerintah tidak boleh memungut pajak atau pungutan memaksa secara sepihak tanpa persetujuan wakil rakyat dalam bentuk Undang-Undang.',
      'B',
      'Pasal 23A UUD 1945, pajak diatur dengan UU, no taxation without representation.',
      'Materi inti Keuangan Negara konstitusional yang sangat favorit di SKD Kedinasan/STAN.'
    ),

    // 8. UUD 1945 - Pasal 23D Bank Sentral
    makeTwk(
      8,
      'UUD 1945 & Keuangan Negara',
      'Pasal 23D UUD 1945 mengamanatkan bahwa "Negara memiliki suatu bank sentral yang susunan, kedudukan, kewenangan, tanggung jawab, dan independensinya diatur dengan undang-undang". Makna strategis dari jaminan konstitusional atas **independensi** bank sentral tersebut adalah...',
      [
        { key: 'A', text: 'Bank sentral bebas menentukan besaran tarif pajak ekspor dan impor tanpa berkoordinasi dengan kementerian', score: 0 },
        { key: 'B', text: 'Bank sentral tidak perlu menyerahkan laporan keuangan tahunannya untuk diaudit oleh Badan Pemeriksa Keuangan', score: 0 },
        { key: 'C', text: 'Bank sentral terbebas dari campur tangan pemerintah atau pihak lain dalam merumuskan kebijakan moneter guna menjaga stabilitas nilai rupiah', score: 5 },
        { key: 'D', text: 'Gubernur bank sentral memiliki hak veto untuk membatalkan Rancangan APBN yang telah disahkan oleh DPR', score: 0 },
        { key: 'E', text: 'Bank sentral berwenang mencetak uang tanpa batas kapan pun pemerintah mengalami defisit anggaran belanja', score: 0 }
      ],
      'Independensi Bank Indonesia (Pasal 23D UUD 1945 & UU Bank Indonesia) bertujuan memastikan kebijakan moneter (suku bunga, inflasi, nilai tukar) diambil secara objektif-profesional bebas dari intervensi politik jangka pendek eksekutif maupun pihak lain.',
      'C',
      'Pasal 23D UUD 1945, independensi Bank Sentral, kebijakan moneter stabilitas rupiah.',
      'Kunci memahami pemisahan otoritas moneter (BI) dan fiskal (Kemenkeu).'
    ),

    // 9. UUD 1945 - Pasal 22 Perppu
    makeTwk(
      9,
      'UUD 1945 & Lembaga Negara',
      'Dalam menghadapi ancaman krisis keuangan global yang mendesak, Presiden menetapkan Peraturan Pemerintah Pengganti Undang-Undang (Perppu) sesuai Pasal 22 ayat (1) UUD 1945. Berdasarkan ketentuan konstitusi dan Putusan MK, konsekuensi hukum yang terjadi apabila DPR dalam masa persidangan berikutnya menolak memberikan persetujuan atas Perppu tersebut adalah...',
      [
        { key: 'A', text: 'Perppu tetap berlaku selama satu tahun anggaran penuh untuk mencegah kerugian fiskal negara', score: 0 },
        { key: 'B', text: 'Presiden dapat mengajukan banding ke Mahkamah Konstitusi agar Perppu tersebut disahkan secara sepihak', score: 0 },
        { key: 'C', text: 'Perppu tersebut harus dicabut dan dinyatakan tidak berlaku lagi melalui mekanisme peraturan perundang-undangan', score: 5 },
        { key: 'D', text: 'Perppu secara otomatis turun derajatnya menjadi Peraturan Presiden yang tetap mengikat lembaga eksekutif', score: 0 },
        { key: 'E', text: 'DPR wajib membentuk panitia khusus untuk merevisi pasal-pasal Perppu sebelum mengesahkannya kembali', score: 0 }
      ],
      'Pasal 22 ayat (2) dan (3) UUD 1945 menyatakan bahwa Perppu harus mendapat persetujuan DPR dalam persidangan yang berikut; jika tidak mendapat persetujuan, maka peraturan pemerintah itu **harus dicabut**. DPR hanya menyetujui atau menolak, tidak mengamandemen isi Perppu.',
      'C',
      'Pasal 22 ayat 3 UUD 1945, Perppu ditolak DPR harus dicabut.',
      'Jebakan klasik: peserta sering mengira Perppu otomatis jadi PP atau bisa direvisi DPR.'
    ),

    // 10. UUD 1945 - Pasal 7A & 7B Pemakzulan
    makeTwk(
      10,
      'UUD 1945 & Checks and Balances',
      'Mekanisme pemberhentian Presiden dan/atau Wakil Presiden dalam masa jabatannya menurut Pasal 7A dan 7B UUD 1945 dirancang sangat ketat sebagai bentuk prinsip *checks and balances*. Alur konstitusional yang tepat mulai dari pengusulan hingga keputusan akhir pemberhentian tersebut adalah...',
      [
        { key: 'A', text: 'DPR mengusulkan ke MPR -> MPR langsung memutus dengan kuorum 2/3 -> Mahkamah Agung mengeksekusi putusan', score: 0 },
        { key: 'B', text: 'Mahkamah Konstitusi menyidik pelanggaran -> DPR menyetujui usulan MK -> MPR mengesahkan pemberhentian', score: 0 },
        { key: 'C', text: 'DPR mengajukan pendapat ke MK -> MK memeriksa dan memutus secara hukum terbukti -> DPR meneruskan usul ke MPR -> MPR memutus pemberhentian', score: 5 },
        { key: 'D', text: 'DPD dan DPR menggelar sidang gabungan -> Presiden membela diri di MA -> MPR mengeluarkan ketetapan', score: 0 },
        { key: 'E', text: 'KPK menetapkan status tersangka -> MK langsung menerbitkan putusan pemakzulan yang bersifat final', score: 0 }
      ],
      'Alur Pasal 7B UUD 1945: (1) Usul DPR (kuorum 2/3, setuju 2/3) diajukan ke MK; (2) MK wajib memeriksa, mengadili, dan memutus paling lama 90 hari; (3) Jika MK memutus terbukti, DPR bersidang meneruskan ke MPR; (4) MPR wajib bersidang paling lambat 30 hari dan memutus (kuorum 3/4, setuju 2/3).',
      'C',
      'Pasal 7B UUD 1945: DPR -> MK (forum hukum) -> DPR -> MPR (forum politik).',
      'Pengujian presisi alur pemakzulan (impeachment) sistem presidensial Indonesia.'
    ),

    // 11. UUD 1945 - Pasal 11 Perjanjian Internasional
    makeTwk(
      11,
      'UUD 1945 & Hubungan Internasional',
      'Pasal 11 ayat (2) UUD 1945 mengatur batasan kewenangan Presiden dalam membuat perjanjian internasional dengan negara lain. Jenis perjanjian internasional yang secara konstitusional **wajib** mendapatkan persetujuan Dewan Perwakilan Rakyat terlebih dahulu adalah perjanjian yang...',
      [
        { key: 'A', text: 'Mengatur kerja sama teknis pertukaran pelajar dan beasiswa antaruniversitas negeri', score: 0 },
        { key: 'B', text: 'Menimbulkan akibat luas dan mendasar bagi kehidupan rakyat terkait beban keuangan negara dan/atau mengharuskan perubahan atau pembentukan undang-undang', score: 5 },
        { key: 'C', text: 'Berkaitan dengan protokol seremonial kunjungan kenegaraan dan pembukaan kantor konsulat kehormatan', score: 0 },
        { key: 'D', text: 'Mengatur perjanjian dagang komersial rutin antara badan usaha milik negara dengan mitra swasta asing', score: 0 },
        { key: 'E', text: 'Berisi nota kesepahaman pelatihan bahasa dan promosi pariwisata daerah perbatasan', score: 0 }
      ],
      'Pasal 11 ayat (2) UUD 1945 menegaskan bahwa Presiden dalam membuat perjanjian internasional lainnya yang menimbulkan akibat yang luas dan mendasar bagi kehidupan rakyat yang terkait dengan beban keuangan negara, dan/atau mengharuskan perubahan atau pembentukan undang-undang harus dengan persetujuan DPR.',
      'B',
      'Pasal 11 ayat 2 UUD 1945, perjanjian internasional berdampak luas, beban keuangan, ubah UU.',
      'Membedakan perjanjian yang cukup diratifikasi Perpres vs wajib persetujuan DPR (UU).'
    ),

    // 12. UUD 1945 - Pasal 37 Perubahan UUD
    makeTwk(
      12,
      'UUD 1945 & Perubahan Konstitusi',
      'Pasal 37 ayat (5) UUD 1945 secara tegas menetapkan sebuah klausul kekal (*eternity clause*) yang tidak dapat dijadikan objek usulan perubahan konstitusi oleh MPR meskipun disetujui oleh seluruh anggota parlemen. Materi yang secara mutlak tidak dapat diubah tersebut adalah...',
      [
        { key: 'A', text: 'Sistem pemilihan umum legislatif dan ambang batas parlemen', score: 0 },
        { key: 'B', text: 'Jumlah periode masa jabatan Presiden dan Wakil Presiden', score: 0 },
        { key: 'C', text: 'Komposisi dan kewenangan Dewan Perwakilan Daerah', score: 0 },
        { key: 'D', text: 'Bentuk Negara Kesatuan Republik Indonesia', score: 5 },
        { key: 'E', text: 'Susunan lembaga kekuasaan kehakiman dan badan pemeriksa', score: 0 }
      ],
      'Pasal 37 ayat (5) UUD 1945 berbunyi: "Khusus mengenai bentuk Negara Kesatuan Republik Indonesia tidak dapat dilakukan perubahan." Selain itu, kesepakatan dasar MPR juga menetapkan Pembukaan UUD 1945 tidak diubah.',
      'D',
      'Pasal 37 ayat 5 UUD 1945, eternity clause, bentuk NKRI tidak dapat diubah.',
      'Salah satu pasal paling krusial pada materi amandemen konstitusi.'
    ),

    // 13. UUD 1945 - Pasal 23G Kedudukan BPK
    makeTwk(
      13,
      'UUD 1945 & Pengawasan Keuangan',
      'Dalam sistem ketatanegaraan Indonesia pasca-amandemen, Badan Pemeriksa Keuangan (BPK) memiliki kedudukan sejajar dengan Presiden dan DPR. Berdasarkan Pasal 23F ayat (1) UUD 1945, mekanisme pengisian keanggotaan BPK agar independensinya tetap terjaga dilakukan dengan cara...',
      [
        { key: 'A', text: 'Dipilih oleh DPR dengan memperhatikan pertimbangan DPD dan diresmikan oleh Presiden', score: 5 },
        { key: 'B', text: 'Diangkat langsung oleh Presiden berdasarkan usulan Menteri Keuangan dan Jaksa Agung', score: 0 },
        { key: 'C', text: 'Dipilih melalui seleksi terbuka oleh Komisi Yudisial lalu dilantik oleh Mahkamah Agung', score: 0 },
        { key: 'D', text: 'Ditunjuk secara bergilir oleh gubernur seluruh provinsi dalam rapat koordinasi nasional', score: 0 },
        { key: 'E', text: 'Ditetapkan oleh MPR berdasarkan hasil uji kelayakan yang diselenggarakan oleh KPK', score: 0 }
      ],
      'Pasal 23F ayat (1) UUD 1945 menyatakan: "Anggota Badan Pemeriksa Keuangan dipilih oleh Dewan Perwakilan Rakyat dengan memperhatikan pertimbangan Dewan Perwakilan Daerah dan diresmikan oleh Presiden."',
      'A',
      'Pasal 23F ayat 1 UUD 1945: BPK dipilih DPR + pertimbangan DPD + diresmikan Presiden.',
      'Sering tertukar dengan mekanisme pemilihan Hakim Agung (KY -> DPR -> Presiden).'
    ),

    // 14. Integritas ASN - Zona Integritas WBK/WBBM
    makeTwk(
      14,
      'Integritas ASN & Reformasi Birokrasi',
      'Sebuah Kantor Pelayanan Pajak (KPP) berupaya meraih predikat Wilayah Bebas dari Korupsi (WBK) dan Wilayah Birokrasi Bersih dan Melayani (WBBM). Indikator paling fundamental yang membedakan unit kerja berpredikat WBBM dibandingkan sekadar WBK adalah...',
      [
        { key: 'A', text: 'Memiliki gedung perkantoran paling megah serta ruang tunggu berpendingin udara canggih', score: 0 },
        { key: 'B', text: 'Tidak hanya memenuhi standar pencegahan korupsi internal, tetapi juga terbukti menghadirkan kualitas pelayanan publik yang prima, transparan, dan berdampak nyata bagi kepuasan masyarakat', score: 5 },
        { key: 'C', text: 'Mencapai target penyerapan anggaran belanja operasional kantor hingga seratus persen sebelum bulan November', score: 0 },
        { key: 'D', text: 'Menghapus seluruh loket layanan tatap muka dan memindahkan semua konsultasi ke layanan pesan otomatis', score: 0 },
        { key: 'E', text: 'Memiliki jumlah pegawai bergelar pascasarjana terbanyak dibandingkan unit kerja sejenis di provinsi tersebut', score: 0 }
      ],
      'Dalam pembangunan Zona Integritas (PermenPAN-RB No. 90/2021), WBK berfokus pada pencegahan korupsi dan peningkatan akuntabilitas, sedangkan WBBM merupakan predikat lebih tinggi yang menuntut keduanya sekaligus **kualitas pelayanan publik prima** yang dirasakan langsung oleh masyarakat (Indeks Persepsi Kualitas Pelayanan tinggi).',
      'B',
      'WBK vs WBBM, pencegahan korupsi + kualitas pelayanan publik prima berdampak.',
      'Topik Reformasi Birokrasi yang sangat dekat dengan unit kerja Kemenkeu/Kedinasan.'
    ),

    // 15. Integritas ASN - Pengadaan Barang/Jasa & Split Package
    makeTwk(
      15,
      'Integritas ASN & Antikorupsi',
      'Seorang Pejabat Pembuat Komitmen (PPK) sengaja memecah satu paket proyek pengadaan perangkat komputer senilai Rp 850 juta menjadi lima paket kecil masing-masing senilai Rp 170 juta agar dapat menunjuk langsung perusahaan milik kerabatnya tanpa melalui mekanisme tender terbuka. Berdasarkan prinsip pengadaan barang/jasa pemerintah dan integritas ASN, praktik pemecahan paket (*split package*) tersebut merupakan pelanggaran serius karena...',
      [
        { key: 'A', text: 'Menambah jumlah dokumen berita acara serah terima yang harus ditandatangani bendahara', score: 0 },
        { key: 'B', text: 'Menghindari kewajiban transparansi persaingan usaha sehat dan membuka ruang kolusi serta penggelembungan harga yang merugikan keuangan negara', score: 5 },
        { key: 'C', text: 'Membuat perusahaan penyedia lokal kesulitan memenuhi syarat jaminan pelaksanaan proyek', score: 0 },
        { key: 'D', text: 'Menghambat percepatan realisasi serapan belanja modal pada triwulan keempat tahun anggaran', score: 0 },
        { key: 'E', text: 'Bertentangan dengan kebijakan pemberdayaan usaha mikro dan kecil di tingkat kabupaten', score: 0 }
      ],
      'Perpres Pengadaan Barang/Jasa Pemerintah (Perpres No. 16/2018 jo. Perpres No. 12/2021) secara tegas melarang pemecahan paket untuk menghindari tender/seleksi. Praktik ini merusak prinsip transparan, terbuka, bersaing, dan adil serta merupakan modus umum tindak pidana korupsi PBJ.',
      'B',
      'Larangan pemecahan paket (split package), menghindari tender, kolusi & kerugian negara.',
      'Kasus riil audit BPK/KPK pada sektor pengadaan barang dan jasa pemerintah.'
    ),

    // 16. Integritas ASN - Whistleblowing System
    makeTwk(
      16,
      'Integritas ASN & Sistem Pengendalian Internal',
      'Seorang analis anggaran junior menemukan adanya indikasi penggelembungan (*mark-up*) harga satuan perjalanan dinas fiktif yang melibatkan kepala subbagiannya sendiri. Ia khawatir akan mengalami intimidasi atau mutasi sepihak jika melaporkan secara terbuka. Langkah berintegritas yang paling tepat dan terlindungi secara hukum adalah...',
      [
        { key: 'A', text: 'Mengunggah dokumen bukti rahasia negara tersebut ke media sosial dengan akun anonim agar segera viral', score: 0 },
        { key: 'B', text: 'Mendiamkan temuan tersebut sampai dirinya dipindahtugaskan ke unit kerja lain demi keselamatan karier', score: 0 },
        { key: 'C', text: 'Menegur kepala subbagian di hadapan seluruh staf saat apel pagi agar menimbulkan efek jera', score: 0 },
        { key: 'D', text: 'Menyampaikan laporan disertai bukti pendukung yang akurat melalui saluran *Whistleblowing System* (WBS) resmi Inspektorat Jenderal yang menjamin kerahasiaan identitas pelapor', score: 5 },
        { key: 'E', text: 'Meminta bagian persentase dana perjalanan dinas tersebut agar kedua belah pihak saling menjaga rahasia', score: 0 }
      ],
      '*Whistleblowing System* (WBS) resmi di Inspektorat Jenderal / KPK dirancang khusus untuk menampung laporan dugaan kecurangan internal secara aman dengan jaminan kerahasiaan identitas dan perlindungan hukum bagi pelapor (*whistleblower*), berbeda dengan menyebarkan dokumen negara secara liar di media sosial.',
      'D',
      'Whistleblowing System (WBS) resmi Inspektorat, bukti akurat, perlindungan pelapor.',
      'Integritas pelaporan kecurangan tanpa melanggar kerahasiaan dokumen kedinasan.'
    ),

    // 17. Integritas ASN - Kode Etik & Penyalahgunaan Informasi Orang Dalam
    makeTwk(
      17,
      'Integritas ASN & Kerahasiaan Informasi',
      'Seorang pegawai di Direktorat Jenderal Perbendaharaan mengetahui informasi rahasia internal mengenai rencana kenaikan tarif cukai produk tertentu sebelum diumumkan secara resmi kepada publik. Rekan kuliahnya yang bekerja sebagai analis pasar modal menawarinya imbalan besar untuk membocorkan rincian rancangan regulasi tersebut lebih awal. Penolakan pegawai tersebut dilandasi oleh nilai integritas...',
      [
        { key: 'A', text: 'Menjaga rahasia jabatan dan mencegah penyalahgunaan informasi negara untuk keuntungan pihak tertentu (*insider trading*/konflik kepentingan)', score: 5 },
        { key: 'B', text: 'Menghindari teguran tertulis dari panitia rapat koordinasi lintas kementerian', score: 0 },
        { key: 'C', text: 'Menunggu agar rancangan peraturan tersebut selesai dicetak oleh percetakan negara', score: 0 },
        { key: 'D', text: 'Ketidakinginan berbagi keuntungan bisnis dengan teman lama di luar instansi', score: 0 },
        { key: 'E', text: 'Menjaga agar saham perusahaan milik kerabat pribadinya tidak mengalami penurunan nilai', score: 0 }
      ],
      'UU ASN mewajibkan setiap aparatur menyimpan rahasia jabatan. Membocorkan kebijakan fiskal/moneter sebelum rilis resmi merupakan pelanggaran berat kode etik, hukum kerahasiaan negara, dan memicu manipulasi pasar yang merugikan kepentingan umum.',
      'A',
      'Rahasia jabatan, larangan bocorkan kebijakan pra-rilis, anti insider trading.',
      'Dilema integritas tingkat tinggi pada instansi strategis ekonomi/keuangan.'
    ),

    // 18. Integritas ASN - Kepatuhan LHKPN
    makeTwk(
      18,
      'Integritas ASN & Transparansi Penyelenggara Negara',
      'Kewajiban pelaporan Laporan Harta Kekayaan Penyelenggara Negara (LHKPN) secara periodik setiap tahun kepada KPK bukan sekadar rutinitas administratif belaka. Fungsi preventif strategis dari instrumen LHKPN dalam pemberantasan korupsi adalah...',
      [
        { key: 'A', text: 'Menghitung besaran potongan iuran wajib organisasi profesi pegawai negeri', score: 0 },
        { key: 'B', text: 'Menjadi alat pemeringkatan pejabat terkaya di setiap kementerian dan lembaga negara', score: 0 },
        { key: 'C', text: 'Mendeteksi secara dini ketidakwajaran lonjakan harta kekayaan (*illicit enrichment*) yang tidak sebanding dengan profil penghasilan resmi pejabat', score: 5 },
        { key: 'D', text: 'Menggantikan kewajiban penyampaian Surat Pemberitahuan (SPT) Tahunan Pajak Penghasilan', score: 0 },
        { key: 'E', text: 'Memberikan jaminan keringanan hukuman apabila penyelenggara negara terjerat perkara pidana', score: 0 }
      ],
      'LHKPN merupakan instrumen transparansi dan pengawasan preventif untuk membandingkan pertambahan kekayaan penyelenggara negara dengan profil penghasilan sahnya, sehingga indikasi *illicit enrichment* (pengayaan diri secara tidak sah) dapat terdeteksi lebih awal.',
      'C',
      'LHKPN, deteksi dini illicit enrichment, profil penghasilan resmi.',
      'Membedakan fungsi LHKPN (transparansi antikorupsi) dengan SPT Tahunan (perpajakan).'
    ),

    // 19. Bela Negara - Ketahanan Ekonomi & Fiskal
    makeTwk(
      19,
      'Bela Negara & Ketahanan Ekonomi',
      'Dalam perspektif ancaman non-militer di era globalisasi, maraknya penyelundupan barang impor ilegal (*under-invoicing* dan jalur tikus) serta penghindaran pajak lintas batas (*base erosion and profit shifting*) mengancam kedaulatan bangsa. Upaya bela negara yang relevan dalam menghadapi ancaman dimensi ekonomi tersebut adalah...',
      [
        { key: 'A', text: 'Menutup seluruh pelabuhan niaga internasional agar tidak ada satu pun produk asing masuk ke pasar domestik', score: 0 },
        { key: 'B', text: 'Memperkuat pengawasan kepabeanan, kepatuhan perpajakan, serta mencintai dan menggunakan produk dalam negeri untuk menjaga kemandirian fiskal bangsa', score: 5 },
        { key: 'C', text: 'Menghapus seluruh bea masuk barang mewah guna menekan angka penyelundupan di perbatasan', score: 0 },
        { key: 'D', text: 'Menyerahkan seluruh pengelolaan penerimaan negara kepada lembaga konsultan keuangan luar negeri', score: 0 },
        { key: 'E', text: 'Membatasi transaksi perdagangan masyarakat hanya menggunakan sistem barter komoditas lokal', score: 0 }
      ],
      'Ketahanan ekonomi dan kemandirian fiskal adalah pilar penting pertahanan non-militer. Menjaga penerimaan negara (pajak & bea cukai) serta mendukung produk dalam negeri (P3DN/TKDN) memastikan negara berdaulat membiayai pembangunan dan pertahanan tanpa ketergantungan asing.',
      'B',
      'Ancaman non-militer ekonomi, kepabeanan, pajak, kemandirian fiskal & P3DN.',
      'Kontekstualisasi bela negara pada sektor fiskal dan ekonomi modern.'
    ),

    // 20. Bela Negara - Perang Kognitif & Disinformasi
    makeTwk(
      20,
      'Bela Negara & Ketahanan Informasi',
      'Pada masa ketegangan geopolitik global, operasi informasi terkoordinasi sering menyebarkan berita bohong (*deepfake* dan narasi adu domba) untuk menurunkan kepercayaan publik terhadap lembaga negara serta memicu kepanikan penarikan dana perbankan (*bank run*). Tindakan bela negara yang tepat bagi warga negara terdidik dalam menghadapi perang kognitif tersebut adalah...',
      [
        { key: 'A', text: 'Segera meneruskan informasi tersebut ke grup keluarga dengan tambahan peringatan agar berhati-hati', score: 0 },
        { key: 'B', text: 'Memutus total akses internet di lingkungan tempat tinggal selama masa ketegangan berlangsung', score: 0 },
        { key: 'C', text: 'Menerapkan verifikasi fakta lintas sumber resmi sebelum berbagi informasi, menolak provokasi, dan turut mengedukasi literasi digital di lingkungan sekitar', score: 5 },
        { key: 'D', text: 'Membalas akun penyebar disinformasi dengan serangan komentar kasar dan penyebaran data pribadinya', score: 0 },
        { key: 'E', text: 'Menarik seluruh tabungan dari bank nasional lalu menyimpannya dalam bentuk mata uang asing', score: 0 }
      ],
      'Ketahanan informasi nasional dalam menghadapi *cognitive warfare* bertumpu pada kecakapan literasi digital: verifikasi fakta (*saring sebelum sharing*), merujuk kanal otoritas resmi, tidak memperkeruh kepanikan, dan aktif melakukan kontra-narasi edukatif.',
      'C',
      'Perang kognitif, deepfake, verifikasi fakta, literasi digital, bela negara.',
      'Menghubungkan ancaman disinformasi stabilitas ekonomi dengan sikap bela negara.'
    ),

    // 21. Nasionalisme - Perhimpunan Indonesia (1925)
    makeTwk(
      21,
      'Nasionalisme & Sejarah Pergerakan',
      'Manifesto Politik tahun 1925 yang dirumuskan oleh *Perhimpunan Indonesia* (PI) di Belanda di bawah kepemimpinan Mohammad Hatta dan kawan-kawan memiliki arti monumental bagi konsep kebangsaan Indonesia modern karena untuk pertama kalinya secara tegas...',
      [
        { key: 'A', text: 'Mengusulkan pemberian status otonomi terbatas bagi Pulau Jawa di bawah mahkota Kerajaan Belanda', score: 0 },
        { key: 'B', text: 'Memperjuangkan kesatuan nasional, solidaritas tanpa sekat kedaerahan, prinsip non-kooperasi, dan kemandirian (*swadaya*) demi Indonesia merdeka penuh', score: 5 },
        { key: 'C', text: 'Mengirimkan perwakilan mahasiswa Indonesia untuk duduk di parlemen kolonial (*Volksraad*)', score: 0 },
        { key: 'D', text: 'Menyatukan seluruh organisasi keagamaan tradisional menjadi satu partai politik tunggal', score: 0 },
        { key: 'E', text: 'Meminta bantuan militer negara-negara Eropa Barat untuk mengusir pemerintah Hindia Belanda', score: 0 }
      ],
      'Manifesto Politik Perhimpunan Indonesia (1925) meletakkan 4 pilar perjuangan modern: (1) Kesatuan nasional (meninggalkan sifat kedaerahan), (2) Solidaritas, (3) Non-kooperasi terhadap kolonial, dan (4) Swadaya/kemandirian. PI juga mempopulerkan nama "Indonesia" di forum internasional.',
      'B',
      'Manifesto Politik 1925 Perhimpunan Indonesia: kesatuan, solidaritas, non-kooperasi, swadaya.',
      'HOTS sejarah: menanyakan makna ideologis gerakan, bukan sekadar tahun berdiri.'
    ),

    // 22. Nasionalisme - Politik Luar Negeri Bebas Aktif
    makeTwk(
      22,
      'Nasionalisme & Diplomasi Global',
      'Dalam pidato bersejarah "Mendayung di Antara Dua Karang" pada tahun 1948, Mohammad Hatta merumuskan doktrin politik luar negeri Indonesia yang Bebas dan Aktif. Penerapan prinsip **Aktif** yang paling autentik dalam dinamika diplomasi Indonesia masa kini adalah...',
      [
        { key: 'A', text: 'Bergabung dalam pakta pertahanan militer blok barat demi memperoleh pasokan senjata modern', score: 0 },
        { key: 'B', text: 'Memilih sikap diam dan menarik diri dari seluruh forum Perserikatan Bangsa-Bangsa agar tidak terlibat konflik', score: 0 },
        { key: 'C', text: 'Mengirimkan pasukan penjaga perdamaian (Kontingen Garuda), memediasi dialog damai kawasan, dan memperjuangkan keadilan ekonomi negara berkembang di forum global', score: 5 },
        { key: 'D', text: 'Memutus hubungan diplomatik dengan seluruh negara yang memiliki sistem pemerintahan berbeda dengan Indonesia', score: 0 },
        { key: 'E', text: 'Menjadikan wilayah kepulauan Indonesia sebagai pangkalan transit militer negara adidaya sahabat', score: 0 }
      ],
      '"Bebas" berarti Indonesia tidak memihak blok kekuatan militer/ideologi mana pun dan menentukan sikap secara mandiri; "Aktif" berarti bukan pasif/netral diam, melainkan proaktif memperjuangkan ketertiban dunia berdasarkan kemerdekaan, perdamaian abadi, dan keadilan sosial (Pembukaan UUD 1945 alinea IV).',
      'C',
      'Politik Bebas Aktif, Mendayung di Antara Dua Karang, proaktif perdamaian dunia.',
      'Membedakan konsep netral pasif vs bebas aktif konstitusional.'
    ),

    // 23. Nasionalisme - Makna Sumpah Pemuda vs Tantangan Modern
    makeTwk(
      23,
      'Nasionalisme & Integrasi Bangsa',
      'Seorang peneliti bioteknologi muda Indonesia yang menyelesaikan studi doktoralnya di luar negeri dengan beasiswa negara (LPDP) menolak tawaran kewarganegaraan permanen bergaji fantastis di negara maju dan memilih kembali ke tanah air untuk mengembangkan vaksin lokal serta melatih peneliti muda di dalam negeri. Nilai nasionalisme yang paling menonjol dari keputusan tersebut adalah...',
      [
        { key: 'A', text: 'Nasionalisme sempit yang menolak kolaborasi riset dengan ilmuwan internasional', score: 0 },
        { key: 'B', text: 'Patriotisme pengabdian intelektual dan tanggung jawab moral mengembalikan manfaat ilmu bagi kemajuan serta kemandirian bangsa', score: 5 },
        { key: 'C', text: 'Kepatuhan formal semata karena takut dikenai sanksi administratif pengembalian biaya pendidikan', score: 0 },
        { key: 'D', text: 'Sentimen primordial karena tidak mampu beradaptasi dengan kultur kerja masyarakat global', score: 0 },
        { key: 'E', text: 'Keinginan mendominasi jabatan struktural di lembaga riset pemerintah tanpa pesaing', score: 0 }
      ],
      'Nasionalisme dan patriotisme abad ke-21 bagi generasi terpelajar diwujudkan melalui *brain gain* (mengembalikan kontribusi keahlian bagi kemandirian iptek, kesehatan, dan ekonomi nasional), bukan sekadar retorika simbolis.',
      'B',
      'Patriotisme intelektual, brain gain, pengabdian keahlian bagi kemandirian bangsa.',
      'Konteks nasionalisme kontemporer bebas chauvinisme.'
    ),

    // 24. NKRI - Desentralisasi Asimetris
    makeTwk(
      24,
      'NKRI & Sistem Pemerintahan Daerah',
      'Pasal 18B ayat (1) UUD 1945 menyatakan bahwa negara mengakui dan menghormati satuan-satuan pemerintahan daerah yang bersifat khusus atau bersifat istimewa yang diatur dengan undang-undang (seperti Aceh, DIY, DKI Jakarta, dan provinsi-provinsi di Papua). Tujuan strategis penerapan desentralisasi asimetris dalam bingkai NKRI adalah...',
      [
        { key: 'A', text: 'Mengubah secara bertahap bentuk Negara Kesatuan menjadi negara serikat yang terdiri atas negara-negara bagian', score: 0 },
        { key: 'B', text: 'Mengakomodasi kekhasan sejarah, adat, tata pemerintahan lokal, dan percepatan kesejahteraan daerah demi memperkokoh persatuan NKRI', score: 5 },
        { key: 'C', text: 'Membebaskan pemerintah daerah khusus dari kewajiban tunduk pada UUD 1945 dan pengawasan keuangan BPK', score: 0 },
        { key: 'D', text: 'Memberikan kewenangan kepada daerah istimewa untuk mencetak mata uang lokal dan menjalin pakta militer sendiri', score: 0 },
        { key: 'E', text: 'Mengurangi tanggung jawab Pemerintah Pusat dalam mengalokasikan dana perimbangan fiskal ke daerah tersebut', score: 0 }
      ],
      'Desentralisasi asimetris dalam NKRI tetap berada di bawah kedaulatan konstitusi UUD 1945 (bukan federalisme). Pemberian kekhususan/keistimewaan (Pasal 18B ayat 1) bertujuan menghormati asal-usul historis dan mempercepat pemerataan pembangunan agar integrasi NKRI makin kuat.',
      'B',
      'Pasal 18B ayat 1 UUD 1945, desentralisasi asimetris, memperkokoh NKRI.',
      'Pembedaan tegas otonomi khusus dalam negara kesatuan vs negara federal.'
    ),

    // 25. NKRI - Hukum Laut (Laut Teritorial vs Landas Kontinen)
    makeTwk(
      25,
      'NKRI & Kedaulatan Maritim',
      'Indonesia merupakan negara kepulauan terbesar di dunia berdasarkan UNCLOS 1982. Di zona laut manakah Indonesia memiliki **kedaulatan penuh** (*full sovereignty*) meliputi ruang udara di atasnya, kolom air, dasar laut, hingga tanah di bawahnya, dengan tetap menghormati hak lintas damai (*innocent passage*) kapal asing?',
      [
        { key: 'A', text: 'Zona Ekonomi Eksklusif sejauh 200 mil laut dari garis pangkal kepulauan', score: 0 },
        { key: 'B', text: 'Zona Tambahan sejauh 24 mil laut untuk pengawasan bea cukai dan imigrasi', score: 0 },
        { key: 'C', text: 'Landas Kontinen hingga jarak 350 mil laut pada kelanjutan alamiah daratan', score: 0 },
        { key: 'D', text: 'Laut Teritorial sejauh 12 mil laut diukur dari garis pangkal kepulauan Indonesia', score: 5 },
        { key: 'E', text: 'Laut Lepas (*High Seas*) yang berbatasan langsung dengan Samudra Hindia dan Pasifik', score: 0 }
      ],
      'Kedaulatan penuh (*sovereignty*) berlaku di Perairan Pedalaman, Perairan Kepulauan, dan **Laut Teritorial (12 mil laut)**—termasuk ruang udara di atasnya. Sedangkan di ZEE (200 mil) dan Landas Kontinen, negara pantai memiliki *hak berdaulat* (*sovereign rights*) untuk pemanfaatan SDA, bukan kedaulatan penuh atas ruang udara/navigasi.',
      'D',
      'Laut Teritorial 12 mil = kedaulatan penuh (full sovereignty) + hak lintas damai.',
      'Perbedaan konsep "kedaulatan penuh" (12 mil) vs "hak berdaulat" (ZEE 200 mil).'
    ),

    // 26. Bhinneka Tunggal Ika - Konflik Sosial & Stereotip
    makeTwk(
      26,
      'Bhinneka Tunggal Ika & Pluralisme',
      'Di sebuah kawasan industri baru yang berkembang pesat, muncul ketegangan sosial antara warga lokal dengan pekerja pendatang dari luar pulau akibat prasangka (*stereotyping*) dan kurangnya ruang interaksi sosial. Langkah kebijakan pemerintah daerah yang paling efektif merawat kebhinekaan tanpa memicu segregasi adalah...',
      [
        { key: 'A', text: 'Memisahkan kawasan permukiman pekerja pendatang dengan pagar pembatas khusus agar tidak bersinggungan dengan warga lokal', score: 0 },
        { key: 'B', text: 'Mewajibkan perusahaan hanya merekrut tenaga kerja yang memiliki garis keturunan asli daerah tersebut', score: 0 },
        { key: 'C', text: 'Membuka ruang kolaborasi ekonomi lintas kelompok, program pelatihan kerja inklusif bagi warga lokal, serta festival budaya bersama yang menumbuhkan rasa saling memiliki', score: 5 },
        { key: 'D', text: 'Melarang seluruh pekerja pendatang menggunakan bahasa daerahnya di ruang publik luar jam kerja', score: 0 },
        { key: 'E', text: 'Membiarkan dinamika pasar kerja berlangsung alami karena ketegangan sosial akan mereda sendiri', score: 0 }
      ],
      'Semangat Bhinneka Tunggal Ika menolak segregasi (pemisahan kaku) maupun asimilasi paksa. Integrasi sosial yang sehat dibangun melalui kesetaraan akses ekonomi (keadilan kesempatan) dan ruang perjumpaan kultural yang menumbuhkan empati lintas kelompok.',
      'C',
      'Integrasi inklusif, anti-segregasi, ruang kolaborasi ekonomi & budaya bersama.',
      'Aplikasi konkret penyelesaian potensi konflik horizontal akibat migrasi ekonomi.'
    ),

    // 27. Bahasa Indonesia - Kesejajaran (Paralelisme) Kalimat Efektif
    makeTwk(
      27,
      'Bahasa Indonesia & Kalimat Efektif',
      'Perhatikan kalimat dalam draf laporan kinerja berikut:\n"Strategi optimalisasi penerimaan negara tahun ini meliputi perluasan basis pajak, memperketat pengawasan kepabeanan, dan digitalisasi layanan administrasi."\n\nKalimat tersebut belum memenuhi syarat kesejajaran bentuk (*paralelisme*) dalam kalimat efektif. Perbaikan yang paling tepat adalah...',
      [
        { key: 'A', text: 'Mengubah "perluasan" menjadi "memperluas" serta membiarkan "digitalisasi" tetap berbentuk nomina', score: 0 },
        { key: 'B', text: 'Mengubah kata kerja "memperketat" menjadi nomina "pengetatan" agar sejajar dengan "perluasan" dan "digitalisasi"', score: 5 },
        { key: 'C', text: 'Menghilangkan kata "meliputi" dan menggantinya dengan kata depan "daripada"', score: 0 },
        { key: 'D', text: 'Mengubah seluruh rincian menjadi bentuk kata sifat pasif berawalan "di-"', score: 0 },
        { key: 'E', text: 'Menempatkan tanda titik dua setelah kata "meliputi" tanpa mengubah bentuk kata rinciannya', score: 0 }
      ],
      'Syarat kesejajaran (paralelisme) kalimat efektif menuntut unsur-unsur yang setara memiliki kelas kata/imbuhan yang seragam. Karena "perluasan" dan "digitalisasi" adalah nomina (kata benda), maka "memperketat" (verba) harus disetarakan menjadi nomina "pengetatan".',
      'B',
      'Paralelisme kalimat efektif: perluasan, pengetatan, digitalisasi (semua nomina).',
      'Salah satu jenis soal Bahasa Indonesia paling konsisten di SKD BKN.'
    ),

    // 28. Bahasa Indonesia - EYD V Huruf Miring & Kata Serapan
    makeTwk(
      28,
      'Bahasa Indonesia & EYD V',
      'Manakah kalimat berikut yang seluruh ejaan, bentuk baku KBBI, dan kaidah penulisan unsur serapannya tepat sesuai pedoman EYD Edisi V?',
      [
        { key: 'A', text: 'Tim auditor melakukan analisa kwalitas laporan keuangan secara komprehensip sebelum rilis publik.', score: 0 },
        { key: 'B', text: 'Penerapan sistem *single window* telah meningkatkan efektifitas dan efisiensi layanan ekspor nasional.', score: 0 },
        { key: 'C', text: 'Analisis risiko fiskal harus disusun secara sistematis berdasarkan hierarki peraturan dan objektivitas data.', score: 5 },
        { key: 'D', text: 'Para pejabat menghadiri jadual koordinasi tehnis guna meminimalisir kendala di lapangan.', score: 0 },
        { key: 'E', text: 'Instansi tersebut menerbitkan sertipikat keahlian bagi pegawai yang lulus ujian praktek akuntansi.', score: 0 }
      ],
      'Cek kesalahan opsi lain: (A) analisa -> analisis, kwalitas -> kualitas, komprehensip -> komprehensif; (B) efektifitas -> efektivitas; (D) jadual -> jadwal, tehnis -> teknis, meminimalisir -> meminimalkan; (E) sertipikat -> sertifikat, praktek -> praktik. Opsi C sepenuhnya baku: analisis, risiko, sistematis, hierarki, objektivitas.',
      'C',
      'Kata baku KBBI: analisis, risiko, hierarki, objektivitas (bukan efektifitas/analisa/praktek).',
      'Hafalan daftar kata serapan baku berfrekuensi tinggi pada tes kedinasan.'
    ),

    // 29. Bahasa Indonesia - Penalaran & Simpulan Wacana Fiskal
    makeTwk(
      29,
      'Bahasa Indonesia & Penalaran Teks',
      'Bacalah kutipan laporan ekonomi berikut:\n"Belanja subsidi energi yang tidak tepat sasaran cenderung dinikmati lebih besar oleh kelompok masyarakat berpendapatan menengah ke atas yang memiliki kendaraan bermotor pribadi. Pengalihan sebagian anggaran subsidi berbasis komoditas menjadi bantuan langsung berbasis penerima manfaat terverifikasi serta investasi transportasi publik massal terbukti menekan ketimpangan fiskal sekaligus mempercepat transisi energi bersih. Oleh sebab itu, reformasi desain subsidi menjadi prasyarat penting bagi kesehatan APBN jangka panjang."\n\nPernyataan manakah yang paling sesuai dengan isi paragraf tersebut?',
      [
        { key: 'A', text: 'Pemerintah harus menghapus seluruh anggaran bantuan sosial demi menjaga defisit APBN tetap nol persen', score: 0 },
        { key: 'B', text: 'Subsidi berbasis komoditas terbukti lebih efektif menjangkau masyarakat miskin dibandingkan bantuan langsung terverifikasi', score: 0 },
        { key: 'C', text: 'Penataan ulang skema subsidi dari berbasis komoditas ke berbasis penerima manfaat dan transportasi publik mendukung keadilan fiskal serta keberlanjutan APBN', score: 5 },
        { key: 'D', text: 'Pemilik kendaraan bermotor pribadi merupakan kelompok yang paling dirugikan oleh keberadaan transportasi publik massal', score: 0 },
        { key: 'E', text: 'Transisi energi bersih hanya dapat tercapai apabila seluruh harga bahan bakar dinaikkan secara serentak', score: 0 }
      ],
      'Isi teks menekankan bahwa pengalihan subsidi berbasis komoditas (yang bocor ke golongan mampu) menuju bantuan berbasis penerima manfaat terverifikasi dan transportasi publik mampu menekan ketimpangan, mempercepat energi bersih, dan menyehatkan APBN.',
      'C',
      'Inferensi teks tepat: reformasi subsidi komoditas -> penerima manfaat + transportasi publik.',
      'Melatih ketelitian membaca teks analitis agar tidak terjebak ekstrapolasi berlebihan.'
    ),

    // 30. Bahasa Indonesia - Imbuhan MeN- (Peluluhan K-T-S-P)
    makeTwk(
      30,
      'Bahasa Indonesia & Morfologi EYD V',
      'Berdasarkan kaidah peluluhan fonem awal (k, t, s, p) pada pengimbuhan awalan *meN-* dalam bahasa Indonesia baku, kalimat manakah yang seluruh bentukan kata kerjanya benar?',
      [
        { key: 'A', text: 'Panitia seleksi sedang mensosialisasikan dan mengkoordinasikan jadwal ujian kepada seluruh peserta.', score: 0 },
        { key: 'B', text: 'Inspektorat berwenang memproses laporan audit, menyosialisasikan aturan baru, dan memengaruhi budaya integritas.', score: 5 },
        { key: 'C', text: 'Kementerian keuangan memproduksi buku panduan sekaligus menterjemahkan standar akuntansi internasional.', score: 0 },
        { key: 'D', text: 'Pemerintah daerah mengkritik kebijakan tersebut sambil mensukseskan program ketahanan pangan lokal.', score: 0 },
        { key: 'E', text: 'Lembaga pengawas akan mengkaji ulang perizinan dan mempercayai hasil verifikasi tim lapangan.', score: 0 }
      ],
      'Aturan K-T-S-P: Huruf k, t, s, p diikuti huruf vokal luluh (sosialisasi -> menyosialisasikan, pengaruh -> memengaruhi, terjemah -> menerjemahkan, sukses -> menyukseskan, koordinasi -> mengoordinasikan, percaya -> memercayai). Jika diikuti konsonan/kluster (pr, kr, tr, sp), TIDAK luluh (proses -> memproses, kritik -> mengkritik, produksi -> memproduksi). Hanya opsi B yang 100% tepat: memproses, menyosialisasikan, memengaruhi.',
      'B',
      'Kaidah KTSP: kluster tak luluh (memproses), vokal luluh (menyosialisasikan, memengaruhi).',
      'Soal morfologi legendaris CAT BKN yang paling sering menjebak peserta.'
    )
  ];
}
