// ✏️ Semua isi situs ada di file ini.
// Sumber: Petunjuk Teknis (Juknis) FQA 2026 & pamflet resmi. Anggaran festival sengaja TIDAK dimuat.

export const festival = {
  name: "Festival Qur'an Al-Azhfar",
  shortName: "FQA",
  edition: "FQA Ke-3 · 2026",
  themeLead: "Al-Qur'an:",
  theme: "Menumbuhkan Generasi Qur'ani yang Berbudaya dan Berakhlaq Mulia",
  tagline:
    "Festival lomba Qur'ani tahunan Pondok Pesantren Al-Azhfar untuk santri TPQ dan siswa SD/MI hingga SMP/MTs di Gorontalo Utara.",
  organizer: "Panitia Festival Qur'an Al-Azhfar 2026 · Yayasan Al-Azhfar Kab. Gorontalo Utara",
  madeBy: "King Iman",

  // Hitung mundur: mulai kedatangan peserta, selesai setelah penutupan (WITA = +08:00)
  startDate: "2026-12-19T07:00:00+08:00",
  endDate: "2026-12-20T11:30:00+08:00",
  dateLabel: "19–20 Desember 2026",

  venue: "MIST Al-Azhfar",
  venueFull: "Madrasah Ibtidaiyyah Swasta Terpadu (MIST) Al-Azhfar",
  city: "Kabupaten Gorontalo Utara, Provinsi Gorontalo",
  levels: ["TPQ", "SD/MI", "SMP/MTs"],
  fee: "Rp10.000 / peserta",

  contacts: [
    { name: "Ustadzah Puput", phone: "082393234714", whatsapp: "6282393234714" },
    { name: "Ustadzah Wahyuni", phone: "082349559903", whatsapp: "6282349559903" },
  ],
  instagram: "alazhfar.event",
  registrationUrl: "", // isi jika ada formulir online

  poster: "/foto/pamflet-fqa-2026.jpg",
  coverPhoto: "/foto/galeri/para-juara-fqa-sebelumnya.jpg",
};

export const logos = [
  { src: "/logo/fqa.png", name: "Festival Qur'an Al-Azhfar (FQA)" },
  { src: "/logo/al-azhfar.png", name: "Yayasan Al-Azhfar Kab. Gorontalo Utara" },
  { src: "/logo/ummi.png", name: "Ummi Foundation" },
  { src: "/logo/rumah-quran.png", name: "Rumah Qur'an Gorontalo Utara" },
];

export const nav = [
  { href: "/", emoji: "🕌", title: "Beranda" },
  { href: "/tentang", emoji: "📜", title: "Tentang" },
  { href: "/lomba", emoji: "📖", title: "Cabang Lomba" },
  { href: "/jadwal", emoji: "🗓️", title: "Jadwal" },
  { href: "/pendaftaran", emoji: "📝", title: "Peserta & Daftar" },
  { href: "/panitia", emoji: "👥", title: "Panitia" },
  { href: "/galeri", emoji: "📷", title: "Galeri" },
];

export const verse = {
  arabic: "وَلَقَدْ يَسَّرْنَا الْقُرْاٰنَ لِلذِّكْرِ فَهَلْ مِنْ مُّدَّكِرٍ",
  translation: "Dan sungguh, telah Kami mudahkan Al-Qur'an untuk peringatan; maka adakah orang yang mau mengambil pelajaran?",
  source: "QS. Al-Qamar [54]: 17",
};

export const hadith = {
  arabic: "خَيْرُكُمْ مَنْ تَعَلَّمَ الْقُرْآنَ وَعَلَّمَهُ",
  translation: "Sebaik-baik kalian adalah orang yang belajar Al-Qur'an dan mengajarkannya.",
  source: "HR. Al-Bukhari",
};

export const stats = [
  { label: "Cabang lomba", value: "8" },
  { label: "Pelaksanaan", value: "19–20 Des 2026" },
  { label: "Penyelenggaraan", value: "Ke-3" },
  { label: "Biaya partisipasi", value: "Rp10.000" },
];

// ─────────── PENDAHULUAN ───────────
export const background = [
  "Puji syukur kita panjatkan ke hadirat Allah Subḥānahu wa Ta‘ālā, atas limpahan rahmat, taufik, serta hidayah-Nya sehingga Pondok Pesantren Al-Azhfar dapat kembali menyelenggarakan kegiatan tahunan bertajuk Festival Qur'an Al-Azhfar (FQA) Tahun 2026. Kegiatan ini merupakan bagian dari komitmen Yayasan Al-Azhfar dalam menghidupkan suasana Qur'ani dan memperkuat budaya cinta Al-Qur'an di tengah santri maupun masyarakat.",
  "Dengan mengusung tema “Menumbuhkan Generasi Qur'ani yang Berbudaya dan Berakhlaq Mulia”, FQA 2026 diharapkan menjadi wadah pengembangan bakat, menggali potensi, serta menumbuhkan semangat kompetitif yang islami bagi para peserta. Selain itu, kegiatan ini berperan sebagai sarana syi'ar dan dakwah Yayasan Al-Azhfar dalam memperluas kemanfaatan serta memperkuat peran lembaga dalam pendidikan Al-Qur'an.",
  "Melalui penyelenggaraan FQA 2026, besar harapan kami agar tercipta generasi muda yang tidak hanya unggul dalam kemampuan membaca, memahami, dan menghafal Al-Qur'an, tetapi juga memiliki akhlak mulia serta kecerdasan yang berlandaskan nilai-nilai Islam.",
];

