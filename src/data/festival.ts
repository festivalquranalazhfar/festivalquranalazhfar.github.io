// ✏️ Semua isi utama situs ada di file ini (sumber: pamflet resmi FQA 2026).

export const festival = {
  name: "Festival Quran Al-Azhfar",
  shortName: "FQA",
  edition: "FQA 2026",
  theme: "Membumikan Al-Qur'an, Menerangi Generasi",
  tagline:
    "Festival lomba Qur'ani untuk santri TPQ, siswa SD/MI, dan SMP/MTs di Gorontalo Utara — tartil, tahfizh, adzan, dai cilik, dan banyak lagi.",
  organizer: "Yayasan Al-Azhfar Kab. Gorontalo Utara",
  madeBy: "King Iman",

  // Hari pertama (WITA = +08:00) → dipakai untuk hitung mundur di beranda.
  startDate: "2026-12-19T08:00:00+08:00",
  endDate: "2026-12-20T23:59:00+08:00",
  dateLabel: "19–20 Desember 2026",

  venue: "MIST Al-Azhfar",
  city: "Kabupaten Gorontalo Utara, Provinsi Gorontalo",
  levels: ["TPQ", "SD/MI", "SMP/MTs"],

  // Kontak panitia
  contactName: "Ustadzah Puput",
  phone: "082393234714",
  whatsapp: "6282393234714", // format internasional untuk link wa.me
  instagram: "alazhfar.event",
  // Link formulir pendaftaran online (mis. Google Form). Kosongkan jika daftar lewat WhatsApp.
  registrationUrl: "",

  poster: "/foto/pamflet-fqa-2026.jpg",
};

export const logos = [
  { src: "/logo/fqa.png", name: "Festival Quran Al-Azhfar (FQA)" },
  { src: "/logo/ummi.png", name: "Ummi" },
  { src: "/logo/rumah-quran.png", name: "Rumah Qur'an Gorontalo Utara" },
  { src: "/logo/al-azhfar.png", name: "Yayasan Al-Azhfar Kab. Gorontalo Utara" },
];

export const nav = [
  { href: "/", emoji: "🕌", title: "Beranda" },
  { href: "/lomba", emoji: "📖", title: "Kategori Lomba" },
  { href: "/jadwal", emoji: "🗓️", title: "Waktu & Tempat" },
  { href: "/pendaftaran", emoji: "📝", title: "Pendaftaran" },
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
  { label: "Kategori lomba", value: "8" },
  { label: "Tanggal", value: "19–20 Des 2026" },
  { label: "Tingkat", value: "TPQ · SD · SMP" },
  { label: "Tempat", value: "MIST Al-Azhfar" },
];

export type Competition = {
  slug: string;
  emoji: string;
  title: string;
  arabic: string;
  desc: string;
  divisions: string[]; // "Umum" dan/atau "Ummi" sesuai pamflet
};

export const competitions: Competition[] = [
  {
    slug: "tartil",
    emoji: "🌙",
    title: "Tartil",
    arabic: "ترتيل",
    desc: "Membaca Al-Qur'an dengan perlahan, jelas, dan sesuai kaidah tajwid serta makharijul huruf.",
    divisions: ["Umum", "Ummi"],
  },
  {
    slug: "tahfizh",
    emoji: "🧠",
    title: "Tahfizh",
    arabic: "تحفيظ",
    desc: "Uji hafalan Al-Qur'an: melanjutkan ayat yang dibacakan dewan juri dengan lancar dan bertajwid.",
    divisions: ["Umum", "Ummi"],
  },
  {
    slug: "adzan",
    emoji: "📣",
    title: "Adzan",
    arabic: "أذان",
    desc: "Mengumandangkan adzan dengan suara merdu, lafaz yang benar, dan penuh penghayatan.",
    divisions: ["Umum"],
  },
  {
    slug: "dai-cilik",
    emoji: "🎤",
    title: "Dai Cilik",
    arabic: "داعي",
    desc: "Menyampaikan ceramah singkat dengan percaya diri, dalil yang tepat, dan pesan yang menyentuh.",
    divisions: ["Umum"],
  },
  {
    slug: "cerdas-cermat",
    emoji: "💡",
    title: "Cerdas Cermat",
    arabic: "مسابقة",
    desc: "Adu pengetahuan beregu seputar Al-Qur'an, ilmu tajwid, dan wawasan keislaman.",
    divisions: ["Umum"],
  },
  {
    slug: "hafalan-doa",
    emoji: "🤲",
    title: "Hafalan Doa",
    arabic: "دعاء",
    desc: "Melafalkan doa-doa harian dengan hafalan yang lancar dan bacaan yang fasih.",
    divisions: ["Umum"],
  },
  {
    slug: "fashion-show",
    emoji: "👗",
    title: "Fashion Show",
    arabic: "أزياء",
    desc: "Peragaan busana muslim/muslimah yang syar'i, rapi, dan penuh percaya diri.",
    divisions: ["Umum"],
  },
  {
    slug: "kaligrafi",
    emoji: "🖋️",
    title: "Kaligrafi",
    arabic: "خط",
    desc: "Menulis dan menghias ayat atau kalimat thayyibah dengan seni khat yang indah.",
    divisions: ["Umum"],
  },
];

export const days = [
  { day: "Hari 1", date: "Sabtu, 19 Desember 2026" },
  { day: "Hari 2", date: "Ahad, 20 Desember 2026" },
];

export const registrationSteps = [
  { title: "Pilih kategori lomba", desc: "Delapan kategori: Tartil, Tahfizh, Adzan, Dai Cilik, Cerdas Cermat, Hafalan Doa, Fashion Show, dan Kaligrafi." },
  { title: "Cek tingkat peserta", desc: "Terbuka untuk tingkat TPQ, SD/MI, dan SMP/MTs." },
  { title: "Hubungi panitia", desc: "Daftar lewat WhatsApp Ustadzah Puput di 0823-9323-4714." },
  { title: "Hadir di lokasi", desc: "Datang ke MIST Al-Azhfar pada 19–20 Desember 2026." },
];

export const faq = [
  { q: "Siapa saja yang boleh ikut?", a: "Peserta tingkat TPQ, SD/MI, dan SMP/MTs." },
  {
    q: "Apa beda kategori Umum dan Ummi?",
    a: "Tartil dan Tahfizh dibuka dalam dua kategori: Umum dan Ummi. Untuk memastikan kategori yang sesuai bagi peserta, silakan tanyakan kepada panitia.",
  },
  { q: "Kapan dan di mana festival diadakan?", a: "Sabtu–Ahad, 19–20 Desember 2026, di MIST Al-Azhfar, Gorontalo Utara." },
  { q: "Bagaimana cara mendaftar?", a: "Hubungi Ustadzah Puput lewat WhatsApp di 0823-9323-4714. Info terbaru juga ada di Instagram @alazhfar.event." },
];
