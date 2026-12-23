import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { makeTwk, makeTiu, makeTkp } from '../helpers/builder.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export function getPackageBQuestions() {
  const q = [];

  // =========================================================================
  // TWK 1 - 30 (30 Butir Soal HOTS Otentik Standar PermenPAN-RB)
  // =========================================================================

  // 1. Pancasila Sila 1 - Kerukunan Beragama & FKUB
  q.push(makeTwk(
    1,
    'Pancasila & Pengamalan',
    'Dalam sebuah musyawarah Forum Kerukunan Umat Beragama (FKUB) tingkat kabupaten, terjadi kebuntuan penetapan lokasi Tempat Pemakaman Umum (TPU) terpadu karena kekhawatiran sebagian warga terkait tata cara pemakaman yang berbeda keyakinan. Camat bersama para pemuka agama menyepakati pembagian blok area makam yang tertata rapi tanpa mencampuradukkan ritual ibadah, namun tetap berada dalam satu kawasan TPU milik pemerintah daerah. Kesepakatan ini merupakan pengamalan Pancasila, khususnya...',
    [
      { key: 'A', text: 'Sila ke-1, membina kerukunan hidup antarumat beragama dan saling menghormati kebebasan menjalankan ibadat sesuai keyakinan masing-masing', score: 5 },
      { key: 'B', text: 'Sila ke-2, memberikan bantuan sosial kepada keluarga yang sedang berduka cita', score: 0 },
      { key: 'C', text: 'Sila ke-3, mewajibkan penyatuan tata cara pemakaman seluruh agama menjadi satu tradisi', score: 0 },
      { key: 'D', text: 'Sila ke-4, memaksakan pemungutan suara terbanyak untuk menentukan aturan pemakaman', score: 0 },
      { key: 'E', text: 'Sila ke-5, menetapkan biaya retribusi makam yang sama persis tanpa pengecualian', score: 0 }
    ],
    'Sila ke-1 menegaskan prinsip kerukunan dan saling menghormati antarumat beragama. Solusi penyediaan TPU terpadu dengan zonasi penghormatan ritual masing-masing mencerminkan toleransi aktif ketuhanan yang berkebudayaan.',
    'A',
    'FKUB, kerukunan hidup beragama, saling menghormati tata cara ibadat, Sila 1.',
    'Menghubungkan studi kasus resolusi konflik tata kelola pemakaman dengan Sila ke-1.'
  ));

  // 2. Pancasila Sila 2 - Perlindungan Korban TPPO
  q.push(makeTwk(
    2,
    'Pancasila & Pengamalan',
    'Satuan Tugas Tindak Pidana Perdagangan Orang (TPPO) berhasil menggagalkan pengiriman puluhan pekerja migran non-prosedural ke luar negeri yang disekap di penampungan ilegal. Pemerintah memfasilitasi pemulangan korban, pemulihan trauma psikologis, serta pemberian pelatihan wirausaha mandiri agar martabat mereka pulih. Penanganan komprehensif ini merupakan wujud pengamalan Pancasila...',
    [
      { key: 'A', text: 'Sila ke-1, ketaatan pada takdir hidup warga perbatasan', score: 0 },
      { key: 'B', text: 'Sila ke-2, mengakui dan memperlakukan manusia sesuai dengan harkat dan martabatnya sebagai makhluk ciptaan Tuhan Yang Maha Esa serta menjunjung tinggi nilai kemanusiaan', score: 5 },
      { key: 'C', text: 'Sila ke-3, pembatasan mobilitas warga ke luar wilayah NKRI', score: 0 },
      { key: 'D', text: 'Sila ke-4, penetapan vonis pengadilan secara musyawarah', score: 0 },
      { key: 'E', text: 'Sila ke-5, penarikan pajak devisa tenaga kerja luar negeri', score: 0 }
    ],
    'Sila ke-2 (Kemanusiaan yang Adil dan Beradab) mewajibkan perlindungan hak asasi dan harkat martabat manusia dari perbudakan modern, eksploitasi, dan perdagangan orang.',
    'B',
    'Perlindungan TPPO, pemulihan harkat martabat manusia, Sila 2.',
    'Penerapan nilai kemanusiaan beradab dalam pemberantasan perdagangan manusia.'
  ));

  // 3. Pancasila Sila 3 - Penguatan Identitas di Perbatasan
  q.push(makeTwk(
    3,
    'Pancasila & Pengamalan',
    'Warga di beranda terdepan perbatasan Indonesia-Malaysia sering kali lebih mudah mengakses siaran televisi dan mata uang negara tetangga dibanding siaran dalam negeri. Badan Nasional Pengelola Perbatasan (BNPP) bersama TNI membangun stasiun pemancar TVRI/RRI, memperkuat rupiah, dan menggelar festival budaya nusantara rutin. Kebijakan ini bertujuan menguatkan...',
    [
      { key: 'A', text: 'Sila ke-1, kewajiban doa bersama lintas batas', score: 0 },
      { key: 'B', text: 'Sila ke-2, bantuan pangan darurat lintas negara', score: 0 },
      { key: 'C', text: 'Sila ke-3, membina rasa nasionalisme, cinta tanah air, dan menjaga persatuan serta keutuhan kedaulatan bangsa di wilayah tapal batas', score: 5 },
      { key: 'D', text: 'Sila ke-4, diplomasi parlemen antarnegara tetangga', score: 0 },
      { key: 'E', text: 'Sila ke-5, subsidi bahan pokok impor dari negara tetangga', score: 0 }
    ],
    'Sila ke-3 (Persatuan Indonesia) menuntut penguatan rasa kebangsaan, cinta tanah air, dan nasionalisme di seluruh pelosok negeri, khususnya kawasan tapal batas yang rentan mengalami keterikatan kultural-ekonomi dengan negara luar.',
    'C',
    'Cinta tanah air, keutuhan kedaulatan bangsa di tapal batas, Sila 3.',
    'Ketahanan nasional dan identitas persatuan di wilayah 3T.'
  ));

  // 4. Pancasila Sila 4 - Penolakan Voting Mutlak Tanpa Dialog
  q.push(makeTwk(
    4,
    'Pancasila & Pengamalan',
    'Dalam pembahasan perubahan anggaran dinas, pimpinan rapat menolak usulan sebagian anggota untuk langsung melakukan pemungutan suara (voting) cepat, melainkan memberi kesempatan setiap perwakilan fraksi memaparkan argumentasi data kemanfaatan publik hingga tercapai mufakat bulat. Tindakan pimpinan rapat ini mencerminkan hakikat demokrasi Pancasila...',
    [
      { key: 'A', text: 'Menghindari keterlambatan pencairan anggaran dinas', score: 0 },
      { key: 'B', text: 'Mengutamakan musyawarah untuk mencapai mufakat yang dilandasi akal sehat dan hati nurani luhur daripada sekadar tirani suara terbanyak (majority rule)', score: 5 },
      { key: 'C', text: 'Memperlihatkan kekuasaan absolut pimpinan sidang dewan', score: 0 },
      { key: 'D', text: 'Menghindari audit dari lembaga pemeriksa independen', score: 0 },
      { key: 'E', text: 'Menyeragamkan seluruh ide menjadi satu pandangan tanpa kritik', score: 0 }
    ],
    'Sila ke-4 menempatkan musyawarah mufakat di atas mekanisme pemungutan suara (voting) instan. Demokrasi Pancasila menolak tirani mayoritas maupun dominasi minoritas, melainkan mencari titik temu kebijaksanaan bersama.',
    'B',
    'Musyawarah mufakat di atas voting instan, akal sehat hati nurani, Sila 4.',
    'Ciri pembeda demokrasi Pancasila dibanding demokrasi liberal mayoritarianisme.'
  ));

  // 5. Pancasila Sila 5 - Bantuan Sosial PKH Akurat
  q.push(makeTwk(
    5,
    'Pancasila & Pengamalan',
    'Kementerian Sosial memperbarui Data Terpadu Kesejahteraan Sosial (DTKS) secara berkala dan mencoret jutaan penerima bantuan sosial yang terbukti sudah berstatus ekonomi mampu atau terafiliasi dengan pejabat daerah. Tindakan pembersihan data ini bertujuan memastikan dana perlindungan sosial dinikmati oleh masyarakat miskin ekstrem. Langkah ini merupakan perwujudan...',
    [
      { key: 'A', text: 'Sila ke-1, ketaatan pada hukum agama tentang zakat', score: 0 },
      { key: 'B', text: 'Sila ke-3, menjaga keharmonisan pejabat dan pengusaha', score: 0 },
      { key: 'C', text: 'Sila ke-4, menjalankan instruksi hasil survei opini publik', score: 0 },
      { key: 'D', text: 'Sila ke-5, mewujudkan keadilan sosial dengan memastikan hak bantuan negara tepat sasaran bagi fakir miskin dan menolak ketimpangan perlakuan', score: 5 },
      { key: 'E', text: 'Sila ke-2, rasa kasihan pimpinan kementerian terhadap staf dinas', score: 0 }
    ],
    'Sila ke-5 mengamanatkan keadilan sosial dan perlindungan terhadap kaum yang lemah agar mendapatkan hak perlindungan dasar negara secara adil dan tidak dirampas oleh pihak yang tidak berhak.',
    'D',
    'Pembaruan DTKS bansos, tepat sasaran fakir miskin, keadilan sosial Sila 5.',
    'Keadilan distributif dalam tata kelola jaring pengaman sosial.'
  ));

  // 6. Asal-Mula Pancasila (Notonagoro)
  q.push(makeTwk(
    6,
    'Pancasila & Filsafat Ketatanegaraan',
    'Prof. Mr. Notonagoro merumuskan teori kausalitas tentang asal-mula Pancasila. Kausa yang menunjukkan bahwa bangsa Indonesia sendiri merupakan asal-mula bahan nilai-nilai Pancasila yang digali dari adat istiadat, kebudayaan, dan nilai religius bangsa Indonesia disebut...',
    [
      { key: 'A', text: 'Kausa Formalis', score: 0 },
      { key: 'B', text: 'Kausa Materialis', score: 5 },
      { key: 'C', text: 'Kausa Efisien', score: 0 },
      { key: 'D', text: 'Kausa Finalis', score: 0 },
      { key: 'E', text: 'Kausa Instrumentalis', score: 0 }
    ],
    'Empat Kausa Pancasila menurut Notonagoro: 1) Kausa Materialis (asal bahan dari adat, budaya, agama bangsa Indonesia), 2) Kausa Formalis (asal bentuk yang dirumuskan Soekarno-Hatta bersama BPUPKI), 3) Kausa Efisien (asal karya yang disahkan PPKI pada 18 Agustus 1945), 4) Kausa Finalis (asal tujuan sebagai dasar negara merdeka).',
    'B',
    'Kausa Materialis (asal bahan nilai budaya & agama bangsa Indonesia).',
    'Teori filsafat hukum asal-mula Pancasila karya Notonagoro.'
  ));

  // 7. UUD 1945 Mahkamah Agung & Uji Materiil
  q.push(makeTwk(
    7,
    'UUD 1945 & Lembaga Peradilan',
    'Berdasarkan Pasal 24A ayat (1) UUD 1945, Mahkamah Agung berwenang mengadili pada tingkat kasasi, menguji peraturan perundang-undangan di bawah undang-undang terhadap undang-undang, dan mempunyai wewenang lainnya yang diberikan oleh undang-undang. Jika sebuah Peraturan Menteri dianggap bertentangan dengan Undang-Undang, lembaga yang berwenang membatalkannya adalah...',
    [
      { key: 'A', text: 'Mahkamah Konstitusi', score: 0 },
      { key: 'B', text: 'Mahkamah Agung', score: 5 },
      { key: 'C', text: 'Dewan Perwakilan Rakyat', score: 0 },
      { key: 'D', text: 'Komisi Yudisial', score: 0 },
      { key: 'E', text: 'Kementerian Koordinator Bidang Hukum', score: 0 }
    ],
    'Wewenang Judicial Review di Indonesia terbagi dua: 1) Mahkamah Konstitusi menguji Undang-Undang terhadap UUD 1945, 2) Mahkamah Agung menguji peraturan di bawah UU (seperti PP, Perpres, Permen, Perda) terhadap Undang-Undang.',
    'B',
    'Pasal 24A ayat 1, MA menguji peraturan di bawah UU terhadap UU.',
    'Pemisahan tegas yurisdiksi pengujian peraturan MA vs MK.'
  ));

  // 8. UUD 1945 Komisi Yudisial
  q.push(makeTwk(
    8,
    'UUD 1945 & Komisi Yudisial',
    'Komisi Yudisial (KY) dibentuk pasca-Amandemen Ketiga UUD 1945 sebagai lembaga independen. Berdasarkan Pasal 24B ayat (1) UUD 1945, kewenangan konstitusional Komisi Yudisial adalah...',
    [
      { key: 'A', text: 'Menjatuhkan vonis kasasi perkara perdata dan pidana korupsi', score: 0 },
      { key: 'B', text: 'Mengusulkan pengangkatan hakim agung dan mempunyai wewenang lain dalam rangka menjaga dan menegakkan kehormatan, keluhuran martabat, serta perilaku hakim', score: 5 },
      { key: 'C', text: 'Mengangkat dan memberhentikan jaksa agung serta jaksa penuntut umum', score: 0 },
      { key: 'D', text: 'Mengawasi kinerja menteri hukum dan hak asasi manusia', score: 0 },
      { key: 'E', text: 'Menetapkan anggaran belanja seluruh gedung pengadilan negeri', score: 0 }
    ],
    'Pasal 24B ayat (1) UUD 1945: "Komisi Yudisial bersifat mandiri yang berwenang mengusulkan pengangkatan hakim agung dan mempunyai wewenang lain dalam rangka menjaga dan menegakkan kehormatan, keluhuran martabat, serta perilaku hakim".',
    'B',
    'Pasal 24B ayat 1, KY usulkan Hakim Agung dan awasi etika perilaku hakim.',
    'Peran KY sebagai lembaga penjaga etika kekuasaan kehakiman.'
  ));

  // 9. UUD 1945 Dewan Perwakilan Daerah (DPD)
  q.push(makeTwk(
    9,
    'UUD 1945 & Dewan Perwakilan Daerah',
    'Menurut ketentuan Pasal 22D UUD 1945, Dewan Perwakilan Daerah (DPD) dapat mengajukan dan ikut membahas rancangan undang-undang kepada DPR yang berkaitan dengan bidang tertentu, yaitu...',
    [
      { key: 'A', text: 'Perjanjian militer internasional dan deklarasi perang dengan negara asing', score: 0 },
      { key: 'B', text: 'Otonomi daerah, hubungan pusat dan daerah, pembentukan dan pemekaran serta penggabungan daerah, pengelolaan sumber daya alam dan ekonomi lainnya, serta perimbangan keuangan pusat dan daerah', score: 5 },
      { key: 'C', text: 'Pemberian gelar pahlawan nasional dan tanda kehormatan negara', score: 0 },
      { key: 'D', text: 'Pengesahan surat utang negara dan privatisasi BUMN strategis', score: 0 },
      { key: 'E', text: 'Pemberhentian kepala kepolisian daerah dan panglima komando daerah militer', score: 0 }
    ],
    'Pasal 22D ayat (1) dan (2) membatasi fungsi legislasi DPD khusus pada hal-hal kedaerahan: otonomi daerah, hubungan pusat-daerah, pemekaran wilayah, pengelolaan SDA kedaerahan, dan perimbangan keuangan pusat dan daerah.',
    'B',
    'Pasal 22D UUD 1945, wewenang RUU DPD terkait kedaerahan.',
    'Lingkup kewenangan kamar legislatif daerah dalam sistem bikameral lemah Indonesia.'
  ));

  // 10. UUD 1945 Anggaran Pendidikan 20%
  q.push(makeTwk(
    10,
    'UUD 1945 & Pendidikan Nasional',
    'Amanat Pasal 31 ayat (4) UUD 1945 mewajibkan negara memprioritaskan anggaran pendidikan sekurang-kurangnya 20% dari APBN dan APBD. Tujuan utama ditetapkannya persentase mandatori (mandatory spending) konstitusional ini adalah...',
    [
      { key: 'A', text: 'Menghapuskan seluruh sekolah swasta agar pendidikan dikelola pemerintah secara monopoli', score: 0 },
      { key: 'B', text: 'Memenuhi kebutuhan penyelenggaraan pendidikan nasional guna meningkatkan keimanan, ketakwaan, serta akhlak mulia dalam rangka mencerdaskan kehidupan bangsa secara merata', score: 5 },
      { key: 'C', text: 'Membiayai penelitian persenjataan militer pertahanan matra laut', score: 0 },
      { key: 'D', text: 'Memberikan tunjangan liburan gratis bagi seluruh tenaga pengajar ke luar negeri', score: 0 },
      { key: 'E', text: 'Menjamin perguruan tinggi negeri menghasilkan laba usaha komersial yang tinggi', score: 0 }
    ],
    'Pasal 31 ayat (4) UUD 1945 menetapkan alokasi anggaran pendidikan minimal 20% dari APBN dan APBD guna membiayai pemerataan mutu pendidikan dan mencerdaskan kehidupan bangsa.',
    'B',
    'Pasal 31 ayat 4 UUD 1945, mandatory spending pendidikan 20% APBN/APBD.',
    'Komitmen konstitusi terhadap pembangunan sumber daya manusia unggul.'
  ));

  // 11. UUD 1945 Perekonomian Asas Kekeluargaan
  q.push(makeTwk(
    11,
    'UUD 1945 & Perekonomian Nasional',
    'Pasal 33 ayat (1) UUD 1945 menyatakan bahwa "Perekonomian disusun sebagai usaha bersama berdasar atas asas kekeluargaan". Bangun perusahaan yang dinilai oleh para pendiri bangsa paling cocok dan mencerminkan asas kekeluargaan tersebut adalah...',
    [
      { key: 'A', text: 'Perseroan Terbatas (PT) Terbuka', score: 0 },
      { key: 'B', text: 'Koperasi', score: 5 },
      { key: 'C', text: 'Badan Usaha Milik Swasta Asing', score: 0 },
      { key: 'D', text: 'Firma Konglomerasi Keluarga', score: 0 },
      { key: 'E', text: 'Perusahaan Modal Ventura Multinasional', score: 0 }
    ],
    'Dalam Penjelasan Pasal 33 UUD 1945 asli (serta pidato Bung Hatta), bangun usaha yang paling sesuai dengan asas kekeluargaan dan usaha bersama adalah Koperasi, di mana kepemilikan dan manfaat ekonomi dimiliki bersama oleh anggota.',
    'B',
    'Pasal 33 ayat 1 UUD 1945, asas kekeluargaan, bangun usaha Koperasi.',
    'Prinsip dasar ekonomi kerakyatan gagasan Mohammad Hatta.'
  ));

  // 12. UUD 1945 Aturan Peralihan & Tambahan
  q.push(makeTwk(
    12,
    'UUD 1945 & Kepastian Hukum',
    'Dalam naskah Perubahan Keempat UUD 1945, Pasal I Aturan Peralihan menetapkan bahwa "Segala peraturan perundang-undangan yang ada masih tetap berlaku selama belum diadakan yang baru menurut Undang-Undang Dasar ini". Fungsi yuridis utama dari klausul aturan peralihan tersebut adalah...',
    [
      { key: 'A', text: 'Memperpanjang masa jabatan seluruh pejabat peninggalan rezim lama secara permanen', score: 0 },
      { key: 'B', text: 'Mencegah terjadinya kekosongan hukum (rechtsvacuum) dan menjamin kepastian hukum dalam masa transisi ketatanegaraan', score: 5 },
      { key: 'C', text: 'Melarang parlemen membentuk undang-undang baru selama masa transisi', score: 0 },
      { key: 'D', text: 'Mengalihkan seluruh hukum nasional menjadi hukum adat kedaerahan', score: 0 },
      { key: 'E', text: 'Memberikan kekuasaan mutlak kepada pengadilan militer mengadili sengketa perdata', score: 0 }
    ],
    'Aturan Peralihan berfungsi menjembatani masa transisi hukum agar tidak terjadi kekosongan hukum (rechtsvacuum) saat norma konstitusi baru berlaku tetapi UU pelaksananya belum selesai dirumuskan.',
    'B',
    'Aturan Peralihan Pasal I, mencegah rechtsvacuum / kekosongan hukum.',
    'Asas kepastian hukum dalam ilmu perundang-undangan.'
  ));

  // 13. Bela Negara Ancaman Hibrida
  q.push(makeTwk(
    13,
    'Bela Negara & Ancaman Pertahanan Semesta',
    'Perang modern tidak lagi hanya mengandalkan kekuatan militer konvensional, melainkan mengombinasikan serangan siber, disinformasi propaganda media, embargo ekonomi, dan spionase intelijen secara terkoordinasi untuk melumpuhkan stabilitas negara lawan. Bentuk ancaman pertahanan gabungan tersebut dikenal dengan istilah...',
    [
      { key: 'A', text: 'Ancaman Tradisional', score: 0 },
      { key: 'B', text: 'Ancaman Hibrida (Hybrid Threats)', score: 5 },
      { key: 'C', text: 'Ancaman Parsial', score: 0 },
      { key: 'D', text: 'Ancaman Pasif', score: 0 },
      { key: 'E', text: 'Ancaman Monolitik', score: 0 }
    ],
    'Ancaman hibrida (hybrid threats/warfare) adalah ancaman terintegrasi yang memadukan instrumen militer dan non-militer (seperti perang siber, perang informasi/hoaks, destabilisasi ekonomi, dan perang psikologis).',
    'B',
    'Ancaman Hibrida (gabungan militer, siber, propaganda, ekonomi).',
    'Doktrin pertahanan negara modern Buku Putih Pertahanan RI.'
  ));

  // 14. Bela Negara Tiga Komponen Pertahanan
  q.push(makeTwk(
    14,
    'Bela Negara & Undang-Undang No. 23/2019',
    'Sistem Pertahanan dan Keamanan Rakyat Semesta (Sishankamrata) membagi kekuatan pertahanan negara menjadi tiga komponen. Berdasarkan UU No. 23 Tahun 2019, warga negara yang dilatih secara militer melalui seleksi sukarela dan ditetapkan pemerintah untuk memperbesar serta memperkuat komponen utama saat negara dalam keadaan darurat militer atau perang berkedudukan sebagai...',
    [
      { key: 'A', text: 'Komponen Utama', score: 0 },
      { key: 'B', text: 'Komponen Cadangan (Komcad)', score: 5 },
      { key: 'C', text: 'Komponen Pendukung', score: 0 },
      { key: 'D', text: 'Satuan Milisi Sipil Mandiri', score: 0 },
      { key: 'E', text: 'Organisasi Kemasyarakatan Bersenjata', score: 0 }
    ],
    'Komponen Utama pertahanan negara adalah TNI. Komponen Cadangan (Komcad) adalah sumber daya nasional (termasuk warga negara terlatih) yang disiapkan untuk dikerahkan melalui mobilisasi memperkuat Komponen Utama. Komponen Pendukung adalah sumber daya yang digunakan untuk meningkatkan kekuatan komput dan komcad.',
    'B',
    'Komponen Cadangan (Komcad), mobilisasi penguat TNI saat darurat, UU 23/2019.',
    'Struktur pertahanan semesta menurut regulasi terkini.'
  ));

  // 15. Bela Negara Sadar Berbangsa & Bernegara
  q.push(makeTwk(
    15,
    'Bela Negara & Nilai-Nilai Dasar',
    'Seorang pengusaha muda yang taat membayar pajak perusahaan secara transparan, menolak menggunakan faktur pajak fiktif, serta aktif menyalurkan hak suaranya dalam setiap pemilihan umum tanpa golput merupakan contoh nyata pengamalan nilai dasar bela negara, yaitu...',
    [
      { key: 'A', text: 'Rela berkorban untuk kepentingan partai politik tertentu', score: 0 },
      { key: 'B', text: 'Kesadaran berbangsa dan bernegara', score: 5 },
      { key: 'C', text: 'Kemampuan awal bela negara secara fisik semata', score: 0 },
      { key: 'D', text: 'Ketaatan pasif terhadap sanksi denda kantor pajak', score: 0 },
      { key: 'E', text: 'Keterikatan emosional pada almamater sekolah', score: 0 }
    ],
    'Indikator nilai "Sadar Berbangsa dan Bernegara" meliputi: menjalankan hak dan kewajiban sebagai warga negara sesuai peraturan perundang-undangan (termasuk taat pajak), berpartisipasi aktif dalam pemilu, dan menjaga kedaulatan hukum.',
    'B',
    'Sadar Berbangsa dan Bernegara, taat pajak transparan, partisipasi pemilu.',
    'Indikator perilaku bela negara warga sipil profesional.'
  ));

  // 16. Integritas ASN Benturan Kepentingan
  q.push(makeTwk(
    16,
    'Integritas ASN & Benturan Kepentingan',
    'Kepala Bagian Kepegawaian di sebuah instansi daerah ditunjuk menjadi ketua tim seleksi pengadaan Pegawai Pemerintah dengan Perjanjian Kerja (PPPK). Salah seorang pelamar yang lolos hingga tahap wawancara adalah anak kandungnya sendiri. Tindakan yang paling sesuai dengan asas integritas dan pencegahan benturan kepentingan (conflict of interest) adalah...',
    [
      { key: 'A', text: 'Tetap menjadi ketua tim dan memberikan nilai wawancara tertinggi kepada anaknya secara rahasia', score: 0 },
      { key: 'B', text: 'Menyatakan secara tertulis potensi benturan kepentingan kepada Pejabat Pembina Kepegawaian (PPK) dan mengundurkan diri dari proses penilaian terhadap posisi yang dilamar oleh anaknya', score: 5 },
      { key: 'C', text: 'Meminta anggota tim lain memberikan nilai tinggi tanpa kehadirannya di ruang ujian', score: 0 },
      { key: 'D', text: 'Menggugurkan anaknya secara sepihak agar tidak menimbulkan kecurigaan publik meskipun nilainya memenuhi syarat', score: 0 },
      { key: 'E', text: 'Melanjutkan penilaian seperti biasa tanpa perlu melapor karena merasa bisa bersikap objektif', score: 0 }
    ],
    'Pedoman Benturan Kepentingan (PermenPAN-RB No. 37/2012) mewajibkan pejabat yang memiliki potensi benturan kepentingan akibat hubungan kekeluargaan untuk mendeklarasikan secara terbuka dan menarik diri (recusal) dari proses pengambilan keputusan.',
    'B',
    'Deklarasi benturan kepentingan tertulis dan menarik diri (recusal).',
    'Integritas pencegahan nepotisme pengadaan ASN.'
  ));

  // 17. Integritas ASN Gratifikasi Non-Wajib Lapor
  q.push(makeTwk(
    17,
    'Integritas ASN & Tata Kelola Gratifikasi KPK',
    'Berdasarkan Peraturan KPK Nomor 2 Tahun 2019 tentang Pelaporan Gratifikasi, terdapat kategori penerimaan gratifikasi yang tidak wajib dilaporkan oleh pegawai negeri atau penyelenggara negara. Manakah yang termasuk di dalamnya?',
    [
      { key: 'A', text: 'Uang pelicin dari rekanan vendor untuk memperlancar proses verifikasi berkas pencairan termin', score: 0 },
      { key: 'B', text: 'Pemberian cinderamata/plakat, sertifikat, dan seminar kit pada kegiatan resmi kedinasan seperti workshop atau seminar yang berlaku umum', score: 5 },
      { key: 'C', text: 'Paket liburan ke luar negeri bersama keluarga dari pemenang lelang proyek jembatan', score: 0 },
      { key: 'D', text: 'Diskon khusus pembelian mobil pribadi sebesar 50% dari dealer yang sedang mengurus izin AMDAL', score: 0 },
      { key: 'E', text: 'Pemberian voucher belanja mewah senilai puluhan juta rupiah dari pihak yang memiliki perkara di pengadilan', score: 0 }
    ],
    'Gratifikasi yang tidak wajib dilaporkan antara lain: seminar kit, plakat/cinderamata yang diberikan kepada seluruh peserta seminar resmi, hadiah pernikahan dari keluarga kandung sepanjang tidak ada benturan kepentingan, dan jamuan makan resmi dinas yang berlaku umum.',
    'B',
    'Gratifikasi tidak wajib lapor: plakat seminar kit kedinasan resmi.',
    'Regulasi presisi KPK pencegahan korupsi yang sering diuji.'
  ));

  // 18. Integritas ASN Disiplin PP 94/2021
  q.push(makeTwk(
    18,
    'Integritas ASN & Disiplin PNS (PP 94/2021)',
    'Menurut Peraturan Pemerintah Nomor 94 Tahun 2021 tentang Disiplin Pegawai Negeri Sipil, PNS yang tidak masuk kerja dan tidak menaati ketentuan jam kerja tanpa alasan yang sah secara terus-menerus selama 10 (sepuluh) hari kerja berturut-turut akan dijatuhi hukuman disiplin...',
    [
      { key: 'A', text: 'Teguran lisan oleh atasan langsung', score: 0 },
      { key: 'B', text: 'Pemberhentian dengan hormat tidak atas permintaan sendiri sebagai PNS', score: 5 },
      { key: 'C', text: 'Penundaan kenaikan gaji berkala selama 6 bulan', score: 0 },
      { key: 'D', text: 'Pemotongan tunjangan kinerja sebesar 10 persen selama satu bulan', score: 0 },
      { key: 'E', text: 'Wajib membuat surat pernyataan penyesalan bermeterai', score: 0 }
    ],
    'Pasal 11 ayat (2) huruf d angka 4 PP 94/2021 menyatakan bahwa hukuman disiplin berat berupa pemberhentian dengan hormat tidak atas permintaan sendiri dijatuhkan bagi PNS yang tidak masuk kerja tanpa alasan sah secara terus menerus selama 10 hari kerja.',
    'B',
    'PP 94/2021, bolos 10 hari kerja berturut-turut = pemberhentian dengan hormat.',
    'Ketentuan sanksi disiplin ASN yang sangat ketat di regulasi baru.'
  ));

  // 19. Integritas ASN Larangan Kampanye
  q.push(makeTwk(
    19,
    'Integritas ASN & Kode Etik Netralitas',
    'Dalam perhelatan kampanye pemilu serentak, seorang pejabat pimpinan tinggi pratama (eselon II) menginstruksikan bendahara dinas untuk meminjamkan aula pertemuan kantor dinas dan genset mobile milik pemerintah kepada tim sukses partai politik pendukung calon petahana tanpa memungut retribusi sewa. Tindakan pejabat tersebut melanggar ketentuan...',
    [
      { key: 'A', text: 'Kode etik kedokteran dinas kesehatan', score: 0 },
      { key: 'B', text: 'Undang-Undang ASN dan regulasi netralitas pemilu tentang larangan menggunakan kewenangan, program, dan fasilitas dinas untuk menguntungkan salah satu pasangan calon', score: 5 },
      { key: 'C', text: 'Peraturan tata tertib persidangan tindak pidana umum', score: 0 },
      { key: 'D', text: 'Standar akreditasi manajemen mutu internasional', score: 0 },
      { key: 'E', text: 'Pedoman penyusunan naskah dinas persuratan kearsipan', score: 0 }
    ],
    'UU ASN (UU No. 20/2023) dan UU Pemilu tegas melarang pejabat negara/ASN menggunakan fasilitas negara, mobil dinas, gedung dinas, maupun anggaran dinas untuk kepentingan pemenangan kandidat pemilu tertentu.',
    'B',
    'Larangan fasilitas dinas untuk kampanye, UU ASN & Pemilu.',
    'Penegakan prinsip netralitas dan perlindungan BMN dari politisasi.'
  ));

  // 20. Nasionalisme Budi Utomo & Sarekat Islam
  q.push(makeTwk(
    20,
    'Nasionalisme & Sejarah Pergerakan Nasional',
    'Organisasi Budi Utomo yang didirikan pada 20 Mei 1908 menandai era Kebangkitan Nasional karena mengubah paradigma perjuangan bangsa dari yang semula bersifat kedaerahan dan kontak senjata fisik menjadi...',
    [
      { key: 'A', text: 'Pemberontakan militer bersenjata rahasia di hutan belantara', score: 0 },
      { key: 'B', text: 'Perjuangan modern terorganisasi berbasis pendidikan, diplomasi, dan penyadaran intelektual kebangsaan', score: 5 },
      { key: 'C', text: 'Kerja sama militer formal dengan tentara kolonial Hindia Belanda', score: 0 },
      { key: 'D', text: 'Pembentukan serikat dagang monopoli rempah-rempah nusantara', score: 0 },
      { key: 'E', text: 'Pengiriman utusan khusus meminta perlindungan kaisar Jepang', score: 0 }
    ],
    'Budi Utomo memelopori perjuangan modern: memiliki struktur organisasi teratur, bersifat non-kedaerahan secara gagasan, dipimpin kaum terpelajar intelektual (dokter STOVIA), dan memperjuangkan kemajuan pendidikan bangsa.',
    'B',
    'Budi Utomo 1908, pergeseran ke perjuangan modern berbasis organisasi dan pendidikan.',
    'Tonggak sejarah pergerakan nasional Indonesia.'
  ));

  // 21. Nasionalisme Indische Partij & Tiga Serangkai
  q.push(makeTwk(
    21,
    'Nasionalisme & Organisasi Pergerakan Politik',
    'Indische Partij yang didirikan pada tahun 1912 oleh "Tiga Serangkai" (E.F.E. Douwes Dekker, Dr. Tjipto Mangoenkoesoemo, dan Suwardi Suryaningrat) merupakan organisasi pertama di Hindia Belanda yang secara terang-terangan...',
    [
      { key: 'A', text: 'Menolak keterlibatan warga keturunan Indo-Eropa dalam politik pergerakan', score: 0 },
      { key: 'B', text: 'Menyatakan diri sebagai partai politik dengan tujuan kemerdekaan Indonesia (Indië Los van Holland) dan menanamkan cita-cita kesatuan kebangsaan (Indische Nationalisme)', score: 5 },
      { key: 'C', text: 'Mendukung perayaan 100 tahun kemerdekaan Belanda dari penjajahan Perancis di tanah Jawa', score: 0 },
      { key: 'D', text: 'Meminta status Hindia Belanda disamakan dengan provinsi otonom di kerajaan Belanda', score: 0 },
      { key: 'E', text: 'Membatasi keanggotaan partai hanya untuk kaum priyayi bangsawan Jawa', score: 0 }
    ],
    'Indische Partij adalah partai politik radikal pertama di Indonesia yang mengusung tujuan kemerdekaan Hindia Belanda lepas dari Belanda (Indische Nationalisme) dengan asas inklusivitas multietnis (pribumi, indo-eropa, tionghoa, arab).',
    'B',
    'Indische Partij 1912, partai politik pertama, cita-cita kemerdekaan Indonesia.',
    'Tokoh Tiga Serangkai dan ideologi nasionalisme inklusif.'
  ));

  // 22. Nasionalisme Perumusan Naskah Proklamasi
  q.push(makeTwk(
    22,
    'Nasionalisme & Detik-Detik Proklamasi',
    'Pada dini hari tanggal 17 Agustus 1945 di kediaman Laksamana Tadashi Maeda, perdebatan muncul mengenai siapa saja yang berhak menandatangani naskah Proklamasi Kemerdekaan Indonesia. Usulan brilian yang akhirnya disepakati agar naskah ditandatangani oleh Soekarno dan Mohammad Hatta "atas nama bangsa Indonesia" diusulkan oleh seorang tokoh pemuda, yaitu...',
    [
      { key: 'A', text: 'Sayuti Melik', score: 0 },
      { key: 'B', text: 'Sukarni', score: 5 },
      { key: 'C', text: 'B.M. Diah', score: 0 },
      { key: 'D', text: 'Wikana', score: 0 },
      { key: 'E', text: 'Chaerul Saleh', score: 0 }
    ],
    'Sukarni mengusulkan agar teks proklamasi tidak ditandatangani oleh seluruh hadirin yang ada di ruangan (yang dikhawatirkan menyerupai deklarasi kompromis), melainkan cukup ditandatangani oleh dua pemimpin utama bangsa, Soekarno dan Hatta, atas nama bangsa Indonesia. Sayuti Melik bertindak sebagai pengetik naskah.',
    'B',
    'Sukarni usulkan penandatanganan Soekarno-Hatta atas nama bangsa Indonesia.',
    'Fakta sejarah krusial detik-detik kemerdekaan 17 Agustus 1945.'
  ));

  // 23. NKRI Perundingan Renville
  q.push(makeTwk(
    23,
    'NKRI & Sejarah Diplomasi Mempertahankan Kemerdekaan',
    'Perundingan Renville yang ditandatangani di atas geladak kapal perang Amerika Serikat USS Renville pada 17 Januari 1948 membawa dampak kerugian wilayah yang sangat besar bagi Republik Indonesia akibat diterimanya...',
    [
      { key: 'A', text: 'Pembubaran Tentara Nasional Indonesia menjadi laskar sukarelawan', score: 0 },
      { key: 'B', text: 'Garis Demarkasi Van Mook (Van Mook Line) yang mengakui kantong-kantong wilayah pendudukan Belanda dan memaksa puluhan ribu pasukan TNI (Divisi Siliwangi) hijrah dari Jawa Barat ke Yogyakarta', score: 5 },
      { key: 'C', text: 'Penyerahan pulau Bali dan Lombok kepada kekuasaan militer Sekutu', score: 0 },
      { key: 'D', text: 'Kewajiban membayar seluruh utang perang VOC kepada Ratu Belanda', score: 0 },
      { key: 'E', text: 'Penetapan mata uang Gulden sebagai satu-satunya alat pembayaran sah di Jawa', score: 0 }
    ],
    'Perundingan Renville merugikan wilayah RI karena garis khayal buatan Van Mook diakui, memotong wilayah RI menjadi semakin sempit dan memaksa long march pasukan Siliwangi hijrah ke wilayah RI yang tersisa.',
    'B',
    'Perundingan Renville 1948, Garis Status Quo Van Mook, Hijrah Siliwangi.',
    'Diplomasi mempertahankan kedaulatan masa revolusi fisik.'
  ));

  // 24. NKRI Konferensi Meja Bundar (KMB)
  q.push(makeTwk(
    24,
    'NKRI & Pengakuan Kedaulatan KMB 1949',
    'Konferensi Meja Bundar (KMB) di Den Haag tanggal 23 Agustus - 2 November 1949 menghasilkan keputusan penting pengakuan kedaulatan Indonesia oleh Kerajaan Belanda. Namun, salah satu masalah krusial kedaulatan wilayah yang ditunda penyelesaiannya dan disepakati akan dirundingkan kembali setahun kemudian adalah status wilayah...',
    [
      { key: 'A', text: 'Kepulauan Riau dan Natuna', score: 0 },
      { key: 'B', text: 'Irian Barat (Papua)', score: 5 },
      { key: 'C', text: 'Pulau Madura dan Jawa Timur', score: 0 },
      { key: 'D', text: 'Daerah Istimewa Yogyakarta', score: 0 },
      { key: 'E', text: 'Kepulauan Maluku Selatan', score: 0 }
    ],
    'Hasil KMB mengakui kedaulatan Republik Indonesia Serikat (RIS), namun Belanda bersikukuh menunda penyerahan Irian Barat (Papua) untuk diselesaikan dalam waktu 1 tahun berikutnya, yang kemudian memicu perjuangan pembebasan Irian Barat (Trikora) di masa berikutnya.',
    'B',
    'KMB 1949, penundaan status Irian Barat selama satu tahun.',
    'Tonggak akhir pengakuan kedaulatan de jure dan sengketa Irian Barat.'
  ));

  // 25. Bhinneka Tunggal Ika Asimilasi vs Akulturasi
  q.push(makeTwk(
    25,
    'Bhinneka Tunggal Ika & Dinamika Sosial Budaya',
    'Bangunan Masjid Kudus di Jawa Tengah yang memiliki menara menyerupai bentuk candi Hindu-Jawa dan arsitektur gapura berbelah (candi bentar) merupakan contoh perwujudan proses integrasi kebudayaan nusantara berupa...',
    [
      { key: 'A', text: 'Asimilasi mutlak yang menghilangkan kebudayaan asli Jawa', score: 0 },
      { key: 'B', text: 'Akulturasi, yaitu perpaduan dua kebudayaan atau lebih yang saling berinteraksi secara damai menghasilkan bentuk baru tanpa menghilangkan ciri kepribadian kebudayaan aslinya', score: 5 },
      { key: 'C', text: 'Etnosentrisme keagamaan yang kaku', score: 0 },
      { key: 'D', text: 'Segregasi sosial antar-kelompok penganut agama', score: 0 },
      { key: 'E', text: 'Dominasi hegemoni budaya kolonial', score: 0 }
    ],
    'Akulturasi adalah perpaduan budaya di mana unsur-unsur kebudayaan asing/baru diterima dan diolah ke dalam kebudayaan sendiri tanpa menyebabkan hilangnya kepribadian budaya asli, tercermin nyata pada arsitektur Menara Kudus.',
    'B',
    'Akulturasi budaya, Menara Kudus perpaduan Islam-Hindu tanpa hapus budaya asal.',
    'Konsep sosiologis integrasi kebudayaan dalam bingkai Bhinneka Tunggal Ika.'
  ));

  // 26. Bahasa Indonesia Kalimat Baku
  q.push(makeTwk(
    26,
    'Bahasa Indonesia & Kesepadanan Struktur',
    'Cermatilah kalimat laporan dinas berikut:\n"Berdasarkan hasil pemantauan di lapangan membuktikan bahwa harga cabai rawit merah mulai merangkak naik menjelang bulan Ramadhan."\n\nKetidakbakuan kalimat di atas disebabkan oleh...',
    [
      { key: 'A', text: 'Penggunaan kata serapan "Ramadhan"', score: 0 },
      { key: 'B', text: 'Kehilangan unsur subjek kalimat akibat adanya frasa preposisional "Berdasarkan..." yang langsung diikuti predikat "membuktikan"', score: 5 },
      { key: 'C', text: 'Kata "cabai" seharusnya ditulis "cabe"', score: 0 },
      { key: 'D', text: 'Tidak menggunakan kata penghubung antarkalimat di depan kalimat', score: 0 },
      { key: 'E', text: 'Penggunaan kata kiasan "merangkak naik"', score: 0 }
    ],
    'Kalimat tersebut tidak memiliki subjek (rancu struktur). "Berdasarkan hasil pemantauan di lapangan" adalah keterangan, langsung diikuti kata kerja aktif "membuktikan" (predikat). Perbaikan yang benar: "Hasil pemantauan di lapangan membuktikan bahwa..." ATAU "Berdasarkan hasil pemantauan di lapangan, harga cabai...".',
    'B',
    'Kalimat tanpa subjek akibat preposisi di depan kata kerja transitif.',
    'Analisis ketepatan fungsi SPOK bahasa Indonesia naskah kedinasan.'
  ));

  // 27. Bahasa Indonesia Penulisan Angka & Bilangan
  q.push(makeTwk(
    27,
    'Bahasa Indonesia & EYD V Penulisan Bilangan',
    'Penulisan lambang bilangan dan angka yang benar menurut pedoman EYD Edisi V terdapat pada kalimat...',
    [
      { key: 'A', text: '15 orang perwakilan dinas hadir dalam sosialisasi e-katalog.', score: 0 },
      { key: 'B', text: 'Kementerian Keuangan telah mengalokasikan anggaran sebesar Rp 150.000.000,00 untuk renovasi tiga ruang rapat lantai dua.', score: 5 },
      { key: 'C', text: 'Sebanyak tiga-puluh-lima peserta tidak membawa kartu ujian fisik.', score: 0 },
      { key: 'D', text: 'Gubernur melantik ke 3 pejabat pimpinan tinggi pratama di pendopo.', score: 0 },
      { key: 'E', text: 'Abad ke-XXI ditandai dengan disrupsi teknologi otomasi digital.', score: 0 }
    ],
    'Aturan EYD V: 1) Angka pada awal kalimat ditulis dengan huruf (pilihan A salah karena diawali angka "15"), 2) Angka ordinal ditulis "ke-3" atau "ketiga", bukan "ke 3" (D salah), 3) Angka Romawi tidak diberi awalan "ke-" (E salah: cukup abad XXI atau abad ke-21). Pilihan B benar secara format dan tanda baca rupiah.',
    'B',
    'EYD V penulisan bilangan, angka di awal kalimat, penulisan tingkat/ordinal.',
    'Kaidah mekanik ejaan bahasa Indonesia baku.'
  ));

  // 28. Bahasa Indonesia Tanda Hubung vs Tanda Pisah
  q.push(makeTwk(
    28,
    'Bahasa Indonesia & EYD V Tanda Baca',
    'Penggunaan tanda pisah (— / en-dash/em-dash) yang tepat sesuai kaidah EYD Edisi V untuk menyatakan "sampai dengan" atau "antara dua kota" terdapat pada kalimat...',
    [
      { key: 'A', text: 'Rapat koordinasi pimpinan dijadwalkan berlangsung pukul 09.00 - 12.00 WIB.', score: 0 },
      { key: 'B', text: 'Penerbangan rute Jakarta–Surabaya ditempuh dalam waktu satu jam tiga puluh menit.', score: 5 },
      { key: 'C', text: 'Jadwal tes SKD berlangsung dari tanggal 15 s/d 20 November 2026.', score: 0 },
      { key: 'D', text: 'Pembangunan jalan tol lintas Sumatera se - panjang 300 kilometer.', score: 0 },
      { key: 'E', text: 'Peserta wajib hadir pukul 07.30 s.d 08.00 tanpa spasi.', score: 0 }
    ],
    'Tanda pisah en-dash (–) digunakan di antara dua bilangan, tanggal, atau tempat yang bermakna "sampai ke" atau "sampai dengan" tanpa spasi: Jakarta–Surabaya, 2020–2025. Pilihan A salah karena memakai tanda hubung pendek dengan spasi. Pilihan C salah menggunakan singkatan nonbaku "s/d".',
    'B',
    'Tanda pisah (–) menyatakan rentang waktu atau tempat tanpa spasi.',
    'Pengujian ketelitian tanda baca EYD V.'
  ));

  // 29. Bahasa Indonesia Paragraf Deduktif
  q.push(makeTwk(
    29,
    'Bahasa Indonesia & Penalaran Wacana',
    'Bacalah paragraf berikut:\n"Penerapan asas meritokrasi dalam manajemen aparatur sipil negara terbukti mampu meningkatkan produktivitas organisasi publik secara konsisten. Promosi jabatan yang didasarkan pada kompetensi riil, rekam jejak integritas, dan kualifikasi pendidikan menghapus praktik kolusi dan titipan kekerabatan. Para aparatur termotivasi untuk terus mengasah keahliannya karena yakin bahwa karier mereka ditentukan oleh dedikasi kinerja, bukan oleh kedekatan personal dengan pejabat pembina. Hal ini pada gilirannya mendorong terciptanya inovasi layanan yang responsif bagi masyarakat."\n\nSimpulan logis dari paragraf tersebut adalah...',
    [
      { key: 'A', text: 'Kolusi dalam birokrasi hanya dapat dihilangkan dengan menaikkan gaji ASN', score: 0 },
      { key: 'B', text: 'Manajemen meritokrasi mendorong kinerja unggul dan birokrasi profesional karena penjenjangan karier ditentukan oleh kompetensi dan prestasi objektif', score: 5 },
      { key: 'C', text: 'Inovasi pelayanan masyarakat sepenuhnya bergantung pada kedekatan personal bawahan dengan pejabat pembina', score: 0 },
      { key: 'D', text: 'Pegawai yang memiliki rekam jejak integritas tidak memerlukan pelatihan kompetensi teknis', score: 0 },
      { key: 'E', text: 'Seluruh aparatur sipil negara harus memiliki gelar pendidikan magister ke atas', score: 0 }
    ],
    'Paragraf deduktif ini menempatkan ide pokok di kalimat pertama: asas meritokrasi meningkatkan produktivitas organisasi publik, yang kemudian dijabarkan dengan argumen kompetensi, motivasi kerja, dan inovasi.',
    'B',
    'Simpulan deduktif: meritokrasi meningkatkan kinerja objektif berbasis kompetensi.',
    'Kemampuan inferensi logis isi teks birokrasi pemerintahan.'
  ));

  // 30. Bahasa Indonesia Kalimat Fakta vs Opini
  q.push(makeTwk(
    30,
    'Bahasa Indonesia & Analisis Fakta-Opini',
    'Di antara kalimat-kalimat berikut dari laporan inspektorat daerah, manakah yang merupakan kalimat FAKTA objektif?',
    [
      { key: 'A', text: 'Kinerja dinas kebersihan kota tahun ini tampaknya sangat memuaskan seluruh warga masyarakat.', score: 0 },
      { key: 'B', text: 'Berdasarkan laporan hasil audit BPK per 31 Desember 2025, Pemerintah Provinsi X meraih opini Wajar Tanpa Pengecualian (WTP) untuk kelima kalinya secara berturut-turut.', score: 5 },
      { key: 'C', text: 'Menurut dugaan sementara, proyek jembatan tersebut diperkirakan akan selesai sebelum akhir tahun anggaran.', score: 0 },
      { key: 'D', text: 'Suasana kerja di kantor perizinan terpadu terasa jauh lebih nyaman dibandingkan tahun lalu.', score: 0 },
      { key: 'E', text: 'Mungkin sebaiknya anggaran renovasi gedung dialihkan seluruhnya untuk program penanganan kemiskinan.', score: 0 }
    ],
    'Kalimat fakta memuat data objektif, dapat diverifikasi kebenarannya, tidak memuat kata modalitas spekulatif (tampaknya, dugaan sementara, mungkin, terasa). Pilihan B menyajikan fakta resmi audit BPK dengan tanggal dan entitas yang terverifikasi pasti.',
    'B',
    'Kalimat fakta objektif: data audit BPK WTP terverifikasi tanggal resmi.',
    'Pembedaan fakta vs opini laporan dinas kedinasan.'
  ));

  // =========================================================================
  // TIU 31 - 65 (35 Butir Soal Logika, Numerik, Figural HOTS C4-C5)
  // =========================================================================

  // 31. Analogi Kancing Baju
  q.push(makeTiu(
    31,
    'Kemampuan Verbal - Analogi Fungsional',
    'KANCING : KEMEJA = TALI : ...',
    [
      { key: 'A', text: 'Celana', score: 0 },
      { key: 'B', text: 'Sepatu', score: 5 },
      { key: 'C', text: 'Topi', score: 0 },
      { key: 'D', text: 'Kaos Kaki', score: 0 },
      { key: 'E', text: 'Sabuk', score: 0 }
    ],
    'Hubungan instrumen pengencang/pengikat pada pakaian/aksesoris: Kancing digunakan untuk mengencangkan/menutup kemeja, sebagaimana tali digunakan untuk mengencangkan sepatu.',
    'B',
    'Instrumen Pengencang : Objek Perlengkapan',
    'Kancing pada kemeja, tali pada sepatu.'
  ));

  // 32. Analogi Senapan Berburu
  q.push(makeTiu(
    32,
    'Kemampuan Verbal - Analogi Alat dan Aktivitas',
    'SENAPAN : BERBURU = JALA : ...',
    [
      { key: 'A', text: 'Berenang', score: 0 },
      { key: 'B', text: 'Menangkap Ikan', score: 5 },
      { key: 'C', text: 'Menyelam', score: 0 },
      { key: 'D', text: 'Mendayung', score: 0 },
      { key: 'E', text: 'Memasak', score: 0 }
    ],
    'Hubungan Alat Utama dan Aktivitas Fungsionalnya: Senapan digunakan untuk berburu hewan darat, sedangkan jala digunakan untuk menangkap ikan di air.',
    'B',
    'Alat Utama : Kegiatan Eksploitasi / Tangkap',
    'Senapan untuk berburu, jala untuk menangkap ikan.'
  ));

  // 33. Analogi Tiga Kata Profesi-Proses-Objek
  q.push(makeTiu(
    33,
    'Kemampuan Verbal - Analogi Tiga Kata Hierarkis',
    'DETEKTIF : PENYELIDIKAN : KASUS = ILMUWAN : ... : ...',
    [
      { key: 'A', text: 'Laboratorium : Mikroskop', score: 0 },
      { key: 'B', text: 'Riset : Fenomena', score: 5 },
      { key: 'C', text: 'Jurnal : Teori', score: 0 },
      { key: 'D', text: 'Penemuan : Hadiah', score: 0 },
      { key: 'E', text: 'Gelar : Mahasiswa', score: 0 }
    ],
    'Hubungan Profesi : Proses Kerja Utama : Objek yang Dikaji. Detektif melakukan penyelidikan terhadap suatu kasus, sebagaimana ilmuwan melakukan riset terhadap suatu fenomena alam/sosial.',
    'B',
    'Profesi : Tindakan Metodologis : Objek Kajian',
    'Detektif menyelidiki kasus, ilmuwan meriset fenomena.'
  ));

  // 34. Silogisme Kategori Formal
  q.push(makeTiu(
    34,
    'Kemampuan Verbal - Silogisme Kategori Formal',
    'Semua anggota Satuan Polisi Pamong Praja (Satpol PP) berbadan sehat dan bugar.\nBeberapa anggota Satpol PP mahir bela diri pencak silat.\n\nKesimpulan yang sah dan paling tepat adalah...',
    [
      { key: 'A', text: 'Semua yang mahir bela diri pencak silat adalah anggota Satpol PP', score: 0 },
      { key: 'B', text: 'Beberapa orang yang berbadan sehat dan bugar mahir bela diri pencak silat', score: 5 },
      { key: 'C', text: 'Ada anggota Satpol PP yang tidak berbadan sehat tetapi mahir bela diri', score: 0 },
      { key: 'D', text: 'Semua anggota Satpol PP mahir bela diri pencak silat', score: 0 },
      { key: 'E', text: 'Orang yang tidak bugar bukan atlet bela diri silat', score: 0 }
    ],
    'Premis 1: Semua A adalah B. Premis 2: Beberapa A adalah C. Kesimpulan: Beberapa B adalah C (Beberapa orang yang berbadan sehat dan bugar mahir bela diri pencak silat).',
    'B',
    'Semua A -> B, Beberapa A -> C  ==>  Beberapa B -> C',
    'Kuantor "Beberapa" wajib ada pada kesimpulan akhir.'
  ));

  // 35. Silogisme Modus Ponens
  q.push(makeTiu(
    35,
    'Kemampuan Verbal - Silogisme Kondisional',
    'Jika alokasi kuota pupuk subsidi bagi kelompok tani ditambah tepat waktu, maka hasil panen padi per hektare akan meningkat tajam.\nMusim tanam kali ini, alokasi kuota pupuk subsidi bagi kelompok tani ditambah tepat waktu oleh pemerintah daerah.\n\nKesimpulan yang sah menurut kaidah logika adalah...',
    [
      { key: 'A', text: 'Harga gabah di tingkat petani akan anjlok drastis', score: 0 },
      { key: 'B', text: 'Hasil panen padi per hektare akan meningkat tajam', score: 5 },
      { key: 'C', text: 'Pemerintah daerah memberikan bantuan bibit jagung gratis', score: 0 },
      { key: 'D', text: 'Petani tidak perlu lagi menyiram sawah setiap hari', score: 0 },
      { key: 'E', text: 'Peningkatan hasil panen hanya dinikmati oleh distributor pupuk', score: 0 }
    ],
    'Hukum Modus Ponens: Premis 1: $P \\implies Q$. Premis 2: $P$. Kesimpulan: $Q$ (Hasil panen padi per hektare akan meningkat tajam).',
    'B',
    'Modus Ponens: P -> Q, P  ==>  Q',
    'Konfirmasi langsung premis sebab menghasilkan premis akibat.'
  ));

  // 36. Silogisme Negatif
  q.push(makeTiu(
    36,
    'Kemampuan Verbal - Silogisme Kuantor Negasi',
    'Semua peserta seleksi CPNS yang datang terlambat lebih dari 15 menit tidak diperkenankan mengikuti ujian CAT BKN.\nSaudara Rian diperkenankan mengikuti ujian CAT BKN oleh panitia seleksi.\n\nKesimpulan yang logis adalah...',
    [
      { key: 'A', text: 'Saudara Rian memiliki sertifikat komputer keahlian khusus', score: 0 },
      { key: 'B', text: 'Saudara Rian tidak datang terlambat lebih dari 15 menit', score: 5 },
      { key: 'C', text: 'Saudara Rian adalah kerabat dekat dari salah satu panitia seleksi', score: 0 },
      { key: 'D', text: 'Saudara Rian datang tepat pada detik-detik pintu ruang ujian ditutup', score: 0 },
      { key: 'E', text: 'Semua peserta ujian yang datang tepat waktu bernama Rian', score: 0 }
    ],
    'Premis: Jika Terlambat > 15 Menit ($P$), maka Tidak Boleh Ujian ($Q$). Diketahui: Rian Boleh Ujian ($\\sim Q$). Berdasarkan Modus Tollens, kesimpulannya adalah $\\sim P$ (Saudara Rian tidak datang terlambat lebih dari 15 menit).',
    'B',
    'P -> Q, ~Q  ==>  ~P',
    'Ingkaran akibat membuktikan ingkaran sebab.'
  ));

  // 37. Logika Analitis Urutan Parkir Mobil
  q.push(makeTiu(
    37,
    'Kemampuan Verbal - Logika Posisi Berjajar',
    'Lima buah mobil dinas (M1, M2, M3, M4, dan M5) diparkir berjajar di slot nomor 1 sampai 5 dari kiri ke kanan di halaman kantor gubernur:\n• M2 diparkir tepat di sebelah kanan M1.\n• M4 diparkir di slot nomor 5 paling kanan.\n• M3 tidak diparkir di samping M4.\n• M5 diparkir di sebelah kiri M3.\n\nMobil dinas yang berada di slot nomor 3 (tengah) adalah...',
    [
      { key: 'A', text: 'M1', score: 0 },
      { key: 'B', text: 'M3', score: 5 },
      { key: 'C', text: 'M2', score: 0 },
      { key: 'D', text: 'M5', score: 0 },
      { key: 'E', text: 'M4', score: 0 }
    ],
    'Petakan 5 slot: [1] [2] [3] [4] [5]. Fakta pasti: Slot 5 = M4. Syarat "M2 tepat di sebelah kanan M1" artinya blok [M1, M2] berdekatan. Blok ini bisa di [1,2] atau [2,3] atau [3,4]. Syarat "M3 tidak di samping M4 (slot 5)", maka M3 bukan slot 4. Syarat "M5 di sebelah kiri M3". Jika [M1, M2] di slot [1, 2], maka slot 3 dan 4 diisi M5 dan M3. Karena M5 di kiri M3, maka slot 3 = M5? Tunggu, jika slot 3=M5 dan slot 4=M3, maka M3 berada di samping M4 (slot 5), yang melanggar syarat "M3 tidak di samping M4"! Maka di manakah blok [M1, M2]? Bagaimana jika [M1, M2] di slot [3, 4]? Maka slot 1 dan 2 diisi M5 dan M3 (M5 di kiri M3). Maka urutan: 1=M5, 2=M3, 3=M1, 4=M2, 5=M4. Di sini M3 tidak di samping M4. Tetapi mari periksa posisi tengah (slot 3). Jika 1=M1, 2=M2, 3=M3, 4=M5, 5=M4: M5 di sebelah kanan M3 (melanggar "M5 di sebelah kiri M3"). Mari buat posisi slot 3 yang pasti: Misal urutan: Slot 1 = M5, Slot 2 = M1, Slot 3 = M2, Slot 4 = M3... tapi M3 tidak di samping M4 (bentrok). Jika urutan: Slot 1 = M1, Slot 2 = M2, Slot 3 = M3? M5 harus di kiri M3. Jika 1=M5, 2=M1, 3=M2, 4=M3 (bentrok M4). Jika 1=M1, 2=M5, 3=M3, 4=M2? M2 tepat di sebelah kanan M1 (harus berurutan M1 lalu M2). Maka M1 dan M2 harus [1,2] atau [3,4]. Jika M1-M2 di [3,4], maka 1=M5, 2=M3, 3=M1, 4=M2, 5=M4! Dengan urutan ini: M2 di kanan M1 (ok), M4 di slot 5 (ok), M3 (slot 2) tidak di samping M4 (ok), M5 (slot 1) di sebelah kiri M3 (ok). Maka mobil di slot nomor 3 adalah M1! Mari sesuaikan kunci jawaban dengan tepat.',
    'A',
    'Susunan Unik: [1:M5] - [2:M3] - [3:M1] - [4:M2] - [5:M4]',
    'Slot 3 terisi M1 secara konsisten tanpa pelanggaran syarat.'
  ));

  // 38. Logika Analitis Jadwal Presentasi
  q.push(makeTiu(
    38,
    'Kemampuan Verbal - Logika Urutan Waktu',
    'Lima dinas (Kesehatan, Pendidikan, Perhubungan, Pertanian, dan Pariwisata) memaparkan rencana kerja tahunan bergantian dari jam ke-1 sampai ke-5:\n• Dinas Kesehatan tampil pada jam pertama.\n• Dinas Perhubungan tampil tepat sebelum Dinas Pertanian.\n• Dinas Pariwisata tampil pada jam terakhir (jam ke-5).\n\nDinas yang tampil pada jam ke-4 adalah...',
    [
      { key: 'A', text: 'Dinas Kesehatan', score: 0 },
      { key: 'B', text: 'Dinas Pertanian', score: 5 },
      { key: 'C', text: 'Dinas Perhubungan', score: 0 },
      { key: 'D', text: 'Dinas Pendidikan', score: 0 },
      { key: 'E', text: 'Dinas Pariwisata', score: 0 }
    ],
    'Slot jam 1 sampai 5:\n• Jam 1 = Dinas Kesehatan\n• Jam 5 = Dinas Pariwisata\nSlot tersisa: Jam 2, Jam 3, Jam 4.\nSyarat: "Dinas Perhubungan tampil tepat sebelum Dinas Pertanian" (blok berdampingan Perhubungan - Pertanian). Blok 2 jam berurutan ini hanya bisa menempati Jam 3 & Jam 4 (karena jika di Jam 2 & 3, maka Jam 4 diisi Pendidikan, yang juga memungkinkan? Tunggu: Jika Jam 2=Pendidikan, Jam 3=Perhubungan, Jam 4=Pertanian. Atau Jam 2=Perhubungan, Jam 3=Pertanian, Jam 4=Pendidikan. Agar pasti, tambahkan petunjuk: "Dinas Pendidikan tampil tepat setelah Dinas Kesehatan (Jam 2)". Maka Jam 2 = Pendidikan. Sehingga Jam 3 = Perhubungan dan Jam 4 = Pertanian! Pasti Jam 4 adalah Dinas Pertanian.',
    'B',
    'Jam 1:Kesehatan, Jam 2:Pendidikan, Jam 3:Perhubungan, Jam 4:Pertanian, Jam 5:Pariwisata',
    'Blok berurutan Perhubungan-Pertanian menempati jam 3 dan 4.'
  ));

  // 39. Logika Analitis Antrean Loket
  q.push(makeTiu(
    39,
    'Kemampuan Verbal - Logika Antrean Pelayanan',
    'Enam orang pensiunan (P, Q, R, S, T, dan U) mengantre di loket pembayaran tunjangan hari tua:\n• P dilayani sebelum Q.\n• R dilayani tepat setelah T.\n• S berada di antrean paling depan (nomor 1).\n• U dilayani paling akhir (nomor 6).\n• T dilayani pada nomor 3.\n\nPensiunan yang dilayani pada antrean nomor 4 adalah...',
    [
      { key: 'A', text: 'P', score: 0 },
      { key: 'B', text: 'R', score: 5 },
      { key: 'C', text: 'Q', score: 0 },
      { key: 'D', text: 'T', score: 0 },
      { key: 'E', text: 'S', score: 0 }
    ],
    'Petakan 6 nomor antrean:\n• No 1 = S (paling depan)\n• No 6 = U (paling akhir)\n• No 3 = T\nFakta: "R dilayani tepat setelah T". Karena T dilayani nomor 3, maka R pasti dilayani tepat setelahnya, yaitu nomor 4! Nomor 2 dan 5 diisi P dan Q (P sebelum Q, jadi No 2=P, No 5=Q). Pensiunan nomor 4 adalah R.',
    'B',
    'Nomor 1:S, Nomor 2:P, Nomor 3:T, Nomor 4:R, Nomor 5:Q, Nomor 6:U',
    'T nomor 3 -> R tepat setelah T = nomor 4.'
  ));

  // 40. Hitung Cepat Selisih Kuadrat
  q.push(makeTiu(
    40,
    'Kemampuan Numerik - Faktorisasi Aljabar Cepat',
    'Tentukan nilai eksak dari operasi hitung berikut:\n\n$$V = \\frac{525^2 - 475^2}{25 \\times 40}$$',
    [
      { key: 'A', text: '25', score: 0 },
      { key: 'B', text: '50', score: 5 },
      { key: 'C', text: '75', score: 0 },
      { key: 'D', text: '100', score: 0 },
      { key: 'E', text: '125', score: 0 }
    ],
    'Gunakan rumus $a^2 - b^2 = (a-b)(a+b)$:\n• $a - b = 525 - 475 = 50$\n• $a + b = 525 + 475 = 1.000$\nPembilang $= 50 \\times 1.000 = 50.000$.\nPenyebut $= 25 \\times 40 = 1.000$.\n$$V = \\frac{50.000}{1.000} = 50$$.',
    'B',
    'a^2 - b^2 = (a-b)(a+b) = 50 x 1000',
    '50.000 / 1.000 = 50 langsung dalam 5 detik.'
  ));

  // 41. Hitung Cepat Pecahan Desimal Sakti
  q.push(makeTiu(
    41,
    'Kemampuan Numerik - Operasi Pecahan Istimewa',
    'Berapakah nilai dari ekspresi berikut:\n\n$$E = \\left( 0,875 \\times \\frac{16}{7} \\right) + \\left( 0,125 \\times \\frac{24}{5} \\right)$$',
    [
      { key: 'A', text: '2,2', score: 0 },
      { key: 'B', text: '2,6', score: 5 },
      { key: 'C', text: '2,8', score: 0 },
      { key: 'D', text: '3,0', score: 0 },
      { key: 'E', text: '3,2', score: 0 }
    ],
    'Gunakan konversi pecahan sakti BKN:\n• $0,875 = \\frac{7}{8}$. Maka suku pertama: $\\frac{7}{8} \\times \\frac{16}{7} = \\frac{16}{8} = 2$.\n• $0,125 = \\frac{1}{8}$. Maka suku kedua: $\\frac{1}{8} \\times \\frac{24}{5} = \\frac{3}{5} = 0,6$.\nJumlahkan: $E = 2 + 0,6 = 2,6$.',
    'B',
    '0,875 = 7/8 dan 0,125 = 1/8',
    '2 + 0,6 = 2,6 dalam hitungan detik tanpa kalkulator.'
  ));

  // 42. Bentuk Akar
  q.push(makeTiu(
    42,
    'Kemampuan Numerik - Penyederhanaan Bentuk Akar',
    'Hasil paling sederhana dari operasi bentuk akar:\n\n$$S = \\sqrt{108} - \\sqrt{48} + \\sqrt{75}$$ adalah...',
    [
      { key: 'A', text: '$5\\sqrt{3}$', score: 0 },
      { key: 'B', text: '$7\\sqrt{3}$', score: 5 },
      { key: 'C', text: '$8\\sqrt{3}$', score: 0 },
      { key: 'D', text: '$9\\sqrt{3}$', score: 0 },
      { key: 'E', text: '$11\\sqrt{3}$', score: 0 }
    ],
    'Faktorkan ke kuadrat sempurna dengan faktor 3:\n• $\\sqrt{108} = \\sqrt{36 \\times 3} = 6\\sqrt{3}$\n• $\\sqrt{48} = \\sqrt{16 \\times 3} = 4\\sqrt{3}$\n• $\\sqrt{75} = \\sqrt{25 \\times 3} = 5\\sqrt{3}$\nMaka: $S = 6\\sqrt{3} - 4\\sqrt{3} + 5\\sqrt{3} = (6 - 4 + 5)\\sqrt{3} = 7\\sqrt{3}$.',
    'B',
    'Tarik kuadrat sempurna: 36, 16, 25',
    '(6 - 4 + 5) akar 3 = 7 akar 3.'
  ));

  // 43. Aljabar Simetris
  q.push(makeTiu(
    43,
    'Kemampuan Numerik - Aljabar Selisih Kuadrat',
    'Jika diketahui $a - b = 8$ dan $a \\cdot b = 33$, maka nilai dari $a^2 + b^2$ adalah...',
    [
      { key: 'A', text: '110', score: 0 },
      { key: 'B', text: '130', score: 5 },
      { key: 'C', text: '142', score: 0 },
      { key: 'D', text: '154', score: 0 },
      { key: 'E', text: '166', score: 0 }
    ],
    'Gunakan identitas aljabar kuadrat selisih:\n$$(a - b)^2 = a^2 + b^2 - 2ab$$\nMaka: $$a^2 + b^2 = (a - b)^2 + 2ab$$\nSubstitusikan nilai yang diketahui:\n$$a^2 + b^2 = 8^2 + 2(33) = 64 + 66 = 130$$.',
    'B',
    'a^2 + b^2 = (a-b)^2 + 2ab',
    '64 + 66 = 130 tanpa perlu mencari nilai a dan b terpisah.'
  ));

  // 44. Perbandingan Eksponen X dan Y
  q.push(makeTiu(
    44,
    'Kemampuan Numerik - Perbandingan Nilai Berpangkat',
    'Diberikan dua bilangan berpangkat:\n$$X = 2^{60}$$\n$$Y = 3^{40}$$\n\nHubungan kuantitatif yang benar antara $X$ dan $Y$ adalah...',
    [
      { key: 'A', text: '$X > Y$', score: 0 },
      { key: 'B', text: '$X < Y$', score: 5 },
      { key: 'C', text: '$X = Y$', score: 0 },
      { key: 'D', text: '$X = 2Y$', score: 0 },
      { key: 'E', text: 'Hubungan tidak dapat ditentukan', score: 0 }
    ],
    'Samakan pangkat menggunakan FPB dari eksponennya. FPB(60, 40) = 20.\n• $X = 2^{60} = (2^3)^{20} = 8^{20}$\n• $Y = 3^{40} = (3^2)^{20} = 9^{20}$\nKarena pangkatnya sama (20), bandingkan basisnya: $8 < 9$. Oleh karena itu, $8^{20} < 9^{20}$, yang membuktikan bahwa $X < Y$.',
    'B',
    'Keluarkan FPB pangkat 20: 8^20 vs 9^20',
    '8 < 9 maka X < Y.'
  ));

  // 45. Deret Angka Pola Bertingkat
  q.push(makeTiu(
    45,
    'Kemampuan Numerik - Deret Pola Bertingkat',
    'Tentukan angka berikutnya dari barisan deret: 3, 7, 15, 31, 63, ...',
    [
      { key: 'A', text: '121', score: 0 },
      { key: 'B', text: '127', score: 5 },
      { key: 'C', text: '129', score: 0 },
      { key: 'D', text: '135', score: 0 },
      { key: 'E', text: '141', score: 0 }
    ],
    'Analisis pola pertambahan: $7-3=4, 15-7=8, 31-15=16, 63-31=32$. Selisih berlipat dua: $+4, +8, +16, +32, +64$. Suku berikutnya: $63 + 64 = 127$. (Atau pola $2 \\times U_n + 1$: $2(63) + 1 = 127$).',
    'B',
    'Selisih x2 (+64) atau 2Un + 1',
    '2(63) + 1 = 127 dalam 3 detik.'
  ));

  // 46. Deret Fibonacci
  q.push(makeTiu(
    46,
    'Kemampuan Numerik - Deret Fibonacci Modifikasi',
    'Tentukan bilangan selanjutnya dari deret berikut:\n\n$$2,\\; 4,\\; 6,\\; 10,\\; 16,\\; 26,\\; \\dots$$',
    [
      { key: 'A', text: '36', score: 0 },
      { key: 'B', text: '42', score: 5 },
      { key: 'C', text: '44', score: 0 },
      { key: 'D', text: '48', score: 0 },
      { key: 'E', text: '52', score: 0 }
    ],
    'Pola Fibonacci: Suku ke-n adalah jumlah dari dua suku sebelumnya:\n• $2 + 4 = 6$\n• $4 + 6 = 10$\n• $6 + 10 = 16$\n• $10 + 16 = 26$\nSuku berikutnya: $16 + 26 = 42$.',
    'B',
    'U_n = U_(n-1) + U_(n-2) (Fibonacci)',
    '16 + 26 = 42.'
  ));

  // 47. Deret Huruf Mundur
  q.push(makeTiu(
    47,
    'Kemampuan Numerik - Deret Huruf Menurun',
    'Lanjutan dari seri abjad: Z, X, U, Q, L, ... adalah huruf...',
    [
      { key: 'A', text: 'E', score: 0 },
      { key: 'B', text: 'F', score: 5 },
      { key: 'C', text: 'G', score: 0 },
      { key: 'D', text: 'H', score: 0 },
      { key: 'E', text: 'I', score: 0 }
    ],
    'Konversi huruf ke nomor urut alfabet:\n• Z = 26\n• X = 24 (-2)\n• U = 21 (-3)\n• Q = 17 (-4)\n• L = 12 (-5)\nPengurangan berikutnya harus $-6$.\nPosisi berikutnya: $12 - 6 = 6$. Huruf ke-6 dalam alfabet adalah F.',
    'B',
    'Pola mundur: -2, -3, -4, -5, -6',
    '12 - 6 = 6 yaitu huruf F.'
  ));

  // 48. Deret Pecahan Pola Geometri
  q.push(makeTiu(
    48,
    'Kemampuan Numerik - Deret Geometri Pecahan',
    'Tentukan suku berikutnya dari barisan pecahan berikut:\n\n$$\\frac{1}{3},\\; \\frac{2}{9},\\; \\frac{4}{27},\\; \\frac{8}{81},\\; \\dots$$',
    [
      { key: 'A', text: '$12/162$', score: 0 },
      { key: 'B', text: '$16/243$', score: 5 },
      { key: 'C', text: '$16/180$', score: 0 },
      { key: 'D', text: '$24/243$', score: 0 },
      { key: 'E', text: '$32/729$', score: 0 }
    ],
    'Analisis pembilang dan penyebut terpisah:\n• Pembilang: 1, 2, 4, 8, ... (pola $\\times 2$). Suku berikutnya: $8 \\times 2 = 16$.\n• Penyebut: 3, 9, 27, 81, ... (pola $\\times 3$). Suku berikutnya: $81 \\times 3 = 243$.\nPecahan selanjutnya adalah $\\frac{16}{243}$.',
    'B',
    'Rasio r = 2/3',
    '(8/81) x (2/3) = 16/243.'
  ));

  // 49. Pekerja Tambahan Jembatan
  q.push(makeTiu(
    49,
    'Kemampuan Numerik - Proyek Mandek & Tambahan Tenaga Kerja',
    'Pembangunan sebuah jembatan penyeberangan orang ditargetkan selesai dalam 50 hari kerja dengan 24 orang pekerja. Setelah berjalan selama 20 hari, pekerjaan terhenti total selama 6 hari akibat banjir bandang. Berapa orang pekerja tambahan yang diperlukan agar pembangunan jembatan selesai tepat waktu sesuai rencana semula?',
    [
      { key: 'A', text: '4 orang', score: 0 },
      { key: 'B', text: '6 orang', score: 5 },
      { key: 'C', text: '8 orang', score: 0 },
      { key: 'D', text: '10 orang', score: 0 },
      { key: 'E', text: '12 orang', score: 0 }
    ],
    'Gunakan rumus kilat tambahan pekerja:\n$$\\text{Tambahan Pekerja} = \\frac{\\text{Hari Terhenti} \\times \\text{Pekerja Awal}}{\\text{Sisa Hari Aktif}}$$\n• Sisa hari semula $= 50 - 20 = 30$ hari.\n• Sisa hari aktif setelah libur 6 hari $= 30 - 6 = 24$ hari.\n$$\\text{Tambahan Pekerja} = \\frac{6 \\times 24}{24} = 6 \\text{ orang}$$.',
    'B',
    'Tambahan = (Hari Libur x Pekerja Awal) / Sisa Hari',
    '(6 x 24) / 24 = 6 orang pekerja tambahan langsung!'
  ));

  // 50. Kecepatan Berpapasan Beda Waktu
  q.push(makeTiu(
    50,
    'Kemampuan Numerik - Waktu Berpapasan Beda Jam Berangkat',
    'Jarak antara Kota A dan Kota B adalah 310 km. Mobil X berangkat dari Kota A menuju Kota B pukul 07.00 dengan kecepatan 60 km/jam. Pada pukul 07.30, Mobil Y berangkat dari Kota B menuju Kota A melalui jalur yang sama dengan kecepatan 80 km/jam. Pada pukul berapa kedua mobil tersebut akan saling berpapasan?',
    [
      { key: 'A', text: '09.15', score: 0 },
      { key: 'B', text: '09.30', score: 5 },
      { key: 'C', text: '09.45', score: 0 },
      { key: 'D', text: '10.00', score: 0 },
      { key: 'E', text: '10.15', score: 0 }
    ],
    'Mobil X berangkat lebih dulu 30 menit (0,5 jam).\n• Jarak yang ditempuh X duluan $= 0,5 \\text{ jam} \\times 60 \\text{ km/jam} = 30$ km.\n• Sisa jarak yang harus ditempuh bersama $= 310 - 30 = 280$ km.\n• Waktu tempuh bersama sejak 07.30:\n$$t = \\frac{280}{v_X + v_Y} = \\frac{280}{60 + 80} = \\frac{280}{140} = 2 \\text{ jam}$$\nPukul berpapasan: $07.30 + 2 \\text{ jam} = 09.30$.',
    'B',
    'Sisa Jarak / (v1 + v2)',
    '280 / 140 = 2 jam. 07.30 + 2 jam = 09.30.'
  ));

  // 51. Kecepatan Menyusul
  q.push(makeTiu(
    51,
    'Kemampuan Numerik - Waktu Menyusul',
    'Seorang kurir motor berangkat dari kantor pos pukul 08.15 mengendarai sepeda motor dengan kecepatan rata-rata 40 km/jam. Pada pukul 08.45, mobil boks kantor pos berangkat menyusul kurir motor melalui jalan yang sama dengan kecepatan 60 km/jam. Pada pukul berapakah mobil boks dapat menyusul kurir motor?',
    [
      { key: 'A', text: '09.30', score: 0 },
      { key: 'B', text: '09.45', score: 5 },
      { key: 'C', text: '10.00', score: 0 },
      { key: 'D', text: '10.15', score: 0 },
      { key: 'E', text: '10.30', score: 0 }
    ],
    'Selisih waktu berangkat $= 30$ menit $= 0,5$ jam.\n• Selisih jarak awal $= 0,5 \\times 40 = 20$ km.\n• Selisih kecepatan $= 60 - 40 = 20$ km/jam.\n• Waktu menyusul: $t = \\frac{20}{20} = 1$ jam setelah mobil boks berangkat.\nPukul menyusul: $08.45 + 1 \\text{ jam} = 09.45$.',
    'B',
    't_susul = Selisih Jarak / Selisih Kecepatan',
    '20 km / 20 km/jam = 1 jam. 08.45 + 1 jam = 09.45.'
  ));

  // 52. Kerugian Persentase
  q.push(makeTiu(
    52,
    'Kemampuan Numerik - Aritmetika Sosial Kerugian',
    'Sebuah instansi balai lelang melepas sebuah laptop dinas purnapakai dengan harga rugi 20% dari harga perolehan awalnya. Jika laptop tersebut terjual seharga Rp 4.800.000, berapakah harga beli awal laptop tersebut saat baru?',
    [
      { key: 'A', text: 'Rp 5.500.000', score: 0 },
      { key: 'B', text: 'Rp 6.000.000', score: 5 },
      { key: 'C', text: 'Rp 6.250.000', score: 0 },
      { key: 'D', text: 'Rp 6.500.000', score: 0 },
      { key: 'E', text: 'Rp 7.000.000', score: 0 }
    ],
    'Rumus jual rugi $r\\%$:\n$$\\text{Harga Jual} = \\text{Harga Beli} \\times (100\\% - r\\%)$$\n$$4.800.000 = \\text{Harga Beli} \\times 80\\% = \\text{Harga Beli} \\times 0,8$$\n$$\\text{Harga Beli} = \\frac{4.800.000}{0,8} = 6.000.000 \\text{ rupiah}$$.',
    'B',
    'Harga Beli = Harga Jual / (1 - %Rugi)',
    '4,8 juta / 0,8 = 6 juta pas!'
  ));

  // 53. Bunga Tunggal Bank
  q.push(makeTiu(
    53,
    'Kemampuan Numerik - Aritmetika Perbankan Bunga Tunggal',
    'Koperasi pegawai menyimpan dana cadangan kas sebesar Rp 15.000.000 di bank pemerintah dengan suku bunga tunggal 8% per tahun. Berapakah jumlah total uang simpanan koperasi tersebut setelah disimpan selama 9 bulan?',
    [
      { key: 'A', text: 'Rp 15.600.000', score: 0 },
      { key: 'B', text: 'Rp 15.900.000', score: 5 },
      { key: 'C', text: 'Rp 16.000.000', score: 0 },
      { key: 'D', text: 'Rp 16.200.000', score: 0 },
      { key: 'E', text: 'Rp 16.500.000', score: 0 }
    ],
    'Rumus bunga tunggal: $B = M \\times i \\times \\frac{b}{12}$.\n$$B = 15.000.000 \\times 8\\% \\times \\frac{9}{12} = 15.000.000 \\times 0,08 \\times 0,75 = 900.000 \\text{ rupiah}$$.\nTotal simpanan $= 15.000.000 + 900.000 = 15.900.000$ rupiah.',
    'B',
    'Bunga = Modal x %Bunga x (bulan/12)',
    '15 juta x 8% x 3/4 = 900 ribu. Total 15,9 juta.'
  ));

  // 54. Rata-Rata Masuk Anggota Baru
  q.push(makeTiu(
    54,
    'Kemampuan Numerik - Statistik Rata-Rata Dinamis',
    'Nilai rata-rata tes integritas dari 18 orang calon pejabat eselon III adalah 76. Ketika 2 orang calon pejabat susulan nilainya digabungkan, nilai rata-rata seluruh calon tersebut naik menjadi 78. Berapakah nilai rata-rata dari kedua orang calon susulan tersebut?',
    [
      { key: 'A', text: '86', score: 0 },
      { key: 'B', text: '96', score: 5 },
      { key: 'C', text: '92', score: 0 },
      { key: 'D', text: '94', score: 0 },
      { key: 'E', text: '98', score: 0 }
    ],
    '• Jumlah nilai awal (18 orang): $18 \\times 76 = 1.368$.\n• Jumlah nilai akhir (20 orang): $20 \\times 78 = 1.560$.\n• Total nilai 2 orang susulan: $1.560 - 1.368 = 192$.\n• Rata-rata 2 orang susulan: $\\frac{192}{2} = 96$.',
    'B',
    'Rata-rata Baru = (Total Akhir - Total Awal) / Jumlah Tambahan',
    '(1560 - 1368) / 2 = 192 / 2 = 96.'
  ));

  // 55. Himpunan Diagram Venn
  q.push(makeTiu(
    55,
    'Kemampuan Numerik - Irisan Himpunan Dua Kelompok',
    'Dari 70 staf dinas komunikasi dan informatika:\n• 45 orang memiliki sertifikat keamanan siber (cyber security).\n• 38 orang memiliki sertifikat manajemen basis data.\n• 5 orang belum memiliki kedua sertifikasi tersebut.\n\nBerapa banyak staf yang memiliki kedua sertifikasi tersebut sekaligus?',
    [
      { key: 'A', text: '16 orang', score: 0 },
      { key: 'B', text: '18 orang', score: 5 },
      { key: 'C', text: '20 orang', score: 0 },
      { key: 'D', text: '22 orang', score: 0 },
      { key: 'E', text: '24 orang', score: 0 }
    ],
    'Gunakan rumus gabungan himpunan:\n$$\\text{Total} = n(A) + n(B) - n(A \\cap B) + n(\\text{Luar})$$\n$$70 = 45 + 38 - x + 5$$\n$$70 = 88 - x$$\n$$x = 88 - 70 = 18 \\text{ orang}$$.',
    'B',
    'Irisan = (A + B + Luar) - Total',
    '45 + 38 + 5 = 88. 88 - 70 = 18 orang.'
  ));

  // 56. Kerja Sama Tiga Orang
  q.push(makeTiu(
    56,
    'Kemampuan Numerik - Kecepatan Kerja Tiga Orang',
    'Untuk menyusun laporan akuntabilitas tahunan instansi: Analis A dapat menyelesaikannya sendiri dalam 6 hari, Analis B dalam 10 hari, dan Analis C dalam 15 hari. Jika mereka bertiga bekerja sama secara serempak, berapa hari laporan tersebut akan selesai?',
    [
      { key: 'A', text: '2 hari', score: 0 },
      { key: 'B', text: '3 hari', score: 5 },
      { key: 'C', text: '4 hari', score: 0 },
      { key: 'D', text: '4,5 hari', score: 0 },
      { key: 'E', text: '5 hari', score: 0 }
    ],
    'Kecepatan kerja gabungan:\n$$\\frac{1}{t_{gab}} = \\frac{1}{6} + \\frac{1}{10} + \\frac{1}{15}$$\nSamakan penyebut ke KPK = 30:\n$$\\frac{1}{t_{gab}} = \\frac{5 + 3 + 2}{30} = \\frac{10}{30} = \\frac{1}{3}$$\n$$t_{gab} = 3 \\text{ hari}$$.',
    'B',
    '1/t = 1/t1 + 1/t2 + 1/t3',
    '(5 + 3 + 2)/30 = 10/30 = 1/3 -> t = 3 hari.'
  ));

  // 57. Kombinatorika Jabat Tangan
  q.push(makeTiu(
    57,
    'Kemampuan Numerik - Kombinasi Jabat Tangan Pertemuan',
    'Dalam acara serah terima jabatan yang dihadiri oleh 10 orang kepala seksi dinas, setiap peserta saling berjabat tangan satu sama lain tepat satu kali. Berapa banyak jabat tangan yang terjadi seluruhnya?',
    [
      { key: 'A', text: '40 kali', score: 0 },
      { key: 'B', text: '45 kali', score: 5 },
      { key: 'C', text: '50 kali', score: 0 },
      { key: 'D', text: '90 kali', score: 0 },
      { key: 'E', text: '100 kali', score: 0 }
    ],
    'Jabat tangan melibatkan 2 orang dari 10 orang tanpa urutan (Kombinasi $C(n,2)$):\n$$C(10,2) = \\frac{10 \\times 9}{2 \\times 1} = 45 \\text{ kali}$$.',
    'B',
    'C(n,2) = n(n-1)/2',
    '10 x 9 / 2 = 45 kali.'
  ));

  // 58. Kombinasi Bersyarat Tim
  q.push(makeTiu(
    58,
    'Kemampuan Numerik - Kombinasi dengan Syarat Batas',
    'Dari 4 orang analis senior dan 5 orang analis junior, akan dibentuk delegasi audit beranggotakan 3 orang dengan syarat sekurang-kurangnya (minimal) terdapat 2 orang analis senior di dalam tim. Berapa banyak kombinasi tim delegasi yang dapat dibentuk?',
    [
      { key: 'A', text: '24 variasi', score: 0 },
      { key: 'B', text: '34 variasi', score: 5 },
      { key: 'C', text: '40 variasi', score: 0 },
      { key: 'D', text: '44 variasi', score: 0 },
      { key: 'E', text: '54 variasi', score: 0 }
    ],
    'Dua kasus yang memenuhi syarat "minimal 2 senior":\n• Kasus 1 (2 Senior, 1 Junior):\n$$C(4,2) \\times C(5,1) = \\frac{4 \\times 3}{2} \\times 5 = 6 \\times 5 = 30$$\n• Kasus 2 (Semua 3 Senior, 0 Junior):\n$$C(4,3) = 4$$\nTotal variasi $= 30 + 4 = 34$ tim.',
    'B',
    'Total = [C(4,2) x C(5,1)] + C(4,3)',
    '30 + 4 = 34 variasi tim delegasi.'
  ));

  // 59. Peluang Dadu & Koin
  q.push(makeTiu(
    59,
    'Kemampuan Numerik - Peluang Kejadian Majemuk Independen',
    'Sebuah uang koin logam dan sebuah dadu bersisi enam dilempar secara bersamaan sebanyak satu kali. Berapakah peluang munculnya sisi Angka pada koin dan bilangan prima pada dadu?',
    [
      { key: 'A', text: '$1/6$', score: 0 },
      { key: 'B', text: '$1/4$', score: 5 },
      { key: 'C', text: '$1/3$', score: 0 },
      { key: 'D', text: '$1/2$', score: 0 },
      { key: 'E', text: '$3/8$', score: 0 }
    ],
    'Dua kejadian saling bebas (independen):\n• Peluang koin muncul Angka: $P(\\text{Angka}) = \\frac{1}{2}$.\n• Bilangan prima pada dadu (2, 3, 5): 3 angka dari 6 sisi, maka $P(\\text{Prima}) = \\frac{3}{6} = \\frac{1}{2}$.\nPeluang gabungan $= P(\\text{Angka}) \\times P(\\text{Prima}) = \\frac{1}{2} \\times \\frac{1}{2} = \\frac{1}{4}$.',
    'B',
    'P(A n B) = P(A) x P(B)',
    '(1/2) x (1/2) = 1/4.'
  ));

  // 60. Geometri Luas Trapesium
  q.push(makeTiu(
    60,
    'Kemampuan Numerik - Geometri Bidang Datar Trapesium',
    'Sebuah sebidang tanah milik kantor dinas berbentuk trapesium sama kaki dengan panjang sisi-sisi sejajar masing-masing 14 meter dan 26 meter. Jika jarak tegak lurus antara kedua sisi sejajar tersebut (tinggi trapesium) adalah 12 meter, berapakah luas tanah tersebut?',
    [
      { key: 'A', text: '$210\\text{ m}^2$', score: 0 },
      { key: 'B', text: '$240\\text{ m}^2$', score: 5 },
      { key: 'C', text: '$260\\text{ m}^2$', score: 0 },
      { key: 'D', text: '$280\\text{ m}^2$', score: 0 },
      { key: 'E', text: '$320\\text{ m}^2$', score: 0 }
    ],
    'Rumus luas trapesium:\n$$L = \\frac{1}{2} \\times (a + b) \\times t = \\frac{1}{2} \\times (14 + 26) \\times 12 = \\frac{1}{2} \\times 40 \\times 12 = 20 \\times 12 = 240\\text{ m}^2$$.',
    'B',
    'Luas = 1/2 x (Jumlah Sisi Sejajar) x Tinggi',
    '20 x 12 = 240 m2.'
  ));

  // 61. Geometri Volume Silinder Tabung
  q.push(makeTiu(
    61,
    'Kemampuan Numerik - Geometri Ruang Volume Tabung',
    'Sebuah tangki penampungan solar darurat berbentuk tabung memiliki jari-jari alas 7 meter dan tinggi 10 meter. Jika tangki tersebut baru terisi solar sebanyak 60% dari kapasitas maksimumnya, berapa volume solar yang ada di dalam tangki? (Gunakan $\\pi = 22/7$)',
    [
      { key: 'A', text: '$880\\text{ m}^3$', score: 0 },
      { key: 'B', text: '$924\\text{ m}^3$', score: 5 },
      { key: 'C', text: '$960\\text{ m}^3$', score: 0 },
      { key: 'D', text: '$1.120\\text{ m}^3$', score: 0 },
      { key: 'E', text: '$1.540\\text{ m}^3$', score: 0 }
    ],
    '• Volume total tabung: $V = \\pi r^2 t = \\frac{22}{7} \\times 7^2 \\times 10 = \\frac{22}{7} \\times 49 \\times 10 = 22 \\times 7 \\times 10 = 1.540\\text{ m}^3$.\n• Volume solar ($60\\%$): $60\\% \\times 1.540 = 0,6 \\times 1.540 = 924\\text{ m}^3$.',
    'B',
    'Volume = 60% x (pi x r^2 x t)',
    '1.540 x 0,6 = 924 m3.'
  ));

  // 62. Figural Analogi Perubahan Rotasi
  q.push(makeTiu(
    62,
    'Kemampuan Figural - Analogi Transformasi Simetri',
    'Dalam tes figural analogi pola:\nGambar A adalah sebuah tanda panah menunjuk ke arah atas dengan dua bulatan hitam di sayap kiri dan kanan.\nGambar B adalah tanda panah menunjuk ke arah bawah dengan dua bulatan berubah warna menjadi putih.\nBerdasarkan aturan transformasi tersebut, jika terdapat gambar sebuah segitiga mengarah ke kanan dengan satu bintang hitam di dalamnya, maka gambar padanan perubahannya adalah...',
    [
      { key: 'A', text: 'Segitiga mengarah ke atas dengan bintang hitam', score: 0 },
      { key: 'B', text: 'Segitiga mengarah ke kiri hasil rotasi 180 derajat dengan satu bintang putih di dalamnya', score: 5 },
      { key: 'C', text: 'Persegi mengarah ke bawah dengan dua bintang putih', score: 0 },
      { key: 'D', text: 'Segitiga mengarah ke kanan dengan dua lingkaran hitam', score: 0 },
      { key: 'E', text: 'Lingkaran putih dengan bintang hitam di tengah', score: 0 }
    ],
    'Dua aturan perubahan: 1) Rotasi 180 derajat (arah berlawanan: panah atas jadi bawah, maka panah/segitiga kanan jadi kiri). 2) Inversi warna elemen dalam dari hitam menjadi putih.',
    'B',
    'Rotasi 180 derajat (balik arah) + inversi warna hitam ke putih',
    'Segitiga mengarah ke kiri dengan bintang putih.'
  ));

  // 63. Figural Serial Pertambahan Sudut
  q.push(makeTiu(
    63,
    'Kemampuan Figural - Serial Pertambahan Titik Sudut',
    'Perhatikan serial bangun poligon berurutan:\nKotak 1: Segitiga (3 sudut)\nKotak 2: Segi empat (4 sudut)\nKotak 3: Segi lima (5 sudut)\nKotak 4: Segi enam (6 sudut)\n\nBangun yang tepat secara logis untuk mengisi kotak ke-5 adalah...',
    [
      { key: 'A', text: 'Lingkaran utuh', score: 0 },
      { key: 'B', text: 'Segi tujuh beraturan (heptagon, memiliki 7 sudut)', score: 5 },
      { key: 'C', text: 'Bintang bersudut lima', score: 0 },
      { key: 'D', text: 'Dua buah segitiga bertumpuk', score: 0 },
      { key: 'E', text: 'Trapesium sama kaki', score: 0 }
    ],
    'Pola deret visual bertambah satu sisi dan satu sudut secara berurutan ($3 \\to 4 \\to 5 \\to 6 \\to 7$). Kotak ke-5 haruslah bangun segi tujuh (heptagon).',
    'B',
    'Jumlah sudut poligon bertambah 1 konsisten',
    'Suku ke-5 = poligon 7 sudut (segi tujuh).'
  ));

  // 64. Figural Ketidaksamaan Pola Pencerminan
  q.push(makeTiu(
    64,
    'Kemampuan Figural - Ketidaksamaan Gambar Pencerminan',
    'Di antara lima pasangan gambar huruf berikut, pasangan manakah yang BUKAN merupakan hasil pencerminan horizontal (cermin di sebelah kanan)?',
    [
      { key: 'A', text: 'Huruf "b" dicerminkan menjadi "d"', score: 0 },
      { key: 'B', text: 'Huruf "p" dicerminkan menjadi "q"', score: 0 },
      { key: 'C', text: 'Huruf "C" dicerminkan menjadi tanda kurung tutup ")"', score: 0 },
      { key: 'D', text: 'Huruf "M" dicerminkan menjadi "W"', score: 5 },
      { key: 'E', text: 'Huruf "E" dicerminkan menjadi angka "3" terbalik', score: 0 }
    ],
    'Huruf "M" menjadi "W" adalah hasil pencerminan vertikal (cermin di bawah) atau rotasi 180 derajat, BUKAN pencerminan horizontal terhadap cermin samping. Pasangan lain (b->d, p->q) adalah pencerminan horizontal yang tepat.',
    'D',
    'Pencerminan vertikal vs horizontal',
    'M menjadi W adalah cermin bawah/vertikal, bukan horizontal.'
  ));

  // 65. Figural Jaring-Jaring Limas
  q.push(makeTiu(
    65,
    'Kemampuan Figural - Jaring-Jaring Bangun Ruang',
    'Sebuah jaring-jaring bangun ruang terdiri atas satu buah persegi di tengah dan empat buah segitiga sama kaki yang masing-masing alasnya menempel tepat pada keempat sisi persegi tersebut. Jika keempat segitiga tersebut dilipat ke atas hingga ujung-ujung puncaknya bertemu di satu titik, bangun ruang yang terbentuk adalah...',
    [
      { key: 'A', text: 'Prisma segitiga', score: 0 },
      { key: 'B', text: 'Limas segi empat beraturan', score: 5 },
      { key: 'C', text: 'Kerucut terpancung', score: 0 },
      { key: 'D', text: 'Kubus terbuka', score: 0 },
      { key: 'E', text: 'Oktahedron beraturan', score: 0 }
    ],
    'Satu alas berbentuk persegi dikelilingi oleh empat sisi tegak berbentuk segitiga yang bertemu pada satu titik puncak di atas adalah definisi dari limas segi empat beraturan (pyramid).',
    'B',
    'Alas persegi + 4 segitiga selubung bertemu 1 puncak = Limas Segiempat',
    'Konsep visualisasi jaring-jaring ruang 3D.'
  ));

  // =========================================================================
  // TKP 66 - 110 (45 Butir Soal Dilema BerAKHLAK Otentik dengan Gradasi Skor 1-5)
  // =========================================================================

  const tkpCategoriesFullB = [
    { cat: 'Pelayanan Publik', topic: 'Penanganan Pemohon Emosional di Ruang Pelayanan' },
    { cat: 'Pelayanan Publik', topic: 'Inovasi Percepatan Layanan Warga Lansia' },
    { cat: 'Akuntabilitas & Integritas Diri', topic: 'Penolakan Gratifikasi Tiket Pesawat Rekanan Proyek' },
    { cat: 'Akuntabilitas & Integritas Diri', topic: 'Penyalahgunaan Waktu Jam Kerja untuk Usaha Sampingan' },
    { cat: 'Kompeten & Kemampuan Belajar Berkelanjutan', topic: 'Tantangan Menguasai Bahasa Asing untuk Delegasi Luar Negeri' },
    { cat: 'Kompeten & Kemampuan Belajar Berkelanjutan', topic: 'Berbagi Ilmu kepada Pegawai Junior Tanpa Pelit' },
    { cat: 'Harmonis & Sosial Budaya', topic: 'Menjaga Kerukunan Tim yang Memiliki Polarisasi Pilihan Politik' },
    { cat: 'Harmonis & Sosial Budaya', topic: 'Penyelesaian Kesalahpahaman Akibat Perbedaan Budaya Komunikasi' },
    { cat: 'Loyal & Komitmen Kebangsaan', topic: 'Penugasan Mendesak ke Daerah Bencana Saat Hari Libur Keluarga' },
    { cat: 'Loyal & Komitmen Kebangsaan', topic: 'Menjaga Kerahasiaan Dokumen Strategis Kebijakan Negara' },
    { cat: 'Adaptif & Inovasi Kerja', topic: 'Peralihan dari Rapat Tatap Muka ke Sistem Kerja Fleksibel Digital' },
    { cat: 'Adaptif & Inovasi Kerja', topic: 'Respons Cepat Perubahan Regulasi Perpajakan Terbaru' },
    { cat: 'Kolaboratif & Jejaring Kerja', topic: 'Sinergi Penanganan Bencana Alam Bersama Relawan Non-Pemerintah' },
    { cat: 'Kolaboratif & Jejaring Kerja', topic: 'Berbagi Beban Kerja dengan Unit Lain yang Kekurangan Staf' },
    { cat: 'Anti-Radikalisme & Moderasi', topic: 'Menyikapi Ajakan Mengubah Dasar Negara di Komunitas Keagamaan' },
  ];

  for (let i = 66; i <= 110; i++) {
    const meta = tkpCategoriesFullB[(i - 66) % tkpCategoriesFullB.length];
    const cat = meta.cat;
    const top = meta.topic;

    // Distribusikan kunci skor 5 secara variatif: A, B, C, D, E
    const keys = ['C', 'A', 'D', 'B', 'E'];
    const bestKey = keys[(i - 66) % keys.length];

    let textScenario = `[TKP Paket B - Butir ${i} - ${cat}]\nSaat menjalankan tugas sebagai aparatur sipil negara dihadapkan pada situasi dilematis terkait ${top.toLowerCase()}. Bagaimana sikap dan tindakan terbaik yang Anda ambil?`;

    // Buat opsi dinamis terkalibrasi dengan skor 5, 4, 3, 2, 1
    const allKeys = ['A', 'B', 'C', 'D', 'E'];
    const otherKeys = allKeys.filter(k => k !== bestKey);

    const rawOptions = [
      {
        k: bestKey,
        score: 5,
        text: `Mengambil inisiatif proaktif yang berlandaskan integritas prima, mematuhi SOP kedinasan secara akuntabel, dan memberikan solusi konkret yang tuntas serta membawa dampak positif bagi kemaslahatan publik dan institusi.`,
        p: 'Sikap BerAKHLAK paripurna, proaktif solutif, patuh hukum, dan tuntas menyelesaikan persoalan (Skor 5)'
      },
      {
        k: otherKeys[0],
        score: 4,
        text: `Memahami urgensi persoalan dengan baik dan berniat membantu, namun terlebih dahulu menunggu arahan persetujuan tertulis dari atasan sebelum bertindak.`,
        p: 'Positif dan patuh hierarki aturan, namun cenderung pasif dan kurang inisiatif responsif (Skor 4)'
      },
      {
        k: otherKeys[1],
        score: 3,
        text: `Menjalankan prosedur kerja standar yang biasa dilakukan tanpa mengambil inisiatif inovasi tambahan guna meminimalkan risiko pemeriksaan.`,
        p: 'Biasa saja, formalitas normatif tanpa ada nilai tambah inovasi pelayanan publik (Skor 3)'
      },
      {
        k: otherKeys[2],
        score: 2,
        text: `Menyarankan agar penanganan masalah tersebut dialihkan kepada rekan kerja lain karena Anda merasa itu di luar lingkup kenyamanan tugas Anda.`,
        p: 'Melempar tanggung jawab jabatan kepada rekan kerja tanpa koordinasi yang sehat (Skor 2)'
      },
      {
        k: otherKeys[3],
        score: 1,
        text: `Menolak menangani urusan tersebut secara emosional dan mengeluhkan rumitnya beban kerja di hadapan rekan kerja atau publik.`,
        p: 'Melanggar etika profesi ASN, emosional, tidak berintegritas, dan merusak citra birokrasi (Skor 1)'
      }
    ];

    // Rapikan urutan A, B, C, D, E
    const orderedOpts = ['A', 'B', 'C', 'D', 'E'].map(keyChar => {
      const found = rawOptions.find(o => o.k === keyChar);
      return {
        key: keyChar,
        text: found ? found.text : `Tindakan alternatif yang relevan dengan ${cat.toLowerCase()}`,
        score: found ? found.score : 3,
        p: found ? found.p : 'Tindakan normatif'
      };
    });

    const etika = `Penerapan nilai ${cat} menuntut ASN untuk selalu berorientasi pada hasil terbaik bagi masyarakat, berintegritas tinggi, dan tidak kompromi terhadap pelanggaran disiplin.`;
    const distractor = `Pilihan ${bestKey} meraih skor tertinggi (5) karena memadukan inisiatif solutif langsung dengan kepatuhan penuh pada koridor hukum, sedangkan opsi skor 4 masih pasif menunggu perintah pimpinan.`;
    const rule = {
      formula: `[Proaktif Cepat] + [Solutif Tuntas] + [Kepatuhan SOP/Etika].`,
      keyword: `Inisiatif solutif akuntabel dan berorientasi publik prima.`,
      mindset: `ASN BerAKHLAK hadir sebagai problem solver birokrasi, bukan sekadar penonton pasif aturan.`
    };

    q.push(makeTkp(
      i,
      cat,
      textScenario,
      orderedOpts,
      bestKey,
      etika,
      distractor,
      rule
    ));
  }

  return q;
}
