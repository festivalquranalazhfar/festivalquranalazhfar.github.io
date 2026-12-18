import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader, SectionTitle, Steps } from "@/components/Section";
import { festival, registrationSteps, requirements } from "@/data/festival";
import { withBase } from "@/lib/basePath";

export const metadata: Metadata = { title: "Peserta & Pendaftaran" };

export default function PendaftaranPage() {
  const msg = encodeURIComponent(`Assalamu'alaikum, saya ingin mendaftar ${festival.name} (FQA) 2026.`);

  return (
    <>
      <PageHeader emoji="📝" arabic="المشاركون" title="Peserta & Pendaftaran" subtitle={`Biaya partisipasi ${festival.fee} · ${festival.dateLabel} · ${festival.venue}`} />

      <div className="mx-auto max-w-5xl px-4 py-14">
        <SectionTitle eyebrow="Peserta" title="Persyaratan umum" />
        <ol className="grid gap-3 md:grid-cols-2">
          {requirements.map((r, i) => (
            <li key={r} className="flex gap-3 rounded-2xl border border-gold-300/40 bg-white p-4 text-sm leading-relaxed text-slate-700 dark:border-green-900 dark:bg-green-950/60 dark:text-slate-300">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-green-800 text-xs font-bold text-white">{i + 1}</span>
              {r}
            </li>
          ))}
        </ol>

        <div className="mt-16">
          <SectionTitle eyebrow="Registrasi" title="Tahapan registrasi FQA 2026" />
          <Steps items={registrationSteps} />
        </div>

        <div className="mt-16 grid items-start gap-8 md:grid-cols-[1fr_1.1fr]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={withBase(festival.poster)} alt="Pamflet Festival Qur'an Al-Azhfar 2026" className="w-full rounded-3xl shadow-lg ring-1 ring-gold-300/50" />
          <div className="space-y-4">
            <h2 className="font-display text-3xl font-semibold text-green-950 dark:text-green-50">Hubungi panitia pendaftaran</h2>
            {festival.contacts.map((c) => (
              <a
                key={c.phone}
                href={`https://wa.me/${c.whatsapp}?text=${msg}`}
                className="flex items-center justify-between gap-4 rounded-3xl bg-gradient-to-r from-green-800 to-green-600 p-5 text-white shadow transition hover:-translate-y-0.5"
              >
                <span>
                  <span className="block font-display text-2xl font-semibold">{c.name}</span>
                  <span className="text-sm text-green-50/90">{c.phone}</span>
                </span>
                <span className="rounded-full bg-gold-300 px-4 py-2 text-sm font-semibold text-green-950">💬 WhatsApp</span>
              </a>
            ))}
            <a href={`https://instagram.com/${festival.instagram}`} className="block rounded-3xl border border-gold-300/50 bg-white p-5 text-green-900 hover:bg-gold-200/30 dark:border-green-900 dark:bg-green-950/60 dark:text-gold-200">
              📷 Info terbaru di Instagram <strong>@{festival.instagram}</strong>
            </a>
            {festival.registrationUrl && (
              <a href={festival.registrationUrl} className="block rounded-3xl bg-gold-300 p-5 text-center font-semibold text-green-950 hover:bg-gold-200">Isi formulir online</a>
            )}
            <Link href="/lomba" className="inline-block pt-2 text-sm font-medium text-green-800 hover:text-gold-600 dark:text-gold-300">Baca ketentuan tiap lomba →</Link>
          </div>
        </div>
      </div>
    </>
  );
}
