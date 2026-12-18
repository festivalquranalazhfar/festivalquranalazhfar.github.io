import type { Metadata } from "next";
import PhotoGallery from "@/components/PhotoGallery";
import { PageHeader } from "@/components/Section";
import { getPhotos } from "@/lib/photos";

export const metadata: Metadata = { title: "Galeri" };

export default function GaleriPage() {
  return (
    <>
      <PageHeader emoji="📷" arabic="معرض الصور" title="Galeri Festival" subtitle="Momen-momen penuh berkah dari setiap gelaran festival." />
      <div className="mx-auto max-w-6xl px-4 py-14">
        <PhotoGallery photos={getPhotos("galeri")} />
      </div>
    </>
  );
}
