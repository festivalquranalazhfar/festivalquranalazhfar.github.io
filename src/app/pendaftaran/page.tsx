import type { Metadata } from "next";
import Link from "next/link";
import { Card, PageHeader, SectionTitle, Steps } from "@/components/Section";
import { competitions, festival, registrationSteps } from "@/data/festival";
import { withBase } from "@/lib/basePath";

export const metadata: Metadata = { title: "Pendaftaran" };

export default function PendaftaranPage() {
  const wa = `https://wa.me/${festival.whatsapp}?text=${encodeURIComponent(`Assalamu'alaikum Ustadzah Puput, saya ingin mendaftar ${festival.name} (FQA).`)}`;

  return (
    <>
      <PageHeader emoji="📝" arabic="التسجيل" title="Pendaftaran Peserta" subtitle={`Tingkat ${festival.levels.join(", ")} · ${festival.dateLabel} · ${festival.venue}`} />

      <div className="mx-auto max-w-5xl px-4 py-14">
        <SectionTitle eyebrow="Alur" title="Cara mendaftar" />
        <Steps items={registrationSteps} />

        <div className="mt-14 grid items-start gap-8 md:grid-cols-[1fr_1.1fr]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={withBase(festival.poster)} alt="Pamflet Festival Quran Al-Azhfar 2026" className="w-full rounded-3xl shadow-lg ring-1 ring-gold-300/50" />
          <div className="space-y-5">
            <Card title="Kategori lomba" emoji="📖">
              <ul className="grid grid-cols-2 gap-x-4 gap-y-1">
                {competitions.map((c) => (
                  <li key={c.slug}>
                    {c.emoji} {c.title} <span className="text-xs text-gold-600 dark:text-gold-400">({c.divisions.join(" & ")})</span>
                  </li>
                ))}
              </ul>
            </Card>
            <Card title="Informasi penting" emoji="🕌">
              <ul className="space-y-1.5">
                <li><strong>Waktu:</strong> {festival.dateLabel}</li>
                <li><strong>Tempat:</strong> {festival.venue}</li>
                <li><strong>Tingkat:</strong> {festival.levels.join(", ")}</li>
                <li><strong>Kontak:</strong> {festival.contactName} · {festival.phone}</li>
                <li><strong>Instagram:</strong> @{festival.instagram}</li>
              </ul>
            </Card>
          </div>
        </div>

        <div className="arch relative mt-14 overflow-hidden bg-gradient-to-b from-teal-800 to-teal-950 px-6 pb-12 pt-24 text-center text-white">
          <div className="pattern-star absolute inset-0 opacity-[0.07]" />
          <div className="relative">
            <h2 className="font-display text-4xl font-semibold">Daftar sekarang</h2>
            <p className="mt-2 text-teal-100/80">Hubungi {festival.contactName} lewat WhatsApp</p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <a href={wa} className="rounded-full bg-gold-300 px-6 py-3 font-semibold text-teal-950 hover:bg-gold-200">
                💬 WhatsApp {festival.phone}
              </a>
              {festival.registrationUrl && (
                <a href={festival.registrationUrl} className="rounded-full px-6 py-3 font-medium ring-1 ring-gold-300/60 hover:bg-white/10">
                  Isi formulir online
                </a>
              )}
              <a href={`https://instagram.com/${festival.instagram}`} className="rounded-full px-6 py-3 font-medium ring-1 ring-gold-300/60 hover:bg-white/10">
                📷 @{festival.instagram}
              </a>
            </div>
            <Link href="/lomba" className="mt-6 inline-block text-sm text-gold-200 hover:text-white">Lihat kategori lomba →</Link>
          </div>
        </div>
      </div>
    </>
  );
}
