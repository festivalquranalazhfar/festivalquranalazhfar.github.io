import Link from "next/link";
import Countdown from "@/components/Countdown";
import { Crescent, Lantern, MosqueSkyline, Star8 } from "@/components/Ornaments";
import PhotoGallery from "@/components/PhotoGallery";
import { Eyebrow, QuoteBlock, SectionTitle } from "@/components/Section";
import { competitions, faq, festival, hadith, schedule, stats, verse } from "@/data/festival";
import { getPhotos } from "@/lib/photos";

const stars = [
  { top: "14%", left: "8%", size: 10, d: 3 },
  { top: "22%", left: "28%", size: 6, d: 4.5 },
  { top: "10%", left: "46%", size: 8, d: 3.8 },
  { top: "30%", left: "62%", size: 5, d: 5 },
  { top: "18%", left: "88%", size: 9, d: 4 },
  { top: "44%", left: "94%", size: 6, d: 3.2 },
  { top: "52%", left: "4%", size: 7, d: 4.2 },
];

export default function HomePage() {
  const photos = getPhotos("galeri");

  return (
    <>
      {/* ───────── HERO ───────── */}
      <section className="relative -mt-[57px] flex min-h-[100svh] items-center overflow-hidden bg-gradient-to-b from-[#021712] via-emerald-950 to-emerald-800 text-white">
        <div className="pattern-star absolute inset-0 opacity-[0.06]" />
        {stars.map((s, i) => (
          <span key={i} className="twinkle absolute text-gold-200" style={{ top: s.top, left: s.left, width: s.size, height: s.size, animationDuration: `${s.d}s` }}>
            <Star8 className="h-full w-full" />
          </span>
        ))}
        <div className="pointer-events-none absolute left-[6%] top-[57px] hidden w-10 sm:block"><Lantern /></div>
        <div className="pointer-events-none absolute left-[16%] top-[57px] hidden w-7 opacity-80 md:block"><Lantern delay={1.2} className="h-28" /></div>
        <div className="pointer-events-none absolute right-[6%] top-[57px] w-9 sm:w-12"><Lantern delay={0.6} /></div>
        <div className="pointer-events-none absolute right-[18%] top-[57px] hidden w-7 opacity-80 md:block"><Lantern delay={2} className="h-24" /></div>

        <div className="relative mx-auto grid w-full max-w-6xl items-center gap-12 px-4 pb-44 pt-32 lg:grid-cols-[1.35fr_1fr]">
          <div>
            <p className="font-arabic text-left text-2xl text-gold-300 sm:text-3xl" dir="rtl" lang="ar">بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ</p>
            <div className="mt-6">
              <Eyebrow light>{festival.edition} · Gorontalo Utara</Eyebrow>
            </div>
            <h1 className="font-display text-5xl font-semibold leading-[1.02] sm:text-7xl">
              Festival Qur&apos;an
              <span className="block bg-gradient-to-r from-gold-200 via-gold-300 to-gold-400 bg-clip-text italic text-transparent">
                Al-Azhfar
              </span>
            </h1>
            <p className="mt-4 font-display text-2xl italic text-emerald-100">“{festival.theme}”</p>
            <p className="mt-5 max-w-xl leading-relaxed text-emerald-100/80">{festival.tagline}</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href="/pendaftaran" className="rounded-full bg-gold-300 px-6 py-3 font-semibold text-emerald-950 shadow-lg shadow-black/30 transition hover:bg-gold-200">
                Daftar sekarang
              </Link>
              <Link href="/lomba" className="rounded-full px-6 py-3 font-medium text-white ring-1 ring-gold-300/50 transition hover:bg-white/10">
                Lihat cabang lomba →
              </Link>
            </div>
          </div>

          <div className="space-y-5">
            <div className="relative mx-auto hidden aspect-square w-64 lg:block">
              <div className="absolute inset-0 rotate-45 rounded-[2rem] border border-gold-300/30" />
              <div className="absolute inset-0 rounded-[2rem] border border-gold-300/30" />
              <div className="absolute inset-10 flex items-center justify-center rounded-full bg-gradient-to-br from-gold-200 via-gold-400 to-gold-600 shadow-[0_0_80px_10px_rgba(233,207,133,0.25)]">
                <p className="font-arabic text-6xl text-emerald-950" lang="ar">القرآن</p>
              </div>
            </div>
            <Countdown target={festival.startDate} fallback={festival.dateLabel} />
          </div>
        </div>

        <MosqueSkyline className="fill-cream dark:fill-night" />
      </section>

      {/* ───────── STATISTIK ───────── */}
      <section className="relative z-10 mx-auto -mt-4 max-w-6xl px-4">
        <dl className="grid grid-cols-2 overflow-hidden rounded-3xl bg-white shadow-xl shadow-emerald-950/5 ring-1 ring-gold-300/40 lg:grid-cols-4 dark:bg-emerald-950 dark:ring-emerald-900">
          {stats.map((s) => (
            <div key={s.label} className="border-gold-200/60 p-6 odd:border-r lg:border-r lg:last:border-r-0 dark:border-emerald-900">
              <dt className="text-xs text-slate-500 dark:text-emerald-200/60">{s.label}</dt>
              <dd className="mt-1 font-display text-3xl font-semibold text-emerald-900 dark:text-gold-200">{s.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* ───────── AYAT ───────── */}
      <section className="mx-auto max-w-6xl px-4 py-24">
        <p className="ornament-divider mx-auto mb-10 max-w-md"><Star8 className="h-5 w-5" /></p>
        <QuoteBlock {...verse} />
      </section>

      {/* ───────── TENTANG ───────── */}
      <section className="relative overflow-hidden bg-emerald-900 text-white">
        <div className="pattern-star absolute inset-0 opacity-[0.06]" />
        <div className="relative mx-auto grid max-w-6xl gap-12 px-4 py-24 lg:grid-cols-2 lg:items-center">
          <div>
            <Eyebrow light>Tentang festival</Eyebrow>
            <h2 className="font-display text-4xl font-semibold sm:text-5xl">Merayakan Al-Qur&apos;an bersama keluarga besar Al-Azhfar</h2>
            <p className="mt-5 leading-relaxed text-emerald-100/85">
              {festival.name} adalah ajang tahunan untuk menumbuhkan kecintaan pada Al-Qur&apos;an sejak dini. Anak-anak,
              remaja, hingga orang dewasa berkumpul untuk melantunkan, menghafal, menulis, dan mempelajari kalam Allah dalam suasana
              yang hangat dan penuh ukhuwah.
            </p>
            <p className="mt-4 leading-relaxed text-emerald-100/85">
              Lebih dari sekadar lomba, festival ini adalah syiar: mengajak masyarakat Gorontalo Utara menjadikan Al-Qur&apos;an
              sebagai cahaya dalam kehidupan sehari-hari.
            </p>
          </div>
          <div className="arch relative border border-gold-300/30 bg-emerald-950/60 px-8 pb-10 pt-20 text-center">
            <Crescent className="mx-auto h-14 w-14 text-gold-300" />
            <p className="font-arabic mt-6 text-3xl leading-loose text-gold-200" dir="rtl" lang="ar">{hadith.arabic}</p>
            <p className="mt-4 font-display text-xl italic text-emerald-50">“{hadith.translation}”</p>
            <p className="mt-2 text-sm text-gold-300">— {hadith.source}</p>
          </div>
        </div>
      </section>

      {/* ───────── CABANG LOMBA ───────── */}
      <section className="mx-auto max-w-6xl px-4 py-24">
        <SectionTitle eyebrow="Cabang lomba" title="Tujuh cabang, satu cinta" desc="Dari tilawah hingga hadroh — pilih cabang yang paling sesuai dengan bakatmu." center />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {competitions.map((c) => (
            <Link
              key={c.slug}
              href={`/lomba#${c.slug}`}
              className="arch group border border-gold-300/40 bg-white px-5 pb-6 pt-12 text-center shadow-sm transition hover:-translate-y-1 hover:shadow-lg hover:shadow-gold-500/10 dark:border-emerald-900 dark:bg-emerald-950/60"
            >
              <p className="text-4xl">{c.emoji}</p>
              <p className="font-arabic mt-3 text-2xl text-gold-600 dark:text-gold-300" lang="ar">{c.arabic}</p>
              <h3 className="mt-1 font-semibold text-emerald-950 dark:text-emerald-50">{c.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{c.desc}</p>
            </Link>
          ))}
          <Link
            href="/pendaftaran"
            className="arch flex flex-col items-center justify-center bg-gradient-to-b from-emerald-800 to-emerald-950 px-5 pb-6 pt-12 text-center text-white transition hover:-translate-y-1"
          >
            <Star8 className="h-10 w-10 text-gold-300" />
            <p className="mt-4 font-display text-2xl">Siap berlomba?</p>
            <p className="mt-2 text-sm text-gold-200">Daftar sekarang →</p>
          </Link>
        </div>
      </section>

      {/* ───────── JADWAL RINGKAS ───────── */}
      <section className="relative bg-emerald-50/70 dark:bg-emerald-950/40">
        <div className="pattern-star-dark absolute inset-0 opacity-[0.08] dark:opacity-20" />
        <div className="relative mx-auto max-w-6xl px-4 py-24">
          <SectionTitle eyebrow="Rangkaian acara" title="Tiga hari penuh berkah" />
          <div className="grid gap-5 md:grid-cols-3">
            {schedule.map((d) => (
              <div key={d.day} className="rounded-3xl border border-gold-300/40 bg-white p-6 dark:border-emerald-900 dark:bg-emerald-950">
                <p className="text-xs font-semibold uppercase tracking-widest text-gold-600 dark:text-gold-400">{d.day}</p>
                <h3 className="mt-1 font-display text-2xl font-semibold text-emerald-950 dark:text-emerald-50">{d.title}</h3>
                <ul className="mt-4 space-y-2 text-sm">
                  {d.items.slice(0, 3).map((it) => (
                    <li key={it.time + it.title} className="flex gap-3">
                      <span className="w-12 shrink-0 font-mono text-emerald-700 dark:text-emerald-300">{it.time}</span>
                      <span className="text-slate-700 dark:text-slate-300">{it.title}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <Link href="/jadwal" className="mt-8 inline-block font-medium text-emerald-800 hover:text-gold-600 dark:text-gold-300">
            Jadwal lengkap →
          </Link>
        </div>
      </section>

      {/* ───────── GALERI ───────── */}
      <section className="mx-auto max-w-6xl px-4 py-24">
        <SectionTitle eyebrow="Galeri" title="Momen festival" desc="Dokumentasi kegiatan dari tahun ke tahun." />
        <PhotoGallery photos={photos} limit={6} />
        {photos.length > 6 && (
          <Link href="/galeri" className="mt-6 inline-block font-medium text-emerald-800 hover:text-gold-600 dark:text-gold-300">
            Lihat semua foto →
          </Link>
        )}
      </section>

      {/* ───────── FAQ ───────── */}
      <section className="mx-auto max-w-3xl px-4 pb-24">
        <SectionTitle eyebrow="Tanya jawab" title="Yang sering ditanyakan" center />
        <div className="space-y-3">
          {faq.map((f) => (
            <details key={f.q} className="group rounded-2xl border border-gold-300/40 bg-white p-5 open:shadow-sm dark:border-emerald-900 dark:bg-emerald-950/60">
              <summary className="flex cursor-pointer list-none items-center justify-between font-semibold text-emerald-950 dark:text-emerald-50">
                {f.q}
                <span className="ml-4 text-gold-500 transition group-open:rotate-45">＋</span>
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* ───────── CTA ───────── */}
      <section className="relative overflow-hidden bg-gradient-to-br from-emerald-900 to-emerald-950 text-white">
        <div className="pattern-star absolute inset-0 opacity-[0.07]" />
        <div className="relative mx-auto max-w-4xl px-4 py-20 text-center">
          <Crescent className="mx-auto h-12 w-12 text-gold-300" />
          <h2 className="mt-4 font-display text-4xl font-semibold sm:text-5xl">Jadilah bagian dari cahaya Al-Qur&apos;an</h2>
          <p className="mx-auto mt-4 max-w-xl text-emerald-100/80">Pendaftaran gratis dan terbuka untuk semua usia. Batas pendaftaran: {festival.registrationDeadline}.</p>
          <Link href="/pendaftaran" className="mt-8 inline-block rounded-full bg-gold-300 px-7 py-3 font-semibold text-emerald-950 transition hover:bg-gold-200">
            Daftar sekarang
          </Link>
        </div>
      </section>
    </>
  );
}
