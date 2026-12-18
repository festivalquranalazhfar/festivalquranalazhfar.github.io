import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Amiri, Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import Link from "next/link";
import MotifBand from "@/components/MotifBand";
import Navbar from "@/components/Navbar";
import { Crescent } from "@/components/Ornaments";
import { festival, logos, nav } from "@/data/festival";
import { withBase } from "@/lib/basePath";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta" });
const cormorant = Cormorant_Garamond({ subsets: ["latin"], weight: ["500", "600", "700"], style: ["normal", "italic"], variable: "--font-cormorant" });
const amiri = Amiri({ subsets: ["arabic"], weight: ["400", "700"], variable: "--font-amiri" });

const themeScript = `(function(){try{var t=localStorage.getItem("tema");var d=t?t==="gelap":window.matchMedia("(prefers-color-scheme: dark)").matches;document.documentElement.classList.toggle("dark",d)}catch(e){}})()`;

export const metadata: Metadata = {
  title: { default: `${festival.name} 2026 — ${festival.theme}`, template: `%s — ${festival.name}` },
  description: festival.tagline,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  const ig = festival.instagram ? `https://instagram.com/${festival.instagram}` : "";

  return (
    <html lang="id" className={`${jakarta.variable} ${cormorant.variable} ${amiri.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-screen bg-cream text-slate-900 antialiased dark:bg-night dark:text-slate-100">
        <Navbar />
        <main>{children}</main>

        <MotifBand className="h-6" />
        <footer className="relative overflow-hidden bg-green-950 text-green-100/70">
          <div className="pattern-star absolute inset-0 opacity-[0.05]" />
          <div className="relative mx-auto grid max-w-6xl gap-8 px-4 py-14 sm:grid-cols-3">
            <div>
              <p className="flex items-center gap-2 font-display text-2xl text-white">
                <Crescent className="h-6 w-6 text-gold-300" /> {festival.name}
              </p>
              <p className="mt-3 text-sm leading-relaxed">{festival.tagline}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {logos.map((l) => (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img key={l.src} src={withBase(l.src)} alt={l.name} title={l.name} className="h-12 w-auto rounded-lg bg-white p-1" />
                ))}
              </div>
            </div>
            <div>
              <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-gold-300">Jelajahi</p>
              <ul className="space-y-1.5 text-sm">
                {nav.map((h) => (
                  <li key={h.href}>
                    <Link href={h.href} className="hover:text-gold-200">{h.title}</Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-gold-300">Lokasi & Kontak</p>
              <p className="text-sm leading-relaxed">
                {festival.venue}
                <br />
                {festival.city}
              </p>
              <p className="mt-2 text-sm">🗓️ {festival.dateLabel}</p>
              <div className="mt-3 space-y-1 text-sm">
                {festival.contacts.map((c) => (
                  <p key={c.phone}><a href={`https://wa.me/${c.whatsapp}`} className="hover:text-gold-200">💬 {c.name} · {c.phone}</a></p>
                ))}
                {ig && <p><a href={ig} className="hover:text-gold-200">📷 @{festival.instagram}</a></p>}
              </div>
            </div>
          </div>
          <div className="relative border-t border-white/10 py-5 text-center text-xs">
            © {new Date().getFullYear()} {festival.name} · {festival.organizer} · situs dibuat oleh {festival.madeBy}
          </div>
        </footer>
      </body>
    </html>
  );
}
