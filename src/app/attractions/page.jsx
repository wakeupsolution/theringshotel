import SeoJsonLd from "@/seo/components/SeoJsonLd";
import AttractionsPageClient from "./AttractionsPageClient";

export { attractionsMetadata as metadata } from "@/seo/metadata";

export default function AttractionsPage() {
  return (
    <>
      <AttractionsPageClient />
      <SeoJsonLd page="attractions" />
    </>
  );
}