export const goals = [
  "Menumbuhkan kecintaan terhadap Al-Qur'an.",
  "Membentuk Generasi Qur'ani yang berakhlaq mulia.",
  "Menggali dan mengembangkan potensi anak.",
  "Meningkatkan peran dan syi'ar Yayasan Al-Azhfar.",
  "Menumbuhkan lingkungan dan budaya Qur'ani di masyarakat.",
  "Meningkatkan kepercayaan diri dan jiwa kepemimpinan anak.",
];

export const closing = [
  "Penilaian setiap lomba di FQA Tahun 2026 akan dilakukan oleh tim juri yang memiliki otoritas penuh dalam menentukan juara. Keputusan tim juri bersifat final dan tidak dapat diganggu gugat.",
  "Keberhasilan penyelenggaraan Festival Qur'an Al-Azhfar (FQA) Tahun 2026 ditentukan oleh semua pihak yang berkepentingan dalam melaksanakan kegiatan FQA secara profesional. Dengan memahami petunjuk teknis ini diharapkan peserta, panitia, dan semua pihak yang terlibat dapat melaksanakan tugas dengan sebaik-baiknya, sehingga mencapai hasil yang optimal.",
];

// ─────────── CABANG LOMBA ───────────
export type Competition = {
  slug: string;
  emoji: string;
  title: string;
  arabic: string;
  desc: string;
  participants: string;
  divisions: string[]; // label singkat (Umum/Ummi/usia/jenjang)
  categories?: string[];
  material?: string[];
  themes?: string[];
  technical: string[];
  criteria: { name: string; weight?: string }[];
};

