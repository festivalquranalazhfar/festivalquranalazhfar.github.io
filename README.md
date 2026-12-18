# 🌙 Festival Quran Al-Azhfar (FQA) 2026

Situs resmi **Festival Quran Al-Azhfar (FQA)** — 19–20 Desember 2026, MIST Al-Azhfar, Gorontalo Utara. Tingkat TPQ, SD/MI, SMP/MTs. Tema Islami (hijau zamrud & emas, pola bintang delapan, lentera, siluet masjid), dengan tombol tema gelap/terang.
Dibuat dengan **Next.js + Tailwind CSS + TypeScript**, di-hosting gratis di **GitHub Pages**. Fondasinya sama dengan situs `mancingalazhfar.github.io`.

## Halaman

| Halaman        | Isi                                                                   |
|----------------|-----------------------------------------------------------------------|
| `/`            | Hero + hitung mundur, logo penyelenggara, tentang & tujuan, 8 cabang lomba, jadwal ringkas, galeri, FAQ |
| `/tentang`     | Latar belakang, 6 tujuan, penutup (dari Juknis FQA 2026)               |
| `/lomba`       | 8 cabang lomba: peserta, kategori, materi, teknis, kriteria penilaian |
| `/jadwal`      | Tabel waktu & tempat pelaksanaan 19–20 Desember 2026                  |
| `/pendaftaran` | Persyaratan umum peserta, tahapan registrasi, kontak WhatsApp panitia |
| `/panitia`     | Struktur panitia (SK Yayasan) dan tugas tiap bidang                   |
| `/galeri`      | Galeri foto otomatis dari `public/foto/galeri/`                       |

Sumber isi: Juknis FQA 2026 dan pamflet resmi. Anggaran festival sengaja tidak dimuat.

## ✏️ Mengubah isi

Hampir semua isi ada di **`src/data/festival.ts`**:

- **Tanggal festival** → `startDate` (mis. `"2027-01-23T08:00:00+08:00"`) dan `dateLabel` (mis. `"23–25 Januari 2027"`). Saat `startDate` diisi, hitung mundur di beranda aktif otomatis.
- **Tempat, kontak WhatsApp/Instagram, link Google Form** → `venue`, `whatsapp`, `instagram`, `registrationUrl`
- **Cabang lomba, jadwal, syarat, FAQ, statistik** → `competitions`, `schedule`, `requirements`, `faq`, `stats`
- **Foto** → taruh di `public/foto/galeri/`, push, galeri otomatis ter-update (nama file berawalan tanggal tampil paling depan)

## Menjalankan di komputer

```bash
npm install
npm run dev
```

## 🚀 Hosting di GitHub Pages

1. Buat repo baru (kosong) bernama `festivalquranalazhfar`.
2. Upload kodenya:
   ```bash
   git remote add origin https://github.com/USERNAME/festivalquranalazhfar.git
   git push -u origin main
   ```
3. Repo → **Settings → Pages → Source: GitHub Actions**.
4. Tunggu 1–2 menit. Situs tampil di `https://USERNAME.github.io/festivalquranalazhfar/`

Base path diatur otomatis oleh workflow `.github/workflows/deploy.yml`.
