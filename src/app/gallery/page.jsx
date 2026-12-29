import SeoJsonLd from "@/seo/components/SeoJsonLd";
import GalleryPageClient from "./GalleryPageClient";

export { galleryMetadata as metadata } from "@/seo/metadata";

export default function GalleryPage() {
  return (
    <>
      <GalleryPageClient />
      <SeoJsonLd page="gallery" />
    </>
  );
}
