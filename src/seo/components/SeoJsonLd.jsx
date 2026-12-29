import HotelSchema from "../schema/HotelSchema";
import BreadcrumbSchema from "../schema/BreadcrumbSchema";

const SITE_URL = "https://therings.in";

const breadcrumbs = {
  about: [
    { name: "Home", url: `${SITE_URL}/` },
    { name: "About", url: `${SITE_URL}/about` },
  ],
  rooms: [
    { name: "Home", url: `${SITE_URL}/` },
    { name: "Rooms", url: `${SITE_URL}/rooms` },
  ],
  facilities: [
    { name: "Home", url: `${SITE_URL}/` },
    { name: "Facilities", url: `${SITE_URL}/facilities` },
  ],
  attractions: [
    { name: "Home", url: `${SITE_URL}/` },
    { name: "Attractions", url: `${SITE_URL}/attractions` },
  ],
  gallery: [
    { name: "Home", url: `${SITE_URL}/` },
    { name: "Gallery", url: `${SITE_URL}/gallery` },
  ],
  contact: [
    { name: "Home", url: `${SITE_URL}/` },
    { name: "Contact", url: `${SITE_URL}/contact` },
  ],
};

/**
 * Render this from a Server Component.
 * Hotel entity is included on home only; breadcrumbs on inner pages.
 */
export default function SeoJsonLd({ page = "home" }) {
  return (
    <>
      {page === "home" ? <HotelSchema /> : null}
      {breadcrumbs[page] ? (
        <BreadcrumbSchema items={breadcrumbs[page]} />
      ) : null}
    </>
  );
}
