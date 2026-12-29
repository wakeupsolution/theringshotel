import { SITE_URL } from "@/seo/site-url";
import { generateImageSitemap } from "@/seo/image-sitemap";

function escapeXml(value = "") {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export async function GET() {
  const images = generateImageSitemap();

  const groupedImages = {};

  for (const image of images) {
    if (!groupedImages[image.page]) {
      groupedImages[image.page] = [];
    }

    groupedImages[image.page].push(image);
  }

  const urlEntries = Object.entries(groupedImages)
    .map(([page, pageImages]) => {
      const imageEntries = pageImages
        .map(
          (image) => `
      <image:image>
        <image:loc>${escapeXml(
          `${SITE_URL}${image.url}`
        )}</image:loc>
        <image:title>${escapeXml(image.title)}</image:title>
      </image:image>`
        )
        .join("");

      return `
  <url>
    <loc>${escapeXml(`${SITE_URL}${page}`)}</loc>
    ${imageEntries}
  </url>`;
    })
    .join("");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset
  xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
  xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
  ${urlEntries}
</urlset>`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}