export const competitions: Competition[] = [
  {
    slug: "tartil",
    emoji: "🌙",
    title: "Tartil Al-Qur'an",
    arabic: "ترتيل",
    desc: "Membaca Al-Qur'an dengan tartil: tajwid yang benar, fasih, dan beradab.",
    participants: "Perorangan (Putra/Putri)",
    divisions: ["Umum", "Ummi"],
    categories: ["Ummi – Jilid 1–4", "Ummi – Jilid 5 – Al-Qur'an", "Umum – usia 11 tahun ke bawah", "Umum – usia 12 tahun ke atas"],
    material: ["Membaca salah satu maqra (pilihan surah/ayat) yang telah ditentukan panitia saat Technical Meeting."],
    technical: [
      "Peserta mengambil undian maqra 10 menit sebelum tampil.",
      "Durasi tampil maksimal 5 menit.",
      "Peserta memulai bacaan dengan ta'awudz dan basmalah, serta mengakhiri dengan tashdiq (Shadaqallahul 'Adzim).",
    ],
    criteria: [
      { name: "Tajwid", weight: "40%" },
      { name: "Fashohah", weight: "30%" },
      { name: "Adab/Etika Membaca", weight: "15%" },
      { name: "Suara/Irama", weight: "15%" },
    ],
  },
  {
    slug: "tahfidz",
    emoji: "🧠",
    title: "Tahfidz Al-Qur'an",
    arabic: "تحفيظ",
    desc: "Uji hafalan surah-surah Juz 'Amma dengan sambung ayat dari dewan juri.",
    participants: "Perorangan (Putra/Putri)",
    divisions: ["Umum", "Ummi"],
    categories: ["Ummi Jilid 1 s/d 4", "Ummi Jilid 5 s/d Al-Qur'an", "Umum usia 4 s/d 7 tahun", "Umum usia 8 s/d 10 tahun", "Umum usia 11 s/d 15 tahun"],
    material: [
      "Kategori A: An-Nas – Az-Zalzalah",
      "Kategori B: An-Nas – Al-Buruj",
      "Kategori C: An-Nas – Al-'Ashr",
      "Kategori D: An-Nas – At-Takatsur",
      "Kategori E: An-Nas – Al-'Adiyat",
    ],
    technical: [
      "Peserta membacakan 1 surah wajib yang ditentukan panitia.",
      "Peserta menjawab 3 soal sambung ayat yang dibacakan dewan juri secara acak.",
      "Bel peringatan: 1 kali ketukan (peringatan kesalahan), 2 kali ketukan (pindah soal), 3 kali ketukan (selesai).",
    ],
    criteria: [
      { name: "Hafalan/Ketepatan Ayat", weight: "40%" },
      { name: "Tajwid Dasar", weight: "25%" },
      { name: "Kelancaran dan Irama Tartil", weight: "20%" },
      { name: "Adab & Sikap", weight: "15%" },
    ],
  },
  {
    slug: "adzan",
    emoji: "📣",
    title: "Adzan",
    arabic: "أذان",
    desc: "Mengumandangkan adzan dengan lafaz yang tepat dan lagu yang indah.",
    participants: "Perorangan (Putra)",
    divisions: ["Umum", "Putra"],
    material: ["Lafaz Adzan Subuh atau Adzan Dzuhur/Ashar/Maghrib/Isya, tanpa muqoddimah awal maupun doa setelah adzan."],
    technical: [
      "Adzan tanpa muqoddimah awal maupun doa setelah adzan.",
      "Nada yang digunakan (pilih salah satu): Jiharka — tidak mengharuskan nada tinggi; Nahawand — merdu dengan variasi nada naik dan turun; Hijaz — khas Arab, tegas, syahdu, dan menyentuh hati dengan variasi nada yang kuat.",
    ],
    criteria: [
      { name: "Lafadz dan Ketepatan Bacaan", weight: "35%" },
      { name: "Lagu Adzan", weight: "30%" },
      { name: "Kekuatan dan Kejernihan Suara", weight: "20%" },
      { name: "Sikap & Adab", weight: "15%" },
    ],
  },
  {
    slug: "dai-cilik",
    emoji: "🎤",
    title: "Da'i Cilik",
    arabic: "داعي",
    desc: "Ceramah singkat penuh percaya diri dengan tema akhlak dan ilmu.",
    participants: "Perorangan (Putra/Putri)",
    divisions: ["Usia 4–12 th"],
    categories: ["Usia 4 – 7 tahun", "Usia 8 – 12 tahun"],
    themes: [
      "Berbakti kepada Kedua Orang Tua (Birrul Walidain)",
      "Pentingnya Menuntut Ilmu",
      "Akhlak Mulia Generasi Qur'ani",
      "Menjaga Kebersihan Sebagian dari Iman",
    ],
    technical: [
      "Tema peserta diundi pada saat Technical Meeting.",
      "Peserta menyerahkan naskah ceramah rangkap 3 kepada panitia sebelum tampil.",
      "Durasi tampil 5–7 menit (lampu kuning menyala pada menit ke-5, lampu merah pada menit ke-7 tanda waktu habis).",
      "Peserta boleh membawa teks saat tampil; peserta yang tampil tanpa teks mendapat nilai tambahan.",
      "Menggunakan pakaian muslim yang rapi.",
    ],
    criteria: [
      { name: "Isi Ceramah", weight: "30%" },
      { name: "Teknik Penyampaian", weight: "30%" },
      { name: "Ekspresi dan Gestur", weight: "20%" },
      { name: "Adab dan Penampilan", weight: "20%" },
    ],
  },
  {
    slug: "cerdas-cermat",
    emoji: "💡",
    title: "Cerdas Cermat Islami",
    arabic: "مسابقة",
    desc: "Adu pengetahuan beregu tentang fiqih, aqidah, dan sejarah Islam.",
    participants: "1 regu terdiri dari 3 orang (SD/MI sederajat)",
    divisions: ["Beregu", "SD/MI"],
    material: [
      "Fiqih: thaharah, shalat, puasa, zakat, dan haji.",
      "Aqidah: rukun iman, rukun Islam, Asmaul Husna, sifat wajib dan sifat mustahil.",
      "Sejarah: Nabi Muhammad dan syariat sebelumnya, Khulafaur Rasyidin, para sahabat, dan wawasan Islam Indonesia.",
    ],
    technical: [
      "Lomba terdiri dari 2 babak: Babak Penyisihan (soal wajib dan soal rebutan) dan Babak Final (soal wajib, soal lemparan, dan soal rebutan).",
      "Soal wajib: setiap regu mendapat 5 soal (termasuk melengkapi potongan ayat). Benar = 100, salah = 0.",
      "Soal lemparan: setiap regu mendapat 5 soal. Jika tidak terjawab, poin nol dan soal dilempar ke regu berikutnya (benar = 100).",
      "Soal rebutan: regu tercepat mengangkat tangan/atribut berhak menjawab. Benar = 100; salah atau tidak menjawab dalam 5 detik = −50.",
    ],
    criteria: [{ name: "Akumulasi skor tertinggi di setiap babak" }],
  },
  {
    slug: "hafalan-doa",
    emoji: "🤲",
    title: "Hafalan Doa Sehari-hari",
    arabic: "دعاء",
    desc: "Melafalkan doa harian dan mempraktikkan ibadah amaliyah.",
    participants: "Perorangan (Putra/Putri) tingkat SD/MI sederajat",
    divisions: ["SD/MI"],
    material: ["Doa sehari-hari dan muamalah."],
    technical: [
      "Peserta mengambil amplop secara acak berisi 4 judul doa yang harus dilafalkan dan 1 praktik ibadah amaliyah.",
      "Peserta menyebutkan nama doa terlebih dahulu sebelum melafalkannya.",
    ],
    criteria: [
      { name: "Kelancaran Hafalan", weight: "45%" },
      { name: "Kefasihan Pelafalan / Makhraj", weight: "35%" },
      { name: "Adab, Sikap, dan Kepercayaan Diri", weight: "20%" },
    ],
  },
  {
    slug: "busana-muslim",
    emoji: "👗",
    title: "Busana Muslim (Fashion Show Islami)",
    arabic: "أزياء",
    desc: "Busana adat Gorontalo yang dipadukan dengan kaidah busana muslim syar'i.",
    participants: "Perorangan (Putra/Putri) usia di bawah 9 tahun",
    divisions: ["Usia < 9 th"],
    themes: [
      "Busana Adat Gorontalo yang dimodifikasi atau dipadupadankan agar memenuhi kaidah busana muslim yang syar'i: menutup aurat secara sempurna, tidak ketat/transparan, serta hijab yang sesuai bagi peserta putri.",
    ],
    technical: [
      "Peserta berjalan di atas panggung (catwalk) maksimal 3 menit dan menampilkan pose yang sopan sesuai adab Islami.",
      "Boleh menggunakan properti tambahan yang relevan (misalnya tasbih, mushaf kecil, atau aksesori wajar).",
    ],
    criteria: [
      { name: "Kesesuaian Busana dengan Syariat Islam", weight: "35%" },
      { name: "Keserasian Warna, Model, dan Kreativitas", weight: "30%" },
      { name: "Penampilan, Ekspresi, dan Kepercayaan Diri", weight: "25%" },
      { name: "Adab dan Kesopanan Gerak", weight: "10%" },
    ],
  },
  {
    slug: "kaligrafi",
    emoji: "🖋️",
    title: "Kaligrafi Arab",
    arabic: "خط",
    desc: "Menulis potongan ayat Al-Qur'an dengan indah dan rapi.",
    participants: "Perorangan (Putra/Putri)",
    divisions: ["SD/MI", "SMP/MTs"],
    categories: ["SD/MI sederajat", "SMP/MTs sederajat"],
    material: ["Menulis potongan ayat Al-Qur'an dengan indah dan rapi."],
    technical: [
      "Durasi pengerjaan maksimal 120 menit.",
      "Panitia hanya menyediakan kertas gambar ukuran A3 berstempel panitia.",
      "Peserta memakai pulpen khusus lomba (pulpen kaligrafi 2.0).",
      "Peserta dilarang membawa contoh tulisan/mal/jiplakan ke dalam ruang lomba.",
    ],
    criteria: [
      { name: "Ketepatan Bentuk dan Karakter Huruf", weight: "30%" },
      { name: "Penyambungan Huruf dan Kaidah Penulisan", weight: "25%" },
      { name: "Kerapihan dan Kebersihan Karya", weight: "25%" },
      { name: "Keindahan dan Keserasian Tulisan", weight: "20%" },
    ],
  },
];

