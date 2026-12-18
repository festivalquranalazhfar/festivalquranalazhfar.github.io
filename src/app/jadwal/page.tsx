import type { Metadata } from "next";
import { PageHeader } from "@/components/Section";
import { Star8 } from "@/components/Ornaments";
import { days, festival } from "@/data/festival";

export const metadata: Metadata = { title: "Waktu & Tempat" };

export default function JadwalPage() {
  const wa = `https://wa.me/${festival.whatsapp}`;
  return (
    <>
      <PageHeader emoji="🗓️" arabic="الزمان والمكان" title="Waktu & Tempat" subtitle={`${festival.name} · ${festival.dateLabel}`} />

      <div className="mx-auto max-w-4xl px-4 py-14">
        <ol className="relative space-y-5 border-l-2 border-gold-300/50 pl-8">
          {days.map((d) => (
            <li key={d.day} className="relative">
              <Star8 className="absolute -left-[42px] top-4 h-5 w-5 text-gold-400" />
              <div className="rounded-3xl border border-gold-300/40 bg-white p-6 dark:border-teal-900 dark:bg-teal-950/60">
                <p className="text-xs font-bold uppercase tracking-widest text-gold-600 dark:text-gold-400">{d.day}</p>
                <p className="mt-1 font-display text-3xl font-semibold text-teal-950 dark:text-teal-50">{d.date}</p>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">📍 {festival.venue}, {festival.city}</p>
              </div>
            </li>
          ))}
        </ol>

        <div className="mt-10 grid gap-5 sm:grid-cols-2">
          <div className="rounded-3xl bg-teal-900 p-6 text-white">
            <p className="text-xs font-semibold uppercase tracking-widest text-gold-300">Lokasi</p>
            <p className="mt-1 font-display text-3xl font-semibold">{festival.venue}</p>
            <p className="mt-2 text-sm text-teal-100/80">{festival.city}</p>
          </div>
          <div className="rounded-3xl border border-gold-300/40 bg-white p-6 dark:border-teal-900 dark:bg-teal-950/60">
            <p className="text-xs font-semibold uppercase tracking-widest text-gold-600 dark:text-gold-400">Kontak panitia</p>
            <p className="mt-1 font-display text-3xl font-semibold text-teal-950 dark:text-teal-50">{festival.contactName}</p>
            <p className="mt-2 text-sm"><a href={wa} className="text-teal-800 hover:underline dark:text-gold-300">💬 {festival.phone}</a></p>
            <p className="text-sm"><a href={`https://instagram.com/${festival.instagram}`} className="text-teal-800 hover:underline dark:text-gold-300">📷 @{festival.instagram}</a></p>
          </div>
        </div>
        <p className="mt-6 text-sm text-slate-500">🕌 Jadwal rinci tiap lomba disampaikan panitia. Pantau Instagram @{festival.instagram} untuk info terbaru.</p>
      </div>
    </>
  );
}
