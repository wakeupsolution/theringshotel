/**
 * Internal SEO planning only. This is not a meta keywords tag.
 * Google says it does not use the meta keywords tag for ranking.
 */
export const locationPriority = {
  primary: "Triplicane, Chennai",
  secondary: [
    "Royapettah, Chennai",
    "Mylapore, Chennai",
    "Egmore, Chennai",
    "Nungambakkam, Chennai",
  ],
};

export const keywordTargets = [
  {
    keyword: "hotel rooms in Triplicane Chennai",
    intent: "room discovery",
    page: "/rooms",
    priority: "primary",
  },
  {
    keyword: "hotel in Triplicane Chennai",
    intent: "hotel discovery",
    page: "/",
    priority: "primary",
  },
  {
    keyword: "rooms for stay in Triplicane",
    intent: "accommodation",
    page: "/rooms",
    priority: "primary",
  },
  {
    keyword: "hotel room booking in Triplicane",
    intent: "booking enquiry",
    page: "/contact",
    priority: "primary",
  },
  {
    keyword: "affordable hotel rooms in Triplicane",
    intent: "price-sensitive accommodation",
    page: "/rooms",
    priority: "primary",
  },
  {
    keyword: "hotel near Marina Beach Chennai",
    intent: "nearby attraction",
    page: "/attractions",
    priority: "supporting",
  },
  {
    keyword: "hotel near Royapettah Chennai",
    intent: "local area discovery",
    page: "/",
    priority: "supporting",
  },
  {
    keyword: "hotel near Mylapore Chennai",
    intent: "local area discovery",
    page: "/",
    priority: "supporting",
  },
  {
    keyword: "hotel near Egmore Chennai",
    intent: "local area discovery",
    page: "/",
    priority: "supporting",
  },
  {
    keyword: "hotel near Nungambakkam Chennai",
    intent: "local area discovery",
    page: "/",
    priority: "supporting",
  },
];

// Validate actual search demand and competition before treating these as
// low-difficulty terms. Search Console data should guide later refinements.
