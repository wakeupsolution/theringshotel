const rawSiteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://www.therings.in/";

export const SITE_URL = rawSiteUrl.replace(/\/+$/, "");
