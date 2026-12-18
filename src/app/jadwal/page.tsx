import type { Metadata } from "next";
import { PageHeader } from "@/components/Section";
import { Star8 } from "@/components/Ornaments";
import { festival, schedule } from "@/data/festival";

export const metadata: Metadata = { title: "Jadwal" };

export default function JadwalPage() {
  return (
    <>
      <PageHeader emoji="🗓️" arabic="جدول الأنشطة" title="Jadwal Acara" subtitle={`Rangkaian kegiatan ${festival.name} · ${festival.dateLabel}`} />

      <div className="mx-auto max-w-4xl space-y-12 px-4 py-14">
        {schedule.map((d) => (
          <section key={d.day}>
            <div className="mb-5 flex items-baseline gap-3">
              <span className="rounded-full bg-gold-300 px-3 py-1 text-xs font-bold uppercase tracking-widest text-emerald-950">{d.day}</span>
              <h2 className="font-display text-3xl font-semibold text-emerald-950 dark:text-emerald-50">{d.title}</h2>
            </div>
            <ol className="relative space-y-4 border-l-2 border-gold-300/50 pl-8">
              {d.items.map((it) => (
                <li key={it.time + it.title} className="relative">
                  <Star8 className="absolute -left-[42px] top-3 h-5 w-5 text-gold-400" />
                  <div className="rounded-2xl border border-gold-300/40 bg-white p-4 dark:border-emerald-900 dark:bg-emerald-950/60">
                    <p className="font-mono text-sm text-emerald-700 dark:text-emerald-300">{it.time} WITA</p>
                    <p className="font-semibold text-emerald-950 dark:text-emerald-50">{it.title}</p>
                    <p className="text-sm text-slate-500">📍 {it.place}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>
        ))}
        <p className="text-sm text-slate-500">🕌 Kegiatan dihentikan sejenak setiap masuk waktu shalat. Jadwal dapat berubah sesuai kondisi di lapangan.</p>
      </div>
    </>
  );
}