// ─────────── JADWAL ───────────
export type ScheduleRow = { time: string; items: { title: string; place?: string }[]; highlight?: boolean };

export const schedule: { day: string; date: string; rows: ScheduleRow[] }[] = [
  {
    day: "Hari 1",
    date: "Sabtu, 19 Desember 2026",
    rows: [
      { time: "07.00 – 07.30", items: [{ title: "Kedatangan Peserta", place: "MIST Al-Azhfar" }] },
      { time: "07.30 – 08.00", items: [{ title: "Pembukaan Acara", place: "Aula Atas" }] },
      {
        time: "08.00 – 11.30",
        items: [
          { title: "Lomba Da'i Cilik", place: "Ruang Kelas Ash-Shiddiq" },
          { title: "Lomba Tahfidz Al-Qur'an (UMMI)", place: "Ruang Kelas Al-Hikmah" },
          { title: "Lomba Tahfidz Al-Qur'an (UMUM)", place: "Ruang Kelas Al-Busro" },
          { title: "Lomba Cerdas Cermat Islami", place: "Musholla MIST" },
          { title: "Lomba Kaligrafi (SD/MI)", place: "Ruang Kelas Al-Bayan" },
          { title: "Lomba Kaligrafi (SMP/MTs)", place: "Ruang Kelas Al-Huda" },
        ],
      },
      { time: "11.30 – 12.30", items: [{ title: "ISHOMA" }], highlight: true },
      {
        time: "12.30 – 15.00",
        items: [
          { title: "Lomba Busana Muslim", place: "Aula Atas" },
          { title: "Lomba Tartil Al-Qur'an (UMMI)", place: "Ruang Kelas Al-Hikmah" },
          { title: "Lomba Tartil Al-Qur'an (UMUM)", place: "Ruang Kelas Al-Busro" },
          { title: "Lomba Adzan", place: "Ruang Kelas Al-Majid" },
          { title: "Lomba Doa Sehari-hari", place: "Ruang Kelas Al-Bayan" },
        ],
      },
      { time: "15.00 – 15.30", items: [{ title: "Shalat Ashar" }], highlight: true },
      { time: "15.30 – 16.00", items: [{ title: "Pengumuman Finalis", place: "Musholla MIST" }] },
    ],
  },
  {
    day: "Hari 2",
    date: "Ahad, 20 Desember 2026",
    rows: [
      { time: "07.30 – 08.00", items: [{ title: "Briefing dan Check In Peserta", place: "Musholla MIST" }] },
      { time: "08.00 – 10.00", items: [{ title: "Final Lomba Cerdas Cermat", place: "Aula Atas" }] },
      { time: "10.00 – 10.30", items: [{ title: "Sidang Pleno Juri & Penentuan Juara Umum" }], highlight: true },
      { time: "10.30 – 11.30", items: [{ title: "Penutupan dan Pengumuman Juara", place: "Aula Atas" }] },
    ],
  },
];

