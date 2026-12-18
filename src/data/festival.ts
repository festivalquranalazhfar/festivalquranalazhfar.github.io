// ✏️ Semua isi utama situs ada di file ini. Ubah sesuai data festival yang sebenarnya.

export const festival = {
  name: "Festival Qur'an Al-Azhfar",
  shortName: "FQA",
  edition: "Tahun 1448 H",
  theme: "Membumikan Al-Qur'an, Menerangi Generasi",
  tagline:
    "Panggung bagi para penghafal, pelantun, dan pecinta Al-Qur'an di Gorontalo Utara — merayakan kalam Allah dengan suara, tulisan, dan akhlak.",
  organizer: "Keluarga Besar Al-Azhfar",
  madeBy: "King Iman",

  // Tanggal & jam acara (zona WITA = +08:00), mis. "2027-01-23T08:00:00+08:00".
  // Biarkan "" jika belum pasti → situs menampilkan "Segera diumumkan".
  startDate: "",
  dateLabel: "Segera diumumkan",
  registrationDeadline: "Segera diumumkan",

  venue: "Lokasi segera diumumkan",
  city: "Kabupaten Gorontalo Utara, Provinsi Gorontalo",

  // Kontak. Kosongkan ("") jika tidak ingin ditampilkan.
  // WhatsApp: format internasional tanpa + atau 0 di depan, mis. "6281234567890"
  whatsapp: "",
  instagram: "",
  // Link formulir pendaftaran online (mis. Google Form). Kosongkan jika belum ada.
  registrationUrl: "",
};

export const nav = [
  { href: "/", emoji: "🕌", title: "Beranda" },
  { href: "/lomba", emoji: "📖", title: "Cabang Lomba" },
  { href: "/jadwal", emoji: "🗓️", title: "Jadwal" },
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
  { label: "Cabang lomba", value: "7" },
  { label: "Hari festival", value: "3" },
  { label: "Kategori usia", value: "Anak – Dewasa" },
  { label: "Biaya pendaftaran", value: "Gratis" },
];

export type Competition = {
  slug: string;
  emoji: string;
  title: string;
  arabic: string;
  desc: string;
  categories: string[];
  rules: string[];
  criteria: string[];
};

export const competitions: Competition[] = [
  {
    slug: "tilawah",
    emoji: "🎙️",
    title: "Tilawah Al-Qur'an",
    arabic: "تلاوة",
    desc: "Membaca Al-Qur'an dengan lagu (nagham) yang indah, tajwid yang tepat, dan fashahah yang fasih.",
    categories: ["Anak-anak (maks. 14 tahun)", "Remaja (maks. 24 tahun)", "Dewasa (maks. 40 tahun)"],
    rules: ["Durasi 7 menit", "Maqra' (ayat) ditentukan panitia lewat undian", "Minimal membawakan 3 lagu"],
    criteria: ["Tajwid", "Fashahah & adab", "Suara", "Lagu (nagham)"],
  },
  {
    slug: "tartil",
    emoji: "🌙",
    title: "Tartil Al-Qur'an",
    arabic: "ترتيل",
    desc: "Membaca Al-Qur'an secara perlahan dan jelas tanpa lagu, menonjolkan ketepatan tajwid dan makhraj.",
    categories: ["Anak-anak (maks. 12 tahun)"],
    rules: ["Durasi 5 menit", "Bacaan murattal, tanpa lagu", "Maqra' diundi sebelum tampil"],
    criteria: ["Tajwid", "Makharijul huruf", "Kelancaran", "Adab membaca"],
  },
  {
    slug: "tahfidz",
    emoji: "🧠",
    title: "Tahfidz Al-Qur'an",
    arabic: "تحفيظ",
    desc: "Uji hafalan Al-Qur'an: peserta melanjutkan ayat yang dibacakan juri secara acak.",
    categories: ["1 Juz (Juz 30)", "5 Juz", "10 Juz", "30 Juz"],
    rules: ["3 soal sambung ayat dari juri", "Setiap soal dibaca ±1 halaman", "Peringatan juri mengurangi nilai"],
    criteria: ["Kelancaran hafalan", "Tajwid", "Fashahah"],
  },
  {
    slug: "kaligrafi",
    emoji: "🖋️",
    title: "Kaligrafi (Khat)",
    arabic: "خط",
    desc: "Menulis ayat Al-Qur'an dengan kaidah khat yang indah, mulai dari naskah hingga hiasan mushaf.",
    categories: ["Naskah (Naskhi & Tsuluts)", "Hiasan Mushaf", "Dekorasi"],
    rules: ["Waktu pengerjaan 4–6 jam", "Kertas disediakan panitia", "Alat tulis & cat dibawa peserta"],
    criteria: ["Kaidah khat", "Keindahan & komposisi", "Kebersihan", "Ketepatan teks ayat"],
  },
  {
    slug: "azan",
    emoji: "📣",
    title: "Lomba Azan",
    arabic: "أذان",
    desc: "Mengumandangkan azan dengan suara merdu, makhraj yang benar, dan penuh penghayatan.",
    categories: ["Anak-anak (maks. 12 tahun)", "Remaja (maks. 20 tahun)"],
    rules: ["Azan lengkap dengan doa setelah azan", "Tanpa pengeras suara pribadi", "Berpakaian muslim rapi"],
    criteria: ["Makhraj & tajwid", "Suara", "Irama", "Penghayatan"],
  },
  {
    slug: "cerdas-cermat",
    emoji: "💡",
    title: "Cerdas Cermat Al-Qur'an",
    arabic: "مسابقة",
    desc: "Adu pengetahuan beregu seputar isi kandungan Al-Qur'an, sejarah turunnya, dan ilmu tajwid.",
    categories: ["Tingkat SD/MI (tim 3 orang)", "Tingkat SMP/MTs (tim 3 orang)"],
    rules: ["Babak penyisihan tertulis", "Final: soal wajib, rebutan, dan lemparan", "Satu tim mewakili satu lembaga"],
    criteria: ["Ketepatan jawaban", "Kecepatan", "Kerja sama tim"],
  },
  {
    slug: "hadroh",
    emoji: "🥁",
    title: "Hadroh & Shalawat",
    arabic: "حضرة",
    desc: "Penampilan grup rebana membawakan shalawat Nabi dengan aransemen yang harmonis.",
    categories: ["Grup (5–12 orang)"],
    rules: ["Durasi 10 menit", "Membawakan 1 lagu wajib & 1 lagu pilihan", "Alat musik dibawa sendiri"],
    criteria: ["Vokal", "Harmonisasi pukulan", "Kekompakan", "Penampilan"],
  },
];

