// Ornamen SVG bertema Islami: lentera, bulan sabit, siluet masjid, bintang delapan.

export function Lantern({ className = "", delay = 0 }: { className?: string; delay?: number }) {
  return (
    <svg viewBox="0 0 60 150" className={`lantern ${className}`} style={{ animationDelay: `${delay}s` }} aria-hidden>
      <line x1="30" y1="0" x2="30" y2="40" stroke="#d9b55a" strokeWidth="1.5" />
      <path d="M22 40 h16 l-3 8 h-10 Z" fill="#c39a3a" />
      <path d="M30 48 C46 56 50 72 48 92 C46 108 40 116 30 118 C20 116 14 108 12 92 C10 72 14 56 30 48 Z" fill="#9c7a2a" />
      <path
        className="lantern-glow"
        d="M30 56 C41 62 43 74 42 90 C41 102 37 108 30 110 C23 108 19 102 18 90 C17 74 19 62 30 56 Z"
        fill="#fde68a"
      />
      <path d="M30 56 V110 M18 82 H42" stroke="#9c7a2a" strokeWidth="1.5" />
      <path d="M22 118 h16 l-4 8 h-8 Z" fill="#c39a3a" />
      <circle cx="30" cy="132" r="3" fill="#d9b55a" />
    </svg>
  );
}

export function Crescent({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden>
      <defs>
        <mask id="crescent-mask">
          <rect width="100" height="100" fill="white" />
          <circle cx="62" cy="40" r="34" fill="black" />
        </mask>
      </defs>
      <circle cx="46" cy="52" r="38" fill="currentColor" mask="url(#crescent-mask)" />
      <path d="M80 18 l3 7 7 3 -7 3 -3 7 -3 -7 -7 -3 7 -3 Z" fill="currentColor" />
    </svg>
  );
}

export function Star8({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden>
      <path d="M50 4 L61 39 L96 50 L61 61 L50 96 L39 61 L4 50 L39 39 Z" fill="currentColor" />
      <path d="M17 17 L50 30 L83 17 L70 50 L83 83 L50 70 L17 83 L30 50 Z" fill="currentColor" opacity="0.6" />
    </svg>
  );
}

// Siluet masjid di bagian bawah hero. className mengatur warna isi (fill-…).
export function MosqueSkyline({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 1200 160" preserveAspectRatio="xMidYMax slice" className={`absolute inset-x-0 bottom-0 h-28 w-full sm:h-40 ${className}`} aria-hidden>
      <path d="
        M0 160 V130 H80 V120 H120 V130 H180
        V70 h6 v-14 l4 -8 4 8 v14 h6 V130
        H260 V110 Q300 70 340 110 V130
        H420 V100 H440 Q500 30 560 100 H580 V60 Q600 26 620 60 V100 H640 Q700 30 760 100 H780 V130
        H860 V110 Q900 70 940 110 V130
        H1000 V70 h6 v-14 l4 -8 4 8 v14 h6 V130
        H1080 V120 H1120 V130 H1200 V160 Z" />
      <rect x="598.8" y="35" width="2.4" height="12" />
      <path d="M600 16 a10 10 0 1 0 0 20 a13 13 0 0 1 0 -20 Z" />
    </svg>
  );
}