// ─────────── PESERTA & PENDAFTARAN ───────────
export const requirements = [
  "Utusan pangkalan/lembaga: terbuka bagi peserta didik aktif yang mewakili pangkalan tingkat SD/MI sederajat atau Taman Pendidikan Al-Qur'an (TPQ), dengan batas usia murid TPQ maksimal 15 tahun (per tanggal pelaksanaan kegiatan).",
  "Peserta individu (non-pangkalan): calon peserta yang mendaftar secara perorangan/mandiri (tidak mewakili pangkalan maupun TPQ) boleh mengikuti kegiatan dengan batas usia maksimal 15 tahun.",
  "Setiap peserta boleh mengikuti maksimal 2 kriteria lomba.",
  "Setiap pangkalan boleh mengutus maksimal 2 peserta pada kriteria lomba yang sama.",
  "Setiap pangkalan (SD/MI/TPQ) wajib memiliki 2 pembina/pendamping.",
  "Membayar biaya partisipasi sebesar Rp10.000 per individu.",
  "Daftar ulang: peserta wajib hadir 15 menit sebelum lomba dimulai untuk registrasi ulang.",
  "Pemanggilan: peserta yang dipanggil 3 kali berturut-turut tidak hadir tanpa konfirmasi akan ditempatkan pada urutan terakhir atau dinyatakan gugur sesuai kesepakatan Technical Meeting.",
  "Pakaian: seluruh peserta wajib mengenakan busana muslim/muslimah yang sopan, rapi, dan menutup aurat.",
  "Keputusan dewan juri bersifat mutlak dan tidak dapat diganggu gugat.",
];

export const registrationSteps = [
  { title: "Registrasi online via WhatsApp", desc: "Pembina pendamping/peserta individu mendaftar melalui WhatsApp panitia untuk masuk ke tahap berikutnya." },
  { title: "Pembayaran partisipasi", desc: "Melakukan pembayaran biaya partisipasi. Nomor HP pembimbing yang terdaftar akan dimasukkan ke Grup WhatsApp FQA 2026." },
  { title: "Pengisian data peserta", desc: "Pembina pendamping/peserta individu melengkapi data dan dokumen yang diperlukan." },
  { title: "Proses check in", desc: "Pada hari H, peserta melakukan check in di meja registrasi." },
];

// ─────────── PANITIA ───────────
export const committeeDecree = {
  title: "Surat Keputusan Ketua Yayasan Al-Azhfar Kabupaten Gorontalo Utara",
  number: "109-A/KEP/YPDSK/AL-AZHFAR/X/2026",
  about: "Panitia Festival Qur'an Al-Azhfar (FQA) Ke-3 Tahun 2026",
};