export const schedule = [
  {
    day: "Hari 1",
    title: "Pembukaan",
    items: [
      { time: "07.30", title: "Registrasi ulang peserta", place: "Meja panitia" },
      { time: "08.30", title: "Pembukaan & tilawah pembuka", place: "Panggung utama" },
      { time: "10.00", title: "Tartil & Azan (anak-anak)", place: "Panggung utama" },
      { time: "13.30", title: "Kaligrafi (semua golongan)", place: "Aula" },
      { time: "19.30", title: "Malam tilawah & tabligh akbar", place: "Panggung utama" },
    ],
  },
  {
    day: "Hari 2",
    title: "Babak Penyisihan",
    items: [
      { time: "08.00", title: "Tahfidz 1 & 5 Juz", place: "Ruang A" },
      { time: "08.00", title: "Cerdas cermat — penyisihan tertulis", place: "Ruang B" },
      { time: "13.30", title: "Tilawah anak & remaja", place: "Panggung utama" },
      { time: "16.00", title: "Azan remaja", place: "Panggung utama" },
      { time: "19.30", title: "Festival hadroh & shalawat", place: "Panggung utama" },
    ],
  },
  {
    day: "Hari 3",
    title: "Final & Penutupan",
    items: [
      { time: "08.00", title: "Tahfidz 10 & 30 Juz", place: "Ruang A" },
      { time: "09.00", title: "Final cerdas cermat", place: "Panggung utama" },
      { time: "13.30", title: "Tilawah dewasa", place: "Panggung utama" },
      { time: "19.30", title: "Pengumuman juara & penutupan", place: "Panggung utama" },
    ],
  },
];

export const registrationSteps = [
  { title: "Pilih cabang lomba", desc: "Baca ketentuan tiap cabang dan pastikan usia sesuai golongan." },
  { title: "Siapkan berkas", desc: "Fotokopi akta/KTP/kartu pelajar, pas foto 3×4, dan surat rekomendasi lembaga (jika ada)." },
  { title: "Isi formulir", desc: "Daftar lewat formulir online atau hubungi panitia via WhatsApp." },
  { title: "Registrasi ulang", desc: "Datang di hari pertama, tunjukkan bukti pendaftaran, dan ambil nomor peserta." },
];

export const requirements = [
  "Beragama Islam dan berdomisili di Provinsi Gorontalo",
  "Usia sesuai golongan pada hari pelaksanaan",
  "Setiap peserta hanya boleh mengikuti satu cabang lomba perorangan",
  "Berpakaian muslim/muslimah yang rapi dan sopan",
  "Bersedia mematuhi keputusan dewan hakim yang bersifat mutlak",
];

export const faq = [
  { q: "Apakah ada biaya pendaftaran?", a: "Tidak. Pendaftaran festival ini gratis untuk semua cabang lomba." },
  { q: "Boleh ikut lebih dari satu cabang?", a: "Boleh mengikuti satu cabang perorangan ditambah satu cabang beregu (cerdas cermat atau hadroh)." },
  { q: "Bagaimana maqra' ditentukan?", a: "Untuk tilawah dan tartil, maqra' diundi panitia di hadapan peserta sebelum tampil." },
  { q: "Apakah ada hadiah?", a: "Juara 1–3 setiap golongan mendapat piala, piagam, dan uang pembinaan. Semua peserta mendapat sertifikat." },
];
