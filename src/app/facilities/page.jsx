import SeoJsonLd from "@/seo/components/SeoJsonLd";
import FacilitiesPageClient from "./FacilitiesPageClient";

export { facilitiesMetadata as metadata } from "@/seo/metadata";

export default function FacilitiesPage() {
  return (
    <>
      <FacilitiesPageClient />
      <SeoJsonLd page="facilities" />
    </>
  );
}
