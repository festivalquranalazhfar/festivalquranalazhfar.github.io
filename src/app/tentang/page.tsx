import type { Metadata } from "next";
import MotifBand from "@/components/MotifBand";
import { PageHeader, QuoteBlock, SectionTitle } from "@/components/Section";
import { background, closing, festival, goals, logos, verse } from "@/data/festival";
import { withBase } from "@/lib/basePath";

export const metadata: Metadata = { title: "Tentang" };

export default function TentangPage() {
  return (
    <>
      <PageHeader emoji="📜" arabic="المقدمة" title="Tentang FQA 2026" subtitle={`${festival.themeLead} ${festival.theme}`} />

      <div className="mx-auto max-w-5xl px-4 py-14">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr]">
          <section>
            <SectionTitle eyebrow="Pendahuluan" title="Latar belakang" />
            <div className="space-y-4 leading-relaxed text-slate-700 dark:text-slate-300">
              {background.map((p) => <p key={p.slice(0, 30)}>{p}</p>)}
            </div>
          </section>
          <aside className="space-y-5">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={withBase(festival.coverPhoto)} alt="Para juara Festival Qur'an Al-Azhfar sebelumnya" className="w-full rounded-3xl shadow ring-1 ring-gold-300/40" />
            <div className="rounded-3xl border border-gold-300/40 bg-white p-5 dark:border-green-900 dark:bg-green-950/60">
              <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-gold-600 dark:text-gold-400">Penyelenggara</p>
              <div className="grid grid-cols-2 gap-3">
                {logos.map((l) => (
                  <div key={l.src} className="flex h-20 items-center justify-center rounded-xl bg-white p-2 ring-1 ring-gold-200">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={withBase(l.src)} alt={l.name} title={l.name} className="max-h-full max-w-full object-contain" />
                  </div>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </div>

      <MotifBand className="h-6" />
      <section className="bg-green-900 text-white">
        <div className="mx-auto max-w-5xl px-4 py-16">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-gold-300">Tujuan</p>
          <h2 className="font-display text-4xl font-semibold">Enam tujuan FQA 2026</h2>
          <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {goals.map((g, i) => (
              <li key={g} className="rounded-3xl border border-gold-300/30 bg-green-950/50 p-5">
                <span className="font-display text-4xl text-gold-300">{i + 1}</span>
                <p className="mt-2 text-green-50">{g}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <MotifBand className="h-6" />

      <div className="mx-auto max-w-4xl px-4 py-16">
        <QuoteBlock {...verse} />
        <section className="mt-16">
          <SectionTitle eyebrow="Penutup" title="Harapan kami" />
          <div className="space-y-4 leading-relaxed text-slate-700 dark:text-slate-300">
            {closing.map((p) => <p key={p.slice(0, 30)}>{p}</p>)}
          </div>
        </section>
      </div>
    </>
  );
}
