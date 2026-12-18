import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/Section";
import { competitions, festival } from "@/data/festival";

export const metadata: Metadata = { title: "Cabang Lomba" };

function Block({ title, items, ordered = false }: { title: string; items: string[]; ordered?: boolean }) {
  return (
    <div>
      <h3 className="mb-2 text-xs font-semibold uppercase tracking-widest text-gold-600 dark:text-gold-400">{title}</h3>
      <ul className="space-y-1.5 text-sm text-slate-700 dark:text-slate-300">
        {items.map((it, i) => (
          <li key={it} className="flex gap-2">
            <span className="shrink-0 text-gold-500">{ordered ? `${i + 1}.` : "✦"}</span>
            {it}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function LombaPage() {
  return (
    <>
      <PageHeader emoji="📖" arabic="مسابقة القرآن" title="Cabang Lomba" subtitle={`Ketentuan pelaksanaan 8 cabang lomba FQA 2026 · ${festival.dateLabel} · ${festival.venue}`} />

      <nav className="mx-auto flex max-w-5xl flex-wrap gap-2 px-4 pt-6">
        {competitions.map((c) => (
          <a key={c.slug} href={`#${c.slug}`} className="rounded-full border border-gold-300/60 bg-white px-3 py-1.5 text-sm text-green-900 hover:bg-gold-200/40 dark:border-green-800 dark:bg-green-950 dark:text-green-100">
            {c.emoji} {c.title}
          </a>
        ))}
      </nav>

      <div className="mx-auto max-w-5xl space-y-6 px-4 py-10">
        {competitions.map((c, i) => (
          <article key={c.slug} id={c.slug} className="scroll-mt-24 overflow-hidden rounded-3xl border border-gold-300/40 bg-white dark:border-green-900 dark:bg-green-950/60">
            <header className="flex items-center gap-4 bg-gradient-to-r from-green-900 to-green-700 px-6 py-5 text-white">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gold-300 font-display text-2xl font-bold text-green-950">{i + 1}</span>
              <div className="flex-1">
                <h2 className="font-display text-3xl font-semibold">{c.emoji} {c.title}</h2>
                <p className="text-sm text-green-100/85">👤 {c.participants}</p>
              </div>
              <span className="font-arabic hidden text-4xl text-gold-300 sm:block" lang="ar">{c.arabic}</span>
            </header>
            <div className="grid gap-6 p-6 md:grid-cols-2">
              {c.categories && <Block title="Kategori" items={c.categories} />}
              {c.material && <Block title="Materi lomba" items={c.material} />}
              {c.themes && <Block title={c.slug === "busana-muslim" ? "Tema busana" : "Tema"} items={c.themes} />}
              <Block title="Teknis pelaksanaan" items={c.technical} />
              <div>
                <h3 className="mb-2 text-xs font-semibold uppercase tracking-widest text-gold-600 dark:text-gold-400">Kriteria penilaian</h3>
                <ul className="space-y-2 text-sm">
                  {c.criteria.map((k) => (
                    <li key={k.name}>
                      <div className="flex justify-between gap-3 text-slate-700 dark:text-slate-300">
                        <span>{k.name}</span>
                        {k.weight && <span className="font-semibold text-green-800 dark:text-gold-300">{k.weight}</span>}
                      </div>
                      {k.weight && (
                        <div className="mt-1 h-1.5 rounded-full bg-gold-200/50 dark:bg-green-900">
                          <div className="h-full rounded-full bg-gradient-to-r from-green-600 to-gold-400" style={{ width: k.weight }} />
                        </div>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </article>
        ))}

        <div className="rounded-3xl border border-amber-300 bg-amber-50 p-5 text-sm leading-relaxed text-amber-900 dark:border-amber-900 dark:bg-amber-950/50 dark:text-amber-100">
          ⚖️ Penilaian dilakukan oleh tim juri yang memiliki otoritas penuh dalam menentukan juara. Keputusan tim juri bersifat final dan tidak dapat diganggu gugat.
        </div>

        <Link href="/pendaftaran" className="inline-block rounded-full bg-green-800 px-6 py-3 font-semibold text-white hover:bg-green-700">Persyaratan & pendaftaran →</Link>
      </div>
    </>
  );
}
