const SITE = {
  name: "The Rings Hotel",
  domain: "https://therings.in",
  description:
    "Find room information and hotel booking enquiries for The Rings Hotel in Triplicane, Chennai.",
  image: "/hotel-building.png",
};

function createMetadata({ title, description, path }) {
  const canonicalUrl = `${SITE.domain}${path}`;

  return {
    metadataBase: new URL(SITE.domain),
    title,
    description,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      type: "website",
      locale: "en_IN",
      siteName: SITE.name,
      url: canonicalUrl,
      title,
      description,
      images: [
        {
          url: SITE.image,
          alt: "The Rings Hotel in Triplicane, Chennai",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [SITE.image],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
  };
}

export const homeMetadata = createMetadata({
  title: "The Rings Hotel in Triplicane, Chennai | Room Enquiries",
  description:
    "Explore The Rings Hotel in Triplicane, Chennai. View room information, discover hotel facilities and contact the hotel directly for your stay enquiry.",
  path: "/",
});

export const aboutMetadata = createMetadata({
  title: "About The Rings Hotel | Triplicane, Chennai",
  description:
    "Get to know The Rings Hotel in Triplicane, Chennai. Learn about the hotel's location, hospitality and accommodation before contacting the team.",
  path: "/about",
});

export const roomsMetadata = createMetadata({
  title: "Hotel Rooms in Triplicane, Chennai | The Rings Hotel",
  description:
    "Explore the room options at The Rings Hotel in Triplicane, Chennai. Review the room details and listed amenities, then contact the hotel about availability.",
  path: "/rooms",
});

export const facilitiesMetadata = createMetadata({
  title: "Hotel Facilities in Triplicane | The Rings Hotel",
  description:
    "See the facilities and guest amenities listed by The Rings Hotel in Triplicane, Chennai. Contact the hotel to confirm details for your stay.",
  path: "/facilities",
});

export const attractionsMetadata = createMetadata({
  title: "Places to Visit Near Triplicane, Chennai | The Rings Hotel",
  description:
    "Plan your visit around Triplicane, Chennai, with local information about Marina Beach and other nearby places. Use The Rings Hotel as your stay enquiry point.",
  path: "/attractions",
});

export const galleryMetadata = createMetadata({
  title: "The Rings Hotel Photo Gallery | Triplicane, Chennai",
  description:
    "View photographs of The Rings Hotel in Triplicane, Chennai, including the property and room images, to help plan your visit.",
  path: "/gallery",
});

export const contactMetadata = createMetadata({
  title: "Contact The Rings Hotel | Triplicane, Chennai",
  description:
    "Contact The Rings Hotel in Triplicane, Chennai, for room details, directions and booking enquiries. Find the hotel's contact information here.",
  path: "/contact",
});
