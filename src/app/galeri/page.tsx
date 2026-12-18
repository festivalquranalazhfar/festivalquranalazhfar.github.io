import type { Metadata } from "next";
import PhotoGallery from "@/components/PhotoGallery";
import { PageHeader, SectionTitle } from "@/components/Section";
import { fqa2 } from "@/data/festival";
import { getPhotos } from "@/lib/photos";

export const metadata: Metadata = { title: "Galeri" };

export default function GaleriPage() {
  const others = getPhotos("galeri");
  return (
    <>
      <PageHeader emoji="📷" arabic="معرض الصور" title="Galeri Festival" subtitle="Momen-momen penuh berkah dari setiap gelaran Festival Qur'an Al-Azhfar." />

      <div className="mx-auto max-w-6xl px-4 py-14">
        <SectionTitle eyebrow={fqa2.date} title={fqa2.title} desc={`“${fqa2.theme}” · ${fqa2.venue}`} />
        <PhotoGallery photos={fqa2.photos} />
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-gold-300/40 bg-white p-5 dark:border-green-900 dark:bg-green-950/60">
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Menampilkan {fqa2.photos.length} foto pilihan. Dokumentasi lengkap ({fqa2.totalPhotos} foto dan {fqa2.totalVideos} video) tersimpan di Google Drive panitia.
          </p>
          <a href={fqa2.driveUrl} target="_blank" rel="noopener noreferrer" className="rounded-full bg-green-800 px-5 py-2.5 text-sm font-semibold text-white hover:bg-green-700">
            📁 Lihat semua di Google Drive
          </a>
        </div>

        {others.length > 0 && (
          <section className="mt-20">
            <SectionTitle eyebrow="Dokumentasi lainnya" title="Momen FQA sebelumnya" />
            <PhotoGallery photos={others} />
          </section>
        )}
      </div>
    </>
  );
}