export const committee: { role: string; coordinator?: string; members: string[] }[] = [
  { role: "Pelindung", members: ["Hj. Zilfa Ibrahim A. Usu"] },
  {
    role: "Penasehat",
    members: ["Al-Ustadz Tabrokal Roby Rintoko, S.E", "Al-Ustadz Ghazali Awaludin, M.Pd", "Al-Ustadz Ghani Abdulhaq, S.H", "Al-Ustadzah Siti Nurjana K. T, M.Gz"],
  },
  { role: "Ketua Panitia", members: ["Al-Ustadz Agung Suhabi Putra, M.I Pol", "Al-Ustadz Fajriman, M.Pd"] },
  { role: "Sekretaris", members: ["Al-Ustadzah Putri Regina Mursali, S.Pd"] },
  { role: "Bendahara", members: ["Al-Ustadzah Wahyuni Akuba, S.Pd"] },
  { role: "Seksi Acara", coordinator: "Al-Ustadz Arfan Mahmud, S.Pd.I", members: ["Al-Ustadz Hairin Suleman, S.Pd", "Al-Ustadz Ahmad Muzhaffar"] },
  {
    role: "Seksi Lomba",
    coordinator: "Al-Ustadzah Riyanti Wunati, S.Pd",
    members: ["Al-Ustadzah Ferawati Sadu, S.Pd., Gr", "Al-Ustadzah Mariana", "Al-Ustadzah Revaska Maya", "Al-Ustadzah Tasmiya Karim"],
  },
  {
    role: "Seksi Perlengkapan",
    coordinator: "Al-Ustadz Misran Suaib",
    members: ["Al-Ustadz Sukrin Ishak", "Al-Ustadz Indra Hiola, S.Kom", "Al-Ustadzah Regina Potabuga, S.Pd"],
  },
  {
    role: "Seksi Konsumsi",
    coordinator: "Al-Ustadzah Susanty J. Paneo, S.Kom",
    members: ["Al-Ustadzah Iyyut Hajrianti Mandrasari, M.Pd", "Al-Ustadzah Siti Nurjana K. Tanaiyo, M.Gz"],
  },
  { role: "Seksi PDD", coordinator: "Al-Ustadz Yofensus Abas, S.Pd", members: ["Al-Ustadzah Anggie Ibrahim"] },
  { role: "Seksi Operator", coordinator: "Al-Ustadz Taufik Mohamad, S.Kep", members: ["Al-Ustadzah Regina Potabuga, S.Pd", "Al-Ustadzah Revaska Maya"] },
  {
    role: "Dekorasi Panggung",
    coordinator: "Al-Ustadzah Rafika Ginoga, S.Pd",
    members: [
      "Al-Ustadzah Sri Nada Safitri, S.Pd",
      "Al-Ustadzah Ilham Mohu, S.Psi",
      "Al-Ustadzah Revaska Maya",
      "Al-Ustadzah Fatma A. Utuli, S.Pd",
      "Al-Ustadzah Anggie Ibrahim",
    ],
  },
  { role: "Seksi Humas", coordinator: "Al-Ustadz Sukrin Ishak", members: ["Al-Ustadz Sufatni Mile, S.Ap", "Al-Ustadz Muhamad Djuka, S.Kom"] },
  { role: "Seksi Keamanan & Kebersihan", coordinator: "Al-Ustadz Muhamad Djuka, S.Kom", members: ["Organisasi Santri Al-Azhfar"] },
];

