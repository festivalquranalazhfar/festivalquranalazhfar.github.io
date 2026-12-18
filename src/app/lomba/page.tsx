import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/Section";
import { competitions } from "@/data/festival";

export const metadata: Metadata = { title: "Cabang Lomba" };

export default function LombaPage() {
  return (
    <>
      <PageHeader emoji="📖" arabic="مسابقة القرآن" title="Cabang Lomba" subtitle="Ketentuan, golongan usia, dan kriteria penilaian setiap cabang lomba." />

      <nav className="mx-auto flex max-w-5xl flex-wrap gap-2 px-4 pt-4">
        {competitions.map((c) => (
          <a key={c.slug} href={`#${c.slug}`} className="rounded-full border border-gold-300/60 bg-white px-3 py-1.5 text-sm text-emerald-900 hover:bg-gold-200/40 dark:border-emerald-800 dark:bg-emerald-950 dark:text-emerald-100">
            {c.emoji} {c.title}
          </a>
        ))}
      </nav>

      <div className="mx-auto max-w-5xl space-y-6 px-4 py-12">
        {competitions.map((c) => (
          <article key={c.slug} id={c.slug} className="scroll-mt-24 overflow-hidden rounded-3xl border border-gold-300/40 bg-white dark:border-emerald-900 dark:bg-emerald-950/60">
            <header className="flex items-center gap-4 border-b border-gold-300/30 bg-gradient-to-r from-emerald-900 to-emerald-800 px-6 py-5 text-white dark:border-emerald-900">
              <span className="text-4xl">{c.emoji}</span>
              <div className="flex-1">
                <h2 className="font-display text-3xl font-semibold">{c.title}</h2>
                <p className="text-sm text-emerald-100/80">{c.desc}</p>
              </div>
              <span className="font-arabic hidden text-4xl text-gold-300 sm:block" lang="ar">{c.arabic}</span>
            </header>
            <div className="grid gap-6 p-6 md:grid-cols-3">
              {[
                { title: "Golongan", items: c.categories },
                { title: "Ketentuan", items: c.rules },
                { title: "Kriteria penilaian", items: c.criteria },
              ].map((col) => (
                <div key={col.title}>
                  <h3 className="mb-2 text-xs font-semibold uppercase tracking-widest text-gold-600 dark:text-gold-400">{col.title}</h3>
                  <ul className="space-y-1.5 text-sm text-slate-700 dark:text-slate-300">
                    {col.items.map((it) => (
                      <li key={it} className="flex gap-2"><span className="text-gold-500">✦</span>{it}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </article>
        ))}

        <div className="rounded-3xl border border-amber-300 bg-amber-50 p-5 text-sm leading-relaxed text-amber-900 dark:border-amber-900 dark:bg-amber-950/50 dark:text-amber-100">
          ⚖️ Keputusan dewan hakim bersifat mutlak dan tidak dapat diganggu gugat. Panitia berhak mengubah ketentuan jika diperlukan;
          perubahan akan diumumkan di situs ini.
        </div>

        <Link href="/pendaftaran" className="inline-block rounded-full bg-emerald-800 px-6 py-3 font-semibold text-white hover:bg-emerald-700">
          Daftar sekarang →
        </Link>
      </div>
    </>
  );
}
