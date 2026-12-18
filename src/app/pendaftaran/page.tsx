import type { Metadata } from "next";
import Link from "next/link";
import { Card, PageHeader, SectionTitle, Steps } from "@/components/Section";
import { festival, registrationSteps, requirements } from "@/data/festival";

export const metadata: Metadata = { title: "Pendaftaran" };

export default function PendaftaranPage() {
  const wa = festival.whatsapp
    ? `https://wa.me/${festival.whatsapp}?text=${encodeURIComponent(`Assalamu'alaikum, saya ingin mendaftar ${festival.name}.`)}`
    : "";

  return (
    <>
      <PageHeader emoji="📝" arabic="التسجيل" title="Pendaftaran Peserta" subtitle={`Gratis untuk semua cabang. Batas pendaftaran: ${festival.registrationDeadline}.`} />

      <div className="mx-auto max-w-5xl px-4 py-14">
        <SectionTitle eyebrow="Alur" title="Cara mendaftar" />
        <Steps items={registrationSteps} />

        <div className="mt-14 grid gap-5 md:grid-cols-2">
          <Card title="Syarat umum peserta" emoji="📋">
            <ul className="space-y-1.5">
              {requirements.map((r) => (
                <li key={r} className="flex gap-2"><span className="text-gold-500">✦</span>{r}</li>
              ))}
            </ul>
          </Card>
          <Card title="Informasi penting" emoji="🕌">
            <ul className="space-y-1.5">
              <li><strong>Waktu:</strong> {festival.dateLabel}</li>
              <li><strong>Tempat:</strong> {festival.venue}</li>
              <li><strong>Wilayah:</strong> {festival.city}</li>
              <li><strong>Penyelenggara:</strong> {festival.organizer}</li>
            </ul>
          </Card>
        </div>

        <div className="arch relative mt-14 overflow-hidden bg-gradient-to-b from-emerald-800 to-emerald-950 px-6 pb-12 pt-24 text-center text-white">
          <div className="pattern-star absolute inset-0 opacity-[0.07]" />
          <div className="relative">
            <h2 className="font-display text-4xl font-semibold">Siap mendaftar?</h2>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              {festival.registrationUrl && (
                <a href={festival.registrationUrl} className="rounded-full bg-gold-300 px-6 py-3 font-semibold text-emerald-950 hover:bg-gold-200">
                  Isi formulir online
                </a>
              )}
              {wa && (
                <a href={wa} className="rounded-full px-6 py-3 font-medium ring-1 ring-gold-300/60 hover:bg-white/10">
                  Daftar via WhatsApp
                </a>
              )}
              {!festival.registrationUrl && !wa && (
                <p className="max-w-md text-emerald-100/80">Formulir pendaftaran akan segera dibuka. Pantau terus halaman ini, insyaAllah.</p>
              )}
            </div>
            <Link href="/lomba" className="mt-6 inline-block text-sm text-gold-200 hover:text-white">Baca ketentuan lomba dulu →</Link>
          </div>
        </div>
      </div>
    </>
  );
}
