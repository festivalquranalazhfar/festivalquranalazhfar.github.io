"use client";

import { useEffect, useState } from "react";

// Hitung mundur menuju hari pertama festival. Tanpa tanggal → "Segera diumumkan".
export default function Countdown({ target, end: endDate, fallback }: { target: string; end?: string; fallback: string }) {
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    setNow(Date.now());
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  const end = target ? new Date(target).getTime() : NaN;

  if (!target || Number.isNaN(end)) {
    return (
      <div className="rounded-3xl border border-gold-300/30 bg-white/5 px-6 py-5 text-center backdrop-blur">
        <p className="text-xs uppercase tracking-[0.3em] text-gold-300">Waktu pelaksanaan</p>
        <p className="mt-2 font-display text-3xl text-white">{fallback}</p>
      </div>
    );
  }

  const diff = now === null ? 0 : Math.max(0, end - now);
  const parts = [
    { label: "Hari", value: Math.floor(diff / 86_400_000) },
    { label: "Jam", value: Math.floor(diff / 3_600_000) % 24 },
    { label: "Menit", value: Math.floor(diff / 60_000) % 60 },
    { label: "Detik", value: Math.floor(diff / 1000) % 60 },
  ];

  if (now !== null && diff === 0) {
    const finished = endDate ? now > new Date(endDate).getTime() : false;
    return (
      <div className="rounded-3xl border border-gold-300/30 bg-white/5 px-6 py-5 text-center backdrop-blur">
        <p className="font-display text-3xl text-gold-200">
          {finished ? "Alhamdulillah, festival telah selesai 🤲" : "Festival sedang berlangsung ✨"}
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-4 gap-2 sm:gap-3">
      {parts.map((p) => (
        <div key={p.label} className="rounded-2xl border border-gold-300/30 bg-white/5 px-2 py-4 text-center backdrop-blur">
          <p className="font-display text-3xl font-semibold tabular-nums text-white sm:text-4xl">
            {now === null ? "–" : String(p.value).padStart(2, "0")}
          </p>
          <p className="mt-1 text-[10px] uppercase tracking-widest text-gold-300 sm:text-xs">{p.label}</p>
        </div>
      ))}
    </div>
  );
}
