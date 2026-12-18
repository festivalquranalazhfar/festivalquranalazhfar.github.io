import type { ReactNode } from "react";
import { Crescent, MosqueSkyline, Star8 } from "./Ornaments";

export function Eyebrow({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return (
    <p className={`mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.25em] ${light ? "text-gold-300" : "text-gold-600 dark:text-gold-400"}`}>
      <Star8 className="h-3 w-3" />
      {children}
    </p>
  );
}

export function SectionTitle({ eyebrow, title, desc, center = false }: { eyebrow: string; title: string; desc?: string; center?: boolean }) {
  return (
    <div className={`mb-10 ${center ? "mx-auto max-w-2xl text-center [&>p:first-child]:justify-center" : "max-w-2xl"}`}>
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className="font-display text-4xl font-semibold text-emerald-950 sm:text-5xl dark:text-emerald-50">{title}</h2>
      {desc && <p className="mt-3 leading-relaxed text-slate-600 dark:text-slate-400">{desc}</p>}
    </div>
  );
}

export function PageHeader({ emoji, arabic, title, subtitle }: { emoji: string; arabic?: string; title: string; subtitle: string }) {
  return (
    <section className="relative -mt-[57px] overflow-hidden bg-gradient-to-b from-emerald-950 via-emerald-900 to-emerald-800 text-white">
      <div className="pattern-star absolute inset-0 opacity-[0.07]" />
      <Crescent className="absolute right-[8%] top-20 h-20 w-20 text-gold-300/80" />
      <div className="relative mx-auto max-w-5xl px-4 pb-36 pt-28 sm:pb-44 sm:pt-32">
        <p className="text-5xl">{emoji}</p>
        {arabic && <p className="font-arabic mt-4 text-3xl text-gold-300" dir="rtl" lang="ar">{arabic}</p>}
        <h1 className="mt-2 font-display text-4xl font-semibold sm:text-6xl">{title}</h1>
        <p className="mt-3 max-w-2xl text-emerald-100/85">{subtitle}</p>
      </div>
      <MosqueSkyline className="fill-cream dark:fill-night" />
    </section>
  );
}

export function Card({ title, emoji, children }: { title: string; emoji?: string; children: ReactNode }) {
  return (
    <div className="rounded-3xl border border-gold-300/40 bg-white p-6 shadow-sm dark:border-emerald-900 dark:bg-emerald-950/60">
      <h3 className="mb-2 font-semibold text-emerald-950 dark:text-emerald-50">
        {emoji && <span className="mr-2">{emoji}</span>}
        {title}
      </h3>
      <div className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">{children}</div>
    </div>
  );
}

export function Steps({ items }: { items: { title: string; desc: string }[] }) {
  return (
    <ol className="grid gap-4 sm:grid-cols-2">
      {items.map((s, i) => (
        <li key={s.title} className="flex gap-4 rounded-3xl border border-gold-300/40 bg-white p-5 dark:border-emerald-900 dark:bg-emerald-950/60">
          <span className="relative flex h-10 w-10 shrink-0 items-center justify-center text-emerald-950">
            <Star8 className="absolute inset-0 h-10 w-10 text-gold-300" />
            <span className="relative text-sm font-bold">{i + 1}</span>
          </span>
          <div>
            <p className="font-semibold text-emerald-950 dark:text-emerald-50">{s.title}</p>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{s.desc}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

export function QuoteBlock({ arabic, translation, source }: { arabic: string; translation: string; source: string }) {
  return (
    <figure className="relative mx-auto max-w-3xl text-center">
      <p className="font-arabic text-3xl leading-[2] text-emerald-900 sm:text-4xl dark:text-gold-200" dir="rtl" lang="ar">
        {arabic}
      </p>
      <blockquote className="mt-4 font-display text-xl italic text-slate-700 sm:text-2xl dark:text-slate-300">“{translation}”</blockquote>
      <figcaption className="mt-3 text-sm font-medium text-gold-600 dark:text-gold-400">— {source}</figcaption>
    </figure>
  );
}
