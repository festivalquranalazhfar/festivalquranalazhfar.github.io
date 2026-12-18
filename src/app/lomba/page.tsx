import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/Section";
import { competitions, festival } from "@/data/festival";

export const metadata: Metadata = { title: "Kategori Lomba" };

export default function LombaPage() {
  return (
    <>
      <PageHeader emoji="📖" arabic="مسابقة القرآن" title="Kategori Lomba" subtitle={`8 lomba untuk tingkat ${festival.levels.join(", ")} · ${festival.dateLabel} · ${festival.venue}`} />

      <div className="mx-auto max-w-5xl px-4 py-12">
        <div className="overflow-hidden rounded-3xl border border-gold-300/50 bg-white shadow-sm dark:border-teal-900 dark:bg-teal-950/60">
          <div className="grid grid-cols-[1fr_auto] bg-gradient-to-r from-teal-900 to-teal-800 px-6 py-3 text-xs font-semibold uppercase tracking-widest text-gold-200">
            <span>Lomba</span>
            <span>Kategori</span>
          </div>
          <ul>
            {competitions.map((c) => (
              <li key={c.slug} id={c.slug} className="scroll-mt-24 border-t border-gold-300/30 px-6 py-5 first:border-t-0 dark:border-teal-900">
                <div className="flex items-start gap-4">
                  <span className="text-3xl">{c.emoji}</span>
                  <div className="flex-1">
                    <h2 className="flex flex-wrap items-baseline gap-x-3 font-display text-2xl font-semibold text-teal-950 dark:text-teal-50">
                      {c.title}
                      <span className="font-arabic text-xl text-gold-600 dark:text-gold-300" lang="ar">{c.arabic}</span>
                    </h2>
                    <p className="mt-1 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{c.desc}</p>
                  </div>
                  <div className="flex shrink-0 flex-col items-end gap-1.5 sm:flex-row">
                    {c.divisions.map((d) => (
                      <span key={d} className="rounded-full bg-gold-300 px-3 py-1 text-xs font-semibold text-teal-950">{d}</span>
                    ))}
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-6 rounded-3xl border border-amber-300 bg-amber-50 p-5 text-sm leading-relaxed text-amber-900 dark:border-amber-900 dark:bg-amber-950/50 dark:text-amber-100">
          ℹ️ Ketentuan teknis tiap lomba (durasi, materi, dan penilaian) disampaikan oleh panitia. Tanyakan langsung kepada {festival.contactName} di{" "}
          <strong>{festival.phone}</strong>.
        </div>

        <Link href="/pendaftaran" className="mt-8 inline-block rounded-full bg-teal-800 px-6 py-3 font-semibold text-white hover:bg-teal-700">
          Daftar sekarang →
        </Link>
      </div>
    </>
  );
}
