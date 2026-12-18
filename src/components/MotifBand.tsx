import { withBase } from "@/lib/basePath";

// Pita motif hijau-oranye khas juknis FQA 2026
export default function MotifBand({ className = "h-6" }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={`w-full bg-[#2e8a45] ${className}`}
      style={{ backgroundImage: `url(${withBase("/motif-fqa.png")})`, backgroundRepeat: "repeat-x", backgroundSize: "auto 100%" }}
    />
  );
}