export const duties: { role: string; tasks: string[] }[] = [
  {
    role: "Pelindung",
    tasks: [
      "Memberikan perlindungan dan dukungan terhadap seluruh pelaksanaan kegiatan.",
      "Memberikan arahan umum demi kelancaran kegiatan.",
      "Mendukung kebijakan dan keputusan strategis yang berkaitan dengan kegiatan.",
      "Bertanggung jawab secara umum atas terselenggaranya kegiatan.",
    ],
  },
  {
    role: "Penasihat",
    tasks: [
      "Memberikan saran, masukan, dan pertimbangan kepada ketua panitia.",
      "Memberikan arahan dalam penyelesaian permasalahan selama persiapan dan pelaksanaan kegiatan.",
      "Memberikan pertimbangan terhadap kebijakan yang diambil oleh panitia.",
      "Membantu menjaga kesesuaian kegiatan dengan tujuan dan nilai-nilai yayasan.",
    ],
  },
  {
    role: "Ketua Panitia",
    tasks: [
      "Memimpin dan mengoordinasikan seluruh anggota panitia.",
      "Menyusun rencana kerja dan memastikan seluruh persiapan kegiatan berjalan sesuai rencana.",
      "Membagi tugas dan tanggung jawab kepada setiap seksi.",
      "Mengawasi pelaksanaan tugas masing-masing seksi.",
      "Mengambil keputusan dalam pelaksanaan kegiatan berdasarkan hasil koordinasi.",
      "Bertanggung jawab atas keseluruhan pelaksanaan kegiatan kepada pihak yayasan.",
    ],
  },
  {
    role: "Sekretaris",
    tasks: [
      "Menyiapkan dan mengelola seluruh administrasi kegiatan.",
      "Menyusun surat-menyurat, undangan, berita acara, dan dokumen pendukung lainnya.",
      "Membuat notulen setiap rapat kepanitiaan.",
      "Menyusun jadwal kegiatan bersama seksi acara.",
      "Mengarsipkan seluruh dokumen yang berkaitan dengan kegiatan.",
      "Menyusun laporan administrasi setelah kegiatan selesai.",
    ],
  },
  {
    role: "Bendahara",
    tasks: [
      "Mengelola pemasukan dan pengeluaran dana kegiatan.",
      "Mencatat setiap transaksi keuangan secara tertib dan transparan.",
      "Menyimpan bukti transaksi dan pengeluaran.",
      "Menyusun laporan pertanggungjawaban keuangan setelah kegiatan selesai.",
    ],
  },
  {
    role: "Seksi Acara",
    tasks: [
      "Menyusun konsep dan susunan acara Festival Qur'an.",
      "Menentukan jadwal dan alur pelaksanaan setiap rangkaian kegiatan.",
      "Menyiapkan teks pembawa acara, tata urutan kegiatan, dan kebutuhan teknis acara.",
      "Memastikan setiap rangkaian acara berjalan sesuai jadwal.",
    ],
  },
  {
    role: "Seksi Lomba",
    tasks: [
      "Menyusun teknis dan ketentuan pelaksanaan setiap cabang lomba.",
      "Menyiapkan pedoman, kriteria penilaian, dan kebutuhan perlombaan.",
      "Mengoordinasikan dewan juri dan petugas masing-masing cabang lomba.",
      "Mengatur pendaftaran, pendataan, dan keikutsertaan peserta lomba.",
      "Mengatur jadwal serta urutan penampilan peserta.",
      "Memastikan perlombaan berlangsung tertib, adil, dan sesuai ketentuan.",
      "Merekap hasil penilaian dan menetapkan hasil perlombaan bersama dewan juri.",
    ],
  },
  {
    role: "Seksi Perlengkapan",
    tasks: [
      "Mendata seluruh kebutuhan perlengkapan kegiatan.",
      "Menyiapkan dan menyediakan peralatan yang dibutuhkan oleh setiap seksi.",
      "Memastikan kesiapan sarana dan prasarana sebelum kegiatan dimulai.",
      "Mengatur pendistribusian perlengkapan sesuai kebutuhan.",
      "Melakukan pengecekan dan pemeliharaan perlengkapan selama kegiatan berlangsung.",
      "Menginventarisasi dan mengamankan kembali perlengkapan setelah kegiatan selesai.",
    ],
  },
  {
    role: "Seksi Konsumsi",
    tasks: [
      "Mendata jumlah kebutuhan konsumsi untuk panitia, juri, tamu undangan, dan pihak terkait.",
      "Mengatur pengadaan, persiapan, dan pendistribusian konsumsi.",
      "Memastikan konsumsi tersedia sesuai waktu dan kebutuhan.",
      "Menjaga kebersihan serta kelayakan konsumsi.",
    ],
  },
  {
    role: "Seksi Publikasi, Dokumentasi & Desain (PDD)",
    tasks: [
      "Menyusun konsep publikasi dan desain kegiatan.",
      "Membuat media informasi berupa poster, spanduk, banner, dan materi promosi lainnya.",
      "Menyebarluaskan informasi kegiatan melalui media komunikasi yang tersedia.",
      "Mendokumentasikan seluruh rangkaian kegiatan dalam bentuk foto dan video.",
      "Mengumpulkan serta mengarsipkan hasil dokumentasi.",
      "Menyiapkan bahan publikasi dan dokumentasi sebagai bukti pelaksanaan kegiatan.",
    ],
  },
  {
    role: "Seksi Operator",
    tasks: [
      "Menyiapkan perangkat komputer dan peralatan pendukung operasional kegiatan.",
      "Mengoperasikan perangkat audio visual, presentasi, dan multimedia sesuai kebutuhan acara.",
      "Menyiapkan materi tampilan seperti nama peserta, nomor urut, dan informasi perlombaan.",
      "Mengatur pemutaran audio, video, dan tampilan visual selama kegiatan.",
      "Memastikan seluruh perangkat berfungsi dengan baik sebelum dan selama acara.",
      "Berkoordinasi dengan seksi acara dan perlengkapan terkait kebutuhan teknis.",
    ],
  },
  {
    role: "Seksi Dekorasi Panggung",
    tasks: [
      "Menyusun konsep dan desain dekorasi panggung sesuai tema kegiatan.",
      "Menyiapkan bahan dan perlengkapan dekorasi.",
      "Menata dan menghias panggung agar rapi, menarik, dan sesuai identitas kegiatan.",
      "Mengatur tata letak ornamen, backdrop, dan perlengkapan pendukung panggung.",
      "Memastikan dekorasi selesai sebelum kegiatan dimulai.",
      "Menjaga kerapian dan keamanan dekorasi selama kegiatan berlangsung.",
    ],
  },
  {
    role: "Seksi Humas",
    tasks: [
      "Menjalin komunikasi dan koordinasi dengan pihak internal maupun eksternal.",
      "Menyampaikan informasi kegiatan kepada tamu undangan dan pihak terkait.",
      "Mengurus penyampaian undangan serta konfirmasi kehadiran tamu.",
      "Menyambut dan mengarahkan tamu undangan selama kegiatan berlangsung.",
      "Menjadi penghubung antara panitia dengan pihak luar.",
      "Menangani kebutuhan komunikasi dan koordinasi selama kegiatan berlangsung.",
    ],
  },
  {
    role: "Seksi Keamanan & Kebersihan",
    tasks: [
      "Mengatur keamanan dan ketertiban lingkungan kegiatan.",
      "Mengawasi keluar masuk peserta, tamu, dan pengunjung.",
      "Mengatur ketertiban area kegiatan, termasuk area parkir.",
      "Mengantisipasi dan menangani gangguan ketertiban selama kegiatan.",
      "Menjaga kebersihan lokasi sebelum, selama, dan setelah kegiatan.",
      "Mengatur pembagian tugas kebersihan kepada anggota.",
      "Memastikan lokasi kegiatan kembali bersih dan tertata setelah acara selesai.",
    ],
  },
  {
    role: "Ketentuan Umum Seluruh Panitia",
    tasks: [
      "Setiap panitia wajib melaksanakan tugas dan tanggung jawab sesuai bidang masing-masing.",
      "Setiap koordinator seksi bertanggung jawab mengoordinasikan dan mengawasi anggota seksi.",
      "Setiap seksi wajib berkoordinasi dengan ketua panitia dalam setiap pelaksanaan tugas.",
      "Setiap permasalahan selama persiapan maupun pelaksanaan kegiatan wajib dikomunikasikan kepada ketua panitia.",
      "Seluruh panitia wajib menjaga kekompakan, kedisiplinan, tanggung jawab, dan kerja sama demi kelancaran Festival Qur'an Al-Azhfar Ke-3 Tahun 2026.",
    ],
  },
];

