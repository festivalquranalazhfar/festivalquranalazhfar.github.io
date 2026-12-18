"use client";

import { useEffect, useState } from "react";
import type { GalleryPhoto } from "@/data/festival";
import { withBase } from "@/lib/basePath";

type Cat = { slug: string; emoji: string; title: string; desc: string; photos: GalleryPhoto[] };

// Galeri per kategori dengan filter dan tampilan foto besar (lightbox).
export default function CategoryGallery({ categories }: { categories: Cat[] }) {
  const [active, setActive] = useState<string>("semua");
  const [open, setOpen] = useState<{ list: GalleryPhoto[]; i: number; title: string } | null>(null);
  const shown = active === "semua" ? categories : categories.filter((c) => c.slug === active);
  const total = categories.reduce((n, c) => n + c.photos.length, 0);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") setOpen((o) => o && { ...o, i: (o.i + 1) % o.list.length });
      if (e.key === "ArrowLeft") setOpen((o) => o && { ...o, i: (o.i - 1 + o.list.length) % o.list.length });
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <div>
      <div className="sticky top-[57px] z-20 -mx-4 mb-8 overflow-x-auto bg-cream/90 px-4 py-3 backdrop-blur dark:bg-night/90">
        <div className="flex gap-2">
          {[{ slug: "semua", emoji: "📷", title: "Semua", n: total }, ...categories.map((c) => ({ slug: c.slug, emoji: c.emoji, title: c.title.replace(/^Lomba /, ""), n: c.photos.length }))].map((c) => (
            <button
              key={c.slug}
              type="button"
              onClick={() => setActive(c.slug)}
              className={`shrink-0 rounded-full px-3.5 py-1.5 text-sm transition ${
                active === c.slug ? "bg-green-800 text-white" : "bg-white text-green-900 ring-1 ring-gold-300/60 hover:bg-gold-200/40 dark:bg-green-950 dark:text-green-100 dark:ring-green-800"
              }`}
            >
              {c.emoji} {c.title} <span className="opacity-70">({c.n})</span>
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-16">
        {shown.map((c) => (
          <section key={c.slug} id={c.slug} className="scroll-mt-32">
            <h2 className="font-display text-3xl font-semibold text-green-950 dark:text-green-50">
              {c.emoji} {c.title} <span className="text-lg font-normal text-slate-500">· {c.photos.length} foto</span>
            </h2>
            <p className="mb-5 mt-1 text-sm text-slate-600 dark:text-slate-400">{c.desc}</p>
            <div className="columns-2 gap-3 sm:columns-3 lg:columns-4">
              {c.photos.map((p, i) => (
                <button
                  key={p.src}
                  type="button"
                  onClick={() => setOpen({ list: c.photos, i, title: c.title })}
                  className="mb-3 block w-full break-inside-avoid overflow-hidden rounded-2xl bg-white ring-1 ring-gold-300/40 transition hover:ring-2 hover:ring-gold-400 dark:bg-green-950 dark:ring-green-900"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={withBase(p.src)} alt={`${c.title} — foto ${i + 1}`} width={p.w} height={p.h} loading="lazy" decoding="async" className="h-auto w-full" />
                </button>
              ))}
            </div>
          </section>
        ))}
      </div>

      {open && (
        <div className="fixed inset-0 z-50 flex flex-col bg-black/90 text-white" role="dialog" aria-modal="true" onClick={() => setOpen(null)}>
          <div className="flex items-center justify-between px-4 py-3 text-sm">
            <span>{open.title} · {open.i + 1}/{open.list.length}</span>
            <button type="button" className="rounded-full px-3 py-1 text-2xl hover:bg-white/10" aria-label="Tutup">×</button>
          </div>
          <div className="relative flex flex-1 items-center justify-center px-2 pb-6" onClick={(e) => e.stopPropagation()}>
            <button type="button" aria-label="Sebelumnya" className="absolute left-2 rounded-full bg-white/10 px-3 py-2 text-2xl hover:bg-white/20" onClick={() => setOpen({ ...open, i: (open.i - 1 + open.list.length) % open.list.length })}>‹</button>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={withBase(open.list[open.i].src)} alt="" className="max-h-full max-w-full rounded-lg object-contain" />
            <button type="button" aria-label="Berikutnya" className="absolute right-2 rounded-full bg-white/10 px-3 py-2 text-2xl hover:bg-white/20" onClick={() => setOpen({ ...open, i: (open.i + 1) % open.list.length })}>›</button>
          </div>
        </div>
      )}
    </div>
  );
}
