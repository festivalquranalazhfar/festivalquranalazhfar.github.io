import type { Metadata } from "next";
import CategoryGallery from "@/components/CategoryGallery";
import { PageHeader } from "@/components/Section";
import { fqa2 } from "@/data/festival";

export const metadata: Metadata = { title: "Galeri" };

export default function GaleriPage() {
  const total = fqa2.categories.reduce((n, c) => n + c.photos.length, 0);
  return (
    <>
      <PageHeader emoji="📷" arabic="معرض الصور" title="Galeri Festival" subtitle={`${fqa2.title} · ${fqa2.date} · ${total} foto`} />
      <div className="mx-auto max-w-6xl px-4 py-10">
        <p className="mb-6 text-center font-display text-xl italic text-green-900 dark:text-gold-200">“{fqa2.theme}”</p>
        <CategoryGallery categories={fqa2.categories} />
      </div>
    </>
  );
}
