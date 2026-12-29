import { SITE_URL } from "../seo/site-url";
import { generateImageSitemap } from "../seo/image-sitemap";

const publicPages = [
  { path: "/", priority: 1.0, changeFrequency: "weekly" },
  { path: "/about", priority: 0.6, changeFrequency: "monthly" },
  { path: "/rooms", priority: 0.9, changeFrequency: "weekly" },
  { path: "/facilities", priority: 0.7, changeFrequency: "monthly" },
  { path: "/attractions", priority: 0.7, changeFrequency: "monthly" },
  { path: "/gallery", priority: 0.8, changeFrequency: "monthly" },
  { path: "/contact", priority: 0.7, changeFrequency: "monthly" },
];

export default function sitemap() {
  const lastModified = new Date();

  // Automatically discover images from public folder
  const allImages = generateImageSitemap();

  return publicPages.map((page) => {
    // Find images associated with this page
    const pageImages = allImages
      .filter((image) => image.page === page.path)
      .map((image) => `${SITE_URL}${image.url}`);

    return {
      url: `${SITE_URL}${page.path}`,
      lastModified,
      changeFrequency: page.changeFrequency,
      priority: page.priority,

      // Include images when available
      ...(pageImages.length > 0 && {
        images: pageImages,
      }),
    };
  });
}