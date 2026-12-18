"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { festival, nav } from "@/data/festival";
import { withBase } from "@/lib/basePath";
import ThemeToggle from "./ThemeToggle";

export default function Navbar() {
  const pathname = usePathname().replace(/\/$/, "") || "/";

  return (
    <header className="sticky top-0 z-30 border-b border-gold-300/15 bg-green-950/80 text-white backdrop-blur-md">
      <nav className="mx-auto flex max-w-6xl items-center gap-4 px-4 py-3">
        <Link href="/" className="flex shrink-0 items-center gap-2">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={withBase("/logo/fqa.png")} alt="" className="h-8 w-8 rounded-full bg-white" />
          <span className="font-display text-xl font-semibold tracking-wide">
            <span className="sm:hidden">{festival.shortName}</span>
            <span className="hidden sm:inline lg:hidden xl:inline">{festival.name}</span>
            <span className="hidden lg:inline xl:hidden">{festival.shortName} 2026</span>
          </span>
        </Link>
        <ul className="ml-auto flex gap-1 overflow-x-auto text-sm">
          {nav.map((h) => {
            const active = pathname === h.href;
            return (
              <li key={h.href}>
                <Link
                  href={h.href}
                  aria-label={h.title}
                  className={`block whitespace-nowrap rounded-full px-2.5 py-1.5 transition ${
                    active ? "bg-gold-300 text-green-950" : "text-green-100/80 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  <span className="lg:hidden">{h.emoji}</span>
                  <span className="hidden lg:inline">{h.title}</span>
                </Link>
              </li>
            );
          })}
        </ul>
        <ThemeToggle />
      </nav>
    </header>
  );
}
