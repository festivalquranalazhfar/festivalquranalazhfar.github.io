import type { Metadata } from "next";
import { PageHeader } from "@/components/Section";
import { festival, schedule } from "@/data/festival";

export const metadata: Metadata = { title: "Jadwal" };

export default function JadwalPage() {
  return (
    <>
      <PageHeader emoji="🗓️" arabic="جدول الأنشطة" title="Waktu & Tempat Pelaksanaan" subtitle={`${festival.dateLabel} · ${festival.venueFull}`} />

      <div className="mx-auto max-w-5xl space-y-12 px-4 py-14">
        {schedule.map((d) => (
          <section key={d.day}>
            <div className="mb-5 flex flex-wrap items-baseline gap-3">
              <span className="rounded-full bg-gold-300 px-3 py-1 text-xs font-bold uppercase tracking-widest text-green-950">{d.day}</span>
              <h2 className="font-display text-3xl font-semibold text-green-950 dark:text-green-50">{d.date}</h2>
            </div>
            <div className="overflow-hidden rounded-3xl border border-gold-300/40 bg-white dark:border-green-900 dark:bg-green-950/60">
              <table className="w-full text-left text-sm">
                <thead className="bg-green-900 text-xs uppercase tracking-widest text-gold-200">
                  <tr>
                    <th className="px-4 py-3 sm:px-6">Waktu</th>
                    <th className="px-4 py-3">Kegiatan</th>
                    <th className="hidden px-4 py-3 sm:table-cell sm:px-6">Tempat</th>
                  </tr>
                </thead>
                <tbody>
                  {d.rows.map((r) =>
                    r.highlight ? (
                      <tr key={r.time} className="border-t border-gold-300/30 bg-gold-200/40 dark:border-green-900 dark:bg-gold-500/10">
                        <td className="whitespace-nowrap px-4 py-3 font-mono text-xs text-green-800 sm:px-6 dark:text-green-300">{r.time}</td>
                        <td colSpan={2} className="px-4 py-3 text-center font-semibold text-green-900 dark:text-gold-200">{r.items[0].title}</td>
                      </tr>
                    ) : (
                      r.items.map((it, i) => (
                        <tr key={r.time + it.title} className={`${i === 0 ? "border-t border-gold-300/30 dark:border-green-900" : ""} align-top`}>
                          {i === 0 && (
                            <td rowSpan={r.items.length} className="whitespace-nowrap px-4 py-3 font-mono text-xs text-green-800 sm:px-6 dark:text-green-300">
                              {r.time}
                            </td>
                          )}
                          <td className="px-4 py-2.5 text-slate-800 dark:text-slate-200">
                            {it.title}
                            {it.place && <span className="block text-xs text-slate-500 sm:hidden">📍 {it.place}</span>}
                          </td>
                          <td className="hidden px-4 py-2.5 text-slate-600 sm:table-cell sm:px-6 dark:text-slate-400">{it.place}</td>
                        </tr>
                      ))
                    ),
                  )}
                </tbody>
              </table>
            </div>
          </section>
        ))}
        <p className="text-sm italic text-slate-500">*Jadwal bisa berubah sewaktu-waktu melihat situasi dan kondisi di lapangan.</p>
      </div>
    </>
  );
}
