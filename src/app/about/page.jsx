import SeoJsonLd from "@/seo/components/SeoJsonLd";
import AboutPageClient from "./AboutPageClient";

export { aboutMetadata as metadata } from "@/seo/metadata";

export default function AboutPage() {
  return (
    <>
      <AboutPageClient />
      <SeoJsonLd page="about" />
    </>
  );
}
