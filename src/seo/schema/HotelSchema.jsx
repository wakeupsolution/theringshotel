const HOTEL = {
  name: "The Rings Hotel",
  url: "https://therings.in",
  image: "https://therings.in/hotel-building.png",
  telephone: "+91-7871907000",
  email: "theringshotel7@gmail.com",
  streetAddress: "No. 7, Bharathi Salai, Pycrofts Rd",
  postalCode: "600005",
};

export default function HotelSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Hotel",
    name: HOTEL.name,
    url: HOTEL.url,
    image: HOTEL.image,
    telephone: HOTEL.telephone,
    email: HOTEL.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: HOTEL.streetAddress,
      addressLocality: "Triplicane",
      addressRegion: "Tamil Nadu",
      postalCode: HOTEL.postalCode,
      addressCountry: "IN",
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