export const faq = [
  { q: "Siapa saja yang boleh ikut?", a: "Utusan pangkalan (SD/MI sederajat atau TPQ, usia murid TPQ maksimal 15 tahun) maupun peserta individu dengan usia maksimal 15 tahun. Lomba Kaligrafi juga membuka kategori SMP/MTs sederajat." },
  { q: "Berapa lomba yang boleh diikuti?", a: "Setiap peserta boleh mengikuti maksimal 2 kriteria lomba. Setiap pangkalan boleh mengutus maksimal 2 peserta pada kriteria lomba yang sama." },
  { q: "Berapa biaya partisipasinya?", a: "Rp10.000 per individu." },
  { q: "Apa beda kategori Ummi dan Umum?", a: "Pada Tartil dan Tahfidz, kategori Ummi dibagi menurut jilid (Jilid 1–4 dan Jilid 5 – Al-Qur'an), sedangkan kategori Umum dibagi menurut usia." },
  { q: "Bagaimana cara mendaftar?", a: "Hubungi Ustadzah Puput (0823-9323-4714) atau Ustadzah Wahyuni (0823-4955-9903) lewat WhatsApp." },
];

// ─────────── GALERI FQA KE-2 (2025) ───────────
// Foto pilihan dari folder Google Drive panitia; foto lengkap ada di driveUrl.
export const fqa2 = {
  title: "Festival Qur'an Al-Azhfar ke-2",
  date: "Ahad, 21 Desember 2025 · 1 Rajab 1447 H",
  theme: "Membangun Generasi Cinta Qur'an, Cerdas dan Berprestasi",
  venue: "MIST Al-Azhfar, Gorontalo Utara",
  driveUrl: "https://drive.google.com/drive/folders/1w2GhC3_hvjUIk2p79CTsAbZLX0a6Hx8y",
  totalPhotos: 238,
  totalVideos: 16,
  photos: [
    { src: "/foto/fqa-2/02-tamu-dan-peserta.jpg", caption: "Tamu undangan, peserta, dan pendamping memenuhi tenda acara" },
    { src: "/foto/fqa-2/10-peserta-tahfidz.jpg", caption: "Peserta lomba Tahfidz siap tampil" },
    { src: "/foto/fqa-2/05-sambutan-panitia.jpg", caption: "Sambutan pembukaan FQA 2025" },
    { src: "/foto/fqa-2/03-mc-membuka-acara.jpg", caption: "Pembawa acara membuka festival" },
    { src: "/foto/fqa-2/14-dewan-juri-tahfidz.jpg", caption: "Dewan juri Tahfidz Qur'an menguji peserta" },
    { src: "/foto/fqa-2/12-peserta-tampil.jpg", caption: "Peserta tampil di panggung utama" },
    { src: "/foto/fqa-2/11-piala-juara-umum.jpg", caption: "Piala Juara Umum dan para tamu kehormatan" },
    { src: "/foto/fqa-2/09-peserta-dan-pendamping.jpg", caption: "Peserta Da'i Cilik dan Cerdas Cermat bersiap" },
    { src: "/foto/fqa-2/16-dewan-juri-dai-cilik.jpg", caption: "Dewan juri Da'i Cilik" },
    { src: "/foto/fqa-2/17-penyerahan-piala-tartil.jpg", caption: "Penyerahan piala Juara 2 Lomba Tartil" },
    { src: "/foto/fqa-2/18-juara-cerdas-cermat.jpg", caption: "Juara 3 Lomba Cerdas Cermat" },
    { src: "/foto/fqa-2/07-pembacaan-di-mimbar.jpg", caption: "Pembacaan di mimbar utama" },
    { src: "/foto/fqa-2/13-peserta-siang-hari.jpg", caption: "Peserta menunggu giliran pada sesi siang" },
    { src: "/foto/fqa-2/04-sambutan.jpg", caption: "Sambutan di panggung festival" },
    { src: "/foto/fqa-2/08-peserta-menunggu.jpg", caption: "Peserta berbaju putih menunggu giliran" },
    { src: "/foto/fqa-2/15-suasana-penonton.jpg", caption: "Suasana penonton dan keluarga peserta" },
    { src: "/foto/fqa-2/06-mc-di-panggung.jpg", caption: "Pembawa acara memandu jalannya lomba" },
    { src: "/foto/fqa-2/01-mc-acara.jpg", caption: "Para pembawa acara FQA 2025" },
  ],
};
