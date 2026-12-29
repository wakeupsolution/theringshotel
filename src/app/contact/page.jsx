import SeoJsonLd from "@/seo/components/SeoJsonLd";
import ContactPageClient from "./ContactPageClient";

export { contactMetadata as metadata } from "@/seo/metadata";

export default function ContactPage() {
  return (
    <>
      <ContactPageClient />
      <SeoJsonLd page="contact" />
    </>
  );
}
