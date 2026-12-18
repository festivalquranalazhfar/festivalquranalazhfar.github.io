import type { Photo } from "@/lib/photos";
import { withBase } from "@/lib/basePath";
import { Crescent, Lantern } from "./Ornaments";

const placeholders = ["Tilawah di panggung utama", "Lomba kaligrafi", "Malam shalawat"];

export default function PhotoGallery({ photos, limit }: { photos: Photo[]; limit?: number }) {
  const shown = limit ? photos.slice(0, limit) : photos;

  if (shown.length === 0) {
    return (
      <div>
        <div className="grid gap-4 sm:grid-cols-3">
          {placeholders.map((label, i) => (
            <div key={label} className="arch relative h-64 overflow-hidden bg-gradient-to-b from-emerald-800 to-emerald-950">
              <div className="pattern-star absolute inset-0 opacity-10" />
              {i === 1 ? (
                <Crescent className="absolute left-1/2 top-16 h-16 w-16 -translate-x-1/2 text-gold-300" />
              ) : (
                <div className="absolute left-1/2 top-0 w-10 -translate-x-1/2"><Lantern delay={i} /></div>
              )}
              <p className="absolute inset-x-0 bottom-5 text-center text-sm font-medium text-gold-200">{label}</p>
            </div>
          ))}
        </div>
        <p className="mt-4 text-sm text-slate-500">
          📷 Foto segera hadir! Taruh foto di folder <code>public/foto/galeri/</code>, push, dan galeri ini otomatis ter-update.
        </p>
      </div>
    );
  }

  return (
    <div className="columns-1 gap-4 sm:columns-2 lg:columns-3">
      {shown.map((p) => (
        <figure key={p.src} className="mb-4 break-inside-avoid overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-gold-300/40 dark:bg-emerald-950 dark:ring-emerald-900">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={withBase(p.src)} alt={p.caption} loading="lazy" className="w-full object-cover" />
          <figcaption className="px-4 py-3 text-sm text-slate-600 dark:text-slate-400">{p.caption}</figcaption>
        </figure>
      ))}
    </div>
  );
}
