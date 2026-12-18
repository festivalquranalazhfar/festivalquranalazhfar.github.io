import Link from "next/link";
import { Crescent } from "@/components/Ornaments";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl px-4 py-28 text-center">
      <Crescent className="mx-auto h-16 w-16 text-gold-400" />
      <h1 className="mt-4 font-display text-3xl font-semibold">Halaman tidak ditemukan</h1>
      <p className="mt-2 text-slate-600 dark:text-slate-400">Mungkin alamatnya salah ketik. Mari kembali ke beranda.</p>
      <Link href="/" className="mt-6 inline-block rounded-full bg-emerald-800 px-5 py-2.5 font-medium text-white hover:bg-emerald-700">
        Kembali ke beranda
      </Link>
    </div>
  );
}
