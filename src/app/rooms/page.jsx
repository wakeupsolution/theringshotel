import SeoJsonLd from "@/seo/components/SeoJsonLd";
import RoomsPageClient from "./RoomsPageClient";

export { roomsMetadata as metadata } from "@/seo/metadata";

export default function RoomsPage() {
  return (
    <>
      <RoomsPageClient />
      <SeoJsonLd page="rooms" />
    </>
  );
}
