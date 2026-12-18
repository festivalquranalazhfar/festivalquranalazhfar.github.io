import Link from "next/link";
import Countdown from "@/components/Countdown";
import MotifBand from "@/components/MotifBand";
import { Crescent, Lantern, MosqueSkyline, Star8 } from "@/components/Ornaments";
import { Eyebrow, QuoteBlock, SectionTitle } from "@/components/Section";
import { competitions, faq, festival, fqa2, goals, hadith, logos, schedule, stats, verse } from "@/data/festival";
import { withBase } from "@/lib/basePath";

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
  const wa = `https://wa.me/${festival.contacts[0].whatsapp}`;

  return (
    <>
      {/* ───────── HERO ───────── */}
      <section className="relative -mt-[57px] flex min-h-[100svh] items-center overflow-hidden bg-gradient-to-b from-[#052012] via-green-950 to-green-800 text-white">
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
              <Eyebrow light>{festival.edition} · Tingkat TPQ, SD/MI, SMP/MTs</Eyebrow>
            </div>
            <h1 className="font-display text-5xl font-semibold leading-[1.02] sm:text-7xl">
              Festival Qur&apos;an
              <span className="block bg-gradient-to-r from-gold-200 via-gold-300 to-gold-400 bg-clip-text italic text-transparent">Al-Azhfar</span>
            </h1>
            <p className="mt-5 font-display text-2xl text-green-50">
              <span className="font-semibold text-gold-300">{festival.themeLead}</span> <span className="italic">{festival.theme}</span>
            </p>
            <p className="mt-5 max-w-xl leading-relaxed text-green-100/80">{festival.tagline}</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href="/pendaftaran" className="rounded-full bg-gold-300 px-6 py-3 font-semibold text-green-950 shadow-lg shadow-black/30 transition hover:bg-gold-200">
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
              <div className="absolute inset-10 flex items-center justify-center rounded-full bg-white p-2 shadow-[0_0_80px_10px_rgba(240,184,102,0.3)]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={withBase("/logo/fqa.png")} alt="Logo FQA" className="h-full w-full" />
              </div>
            </div>
            <Countdown target={festival.startDate} end={festival.endDate} fallback={festival.dateLabel} />
            <p className="text-center text-sm text-gold-200">📍 {festival.venue} · 🗓️ {festival.dateLabel}</p>
          </div>
        </div>

        <MosqueSkyline className="fill-cream dark:fill-night" />
      </section>

      {/* ───────── STATISTIK ───────── */}
      <section className="relative z-10 mx-auto -mt-4 max-w-6xl px-4">
        <dl className="grid grid-cols-2 overflow-hidden rounded-3xl bg-white shadow-xl shadow-green-950/5 ring-1 ring-gold-300/40 lg:grid-cols-4 dark:bg-green-950 dark:ring-green-900">
          {stats.map((s) => (
            <div key={s.label} className="border-gold-200/60 p-6 odd:border-r lg:border-r lg:last:border-r-0 dark:border-green-900">
              <dt className="text-xs text-slate-500 dark:text-green-200/60">{s.label}</dt>
              <dd className="mt-1 font-display text-3xl font-semibold text-green-900 dark:text-gold-200">{s.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* ───────── LOGO ───────── */}
      <section className="mx-auto max-w-5xl px-4 pt-16">
        <p className="mb-6 text-center text-xs font-semibold uppercase tracking-[0.25em] text-gold-600 dark:text-gold-400">Diselenggarakan bersama</p>
        <ul className="flex flex-wrap items-center justify-center gap-4 sm:gap-6">
          {logos.map((l) => (
            <li key={l.src} className="flex h-24 items-center rounded-2xl bg-white px-5 py-3 shadow-sm ring-1 ring-gold-300/40 sm:h-28">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={withBase(l.src)} alt={l.name} title={l.name} className="h-full w-auto max-w-[180px] object-contain" />
            </li>
          ))}
        </ul>
      </section>

      {/* ───────── AYAT ───────── */}
      <section className="mx-auto max-w-6xl px-4 py-24">
        <p className="ornament-divider mx-auto mb-10 max-w-md"><Star8 className="h-5 w-5" /></p>
        <QuoteBlock {...verse} />
      </section>

      {/* ───────── TENTANG ───────── */}
      <MotifBand className="h-8" />
      <section className="relative overflow-hidden bg-green-900 text-white">
        <div className="pattern-star absolute inset-0 opacity-[0.06]" />
        <div className="relative mx-auto grid max-w-6xl gap-12 px-4 py-24 lg:grid-cols-2 lg:items-center">
          <div>
            <Eyebrow light>Tentang FQA</Eyebrow>
            <h2 className="font-display text-4xl font-semibold sm:text-5xl">Menumbuhkan generasi Qur&apos;ani yang berbudaya dan berakhlaq mulia</h2>
            <p className="mt-5 leading-relaxed text-green-100/85">
              Festival Qur&apos;an Al-Azhfar adalah kegiatan tahunan Pondok Pesantren Al-Azhfar, kini memasuki penyelenggaraan ke-3, sebagai
              wadah pengembangan bakat, penggalian potensi, dan semangat kompetitif yang islami, sekaligus sarana syi&apos;ar dan dakwah Yayasan
              Al-Azhfar.
            </p>
            <ul className="mt-6 grid gap-2 text-sm sm:grid-cols-2">
              {goals.map((g) => (
                <li key={g} className="flex gap-2 text-green-50/90"><span className="text-gold-300">✦</span>{g}</li>
              ))}
            </ul>
            <Link href="/tentang" className="mt-6 inline-block text-sm font-medium text-gold-300 hover:text-gold-200">Selengkapnya →</Link>
          </div>
          <div className="space-y-6">
            <figure className="overflow-hidden rounded-3xl ring-1 ring-gold-300/30">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={withBase(festival.coverPhoto)} alt="Para juara Festival Qur'an Al-Azhfar sebelumnya" className="w-full object-cover" />
              <figcaption className="bg-green-950/70 px-4 py-2 text-xs text-green-100/80">Para juara Festival Qur&apos;an Al-Azhfar sebelumnya</figcaption>
            </figure>
            <div className="rounded-3xl border border-gold-300/30 bg-green-950/60 p-6 text-center">
              <p className="font-arabic text-3xl leading-loose text-gold-200" dir="rtl" lang="ar">{hadith.arabic}</p>
              <p className="mt-2 font-display text-lg italic text-green-50">“{hadith.translation}”</p>
              <p className="mt-1 text-sm text-gold-300">— {hadith.source}</p>
            </div>
          </div>
        </div>
      </section>
      <MotifBand className="h-8" />

      {/* ───────── CABANG LOMBA ───────── */}
      <section className="mx-auto max-w-6xl px-4 py-24">
        <SectionTitle eyebrow="Cabang lomba" title="Delapan cabang lomba" desc="Klik salah satu cabang untuk melihat kategori, materi, teknis, dan kriteria penilaiannya." center />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {competitions.map((c) => (
            <Link
              key={c.slug}
              href={`/lomba#${c.slug}`}
              className="arch group border border-gold-300/40 bg-white px-5 pb-6 pt-12 text-center shadow-sm transition hover:-translate-y-1 hover:shadow-lg hover:shadow-gold-500/10 dark:border-green-900 dark:bg-green-950/60"
            >
              <p className="text-4xl">{c.emoji}</p>
              <p className="font-arabic mt-3 text-2xl text-gold-600 dark:text-gold-300" lang="ar">{c.arabic}</p>
              <h3 className="mt-1 font-semibold text-green-950 dark:text-green-50">{c.title}</h3>
              <p className="mt-2 flex flex-wrap justify-center gap-1.5">
                {c.divisions.map((d) => (
                  <span key={d} className="rounded-full bg-gold-200/60 px-2.5 py-0.5 text-xs font-medium text-green-900 dark:bg-gold-500/20 dark:text-gold-200">{d}</span>
                ))}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{c.desc}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* ───────── JADWAL RINGKAS ───────── */}
      <section className="relative bg-green-50/70 dark:bg-green-950/40">
        <div className="pattern-star-dark absolute inset-0 opacity-[0.08] dark:opacity-20" />
        <div className="relative mx-auto max-w-6xl px-4 py-24">
          <SectionTitle eyebrow="Waktu & tempat" title="Dua hari penuh berkah" desc={`${festival.venueFull}, ${festival.city}.`} />
          <div className="grid gap-5 md:grid-cols-3">
            {schedule.map((d) => (
              <div key={d.day} className="rounded-3xl border border-gold-300/40 bg-white p-6 dark:border-green-900 dark:bg-green-950">
                <p className="text-xs font-semibold uppercase tracking-widest text-gold-600 dark:text-gold-400">{d.day}</p>
                <h3 className="mt-1 font-display text-2xl font-semibold text-green-950 dark:text-green-50">{d.date}</h3>
                <ul className="mt-4 space-y-2 text-sm">
                  {d.rows.filter((r) => !r.highlight).slice(0, 4).map((r) => (
                    <li key={r.time} className="flex gap-3">
                      <span className="w-24 shrink-0 font-mono text-xs leading-5 text-green-700 dark:text-green-300">{r.time}</span>
                      <span className="text-slate-700 dark:text-slate-300">{r.items.length > 1 ? `${r.items.length} lomba berlangsung` : r.items[0].title}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <div className="rounded-3xl bg-green-900 p-6 text-white">
              <p className="text-xs font-semibold uppercase tracking-widest text-gold-300">Kontak pendaftaran</p>
              {festival.contacts.map((c) => (
                <p key={c.phone} className="mt-3">
                  <a href={`https://wa.me/${c.whatsapp}`} className="hover:text-gold-200">
                    <span className="block font-display text-xl font-semibold">{c.name}</span>
                    <span className="text-sm text-green-100/85">💬 {c.phone}</span>
                  </a>
                </p>
              ))}
              <p className="mt-3 text-sm text-green-100/85">📷 @{festival.instagram}</p>
            </div>
          </div>
          <Link href="/jadwal" className="mt-8 inline-block font-medium text-green-800 hover:text-gold-600 dark:text-gold-300">Jadwal lengkap →</Link>
        </div>
      </section>

      {/* ───────── GALERI ───────── */}
      <section className="mx-auto max-w-6xl px-4 py-24">
        <SectionTitle eyebrow={`Galeri · ${fqa2.date}`} title="Kilas balik FQA ke-2" desc={`“${fqa2.theme}”`} />
        <div className="columns-2 gap-3 sm:columns-3">
          {fqa2.categories.filter((c) => c.photos.length > 0).slice(0, 6).map((c) => (
            <Link key={c.slug} href={`/galeri#${c.slug}`} className="group relative mb-3 block break-inside-avoid overflow-hidden rounded-2xl ring-1 ring-gold-300/40">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={withBase(c.photos[Math.floor(c.photos.length / 2)].src)} alt={c.title} loading="lazy" className="w-full transition duration-500 group-hover:scale-105" />
              <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 to-transparent px-3 pb-2 pt-8 text-sm font-medium text-white">{c.emoji} {c.title} · {c.photos.length}</span>
            </Link>
          ))}
        </div>
        <Link href="/galeri" className="mt-6 inline-block font-medium text-green-800 hover:text-gold-600 dark:text-gold-300">
          Lihat semua foto per kategori →
        </Link>
      </section>

      {/* ───────── FAQ ───────── */}
      <section className="mx-auto max-w-3xl px-4 pb-24">
        <SectionTitle eyebrow="Tanya jawab" title="Yang sering ditanyakan" center />
        <div className="space-y-3">
          {faq.map((f) => (
            <details key={f.q} className="group rounded-2xl border border-gold-300/40 bg-white p-5 open:shadow-sm dark:border-green-900 dark:bg-green-950/60">
              <summary className="flex cursor-pointer list-none items-center justify-between font-semibold text-green-950 dark:text-green-50">
                {f.q}
                <span className="ml-4 text-gold-500 transition group-open:rotate-45">＋</span>
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* ───────── CTA ───────── */}
      <section className="relative overflow-hidden bg-gradient-to-br from-green-900 to-green-950 text-white">
        <div className="pattern-star absolute inset-0 opacity-[0.07]" />
        <div className="relative mx-auto max-w-4xl px-4 py-20 text-center">
          <Crescent className="mx-auto h-12 w-12 text-gold-300" />
          <h2 className="mt-4 font-display text-4xl font-semibold sm:text-5xl">Jadilah bagian dari generasi Qur&apos;ani</h2>
          <p className="mx-auto mt-4 max-w-xl text-green-100/80">
            Biaya partisipasi {festival.fee}. {festival.dateLabel} · {festival.venue}.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/pendaftaran" className="rounded-full bg-gold-300 px-7 py-3 font-semibold text-green-950 transition hover:bg-gold-200">Cara mendaftar</Link>
            <a href={wa} className="rounded-full px-7 py-3 font-medium ring-1 ring-gold-300/60 hover:bg-white/10">💬 WhatsApp panitia</a>
          </div>
        </div>
      </section>
    </>
  );
}
