import type { Metadata } from "next";
import { PageHeader, SectionTitle } from "@/components/Section";
import { committee, committeeDecree, duties } from "@/data/festival";

export const metadata: Metadata = { title: "Panitia" };

export default function PanitiaPage() {
  return (
    <>
      <PageHeader emoji="👥" arabic="اللجنة" title="Struktur Panitia" subtitle={committeeDecree.about} />

      <div className="mx-auto max-w-6xl px-4 py-14">
        <div className="mb-10 rounded-3xl border border-gold-300/40 bg-white p-5 text-sm text-slate-700 dark:border-green-900 dark:bg-green-950/60 dark:text-slate-300">
          <p><strong>Lampiran:</strong> {committeeDecree.title}</p>
          <p><strong>Nomor:</strong> {committeeDecree.number}</p>
          <p><strong>Tentang:</strong> {committeeDecree.about}</p>
        </div>

        <div className="columns-1 gap-5 sm:columns-2 lg:columns-3">
          {committee.map((c) => (
            <section key={c.role} className="mb-5 break-inside-avoid rounded-3xl border border-gold-300/40 bg-white p-5 dark:border-green-900 dark:bg-green-950/60">
              <h2 className="font-display text-2xl font-semibold text-green-900 dark:text-gold-200">{c.role}</h2>
              {c.coordinator && (
                <p className="mt-2 text-sm">
                  <span className="mr-1 rounded-full bg-gold-300 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-green-950">Koordinator</span>
                  <span className="font-medium text-slate-800 dark:text-slate-200">{c.coordinator}</span>
                </p>
              )}
              <ul className="mt-2 space-y-1 text-sm text-slate-700 dark:text-slate-300">
                {c.members.map((m) => (
                  <li key={m} className="flex gap-2"><span className="text-gold-500">✦</span>{m}</li>
                ))}
              </ul>
            </section>
          ))}
        </div>

        <section className="mt-16">
          <SectionTitle eyebrow="Tugas dan tanggung jawab" title="Peran setiap bidang" desc="Klik untuk membuka rincian tugas." />
          <div className="grid gap-3 md:grid-cols-2">
            {duties.map((d, i) => (
              <details key={d.role} className="group rounded-2xl border border-gold-300/40 bg-white p-5 open:shadow-sm dark:border-green-900 dark:bg-green-950/60">
                <summary className="flex cursor-pointer list-none items-center justify-between font-semibold text-green-950 dark:text-green-50">
                  <span><span className="mr-2 text-gold-600">{i + 1}.</span>{d.role}</span>
                  <span className="ml-4 text-gold-500 transition group-open:rotate-45">＋</span>
                </summary>
                <ul className="mt-3 space-y-1.5 text-sm text-slate-600 dark:text-slate-400">
                  {d.tasks.map((t) => <li key={t} className="flex gap-2"><span className="text-gold-500">✦</span>{t}</li>)}
                </ul>
              </details>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
