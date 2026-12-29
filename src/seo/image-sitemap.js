import fs from "node:fs";
import path from "node:path";

// Public folder location
const PUBLIC_DIR = path.join(process.cwd(), "public");

// Supported image formats
const IMAGE_EXTENSIONS = [
  ".jpg",
  ".jpeg",
  ".png",
  ".webp",
  ".gif",
  ".svg",
  ".avif",
  ".bmp",
];

// Images that should not be included in SEO sitemap
const EXCLUDED_PATTERNS = [
  /favicon/i,
  /logo/i,
  /wakeup/i,
  /background/i,
  /icon/i,
];

// Check whether image is suitable for sitemap
function isSEOImage(filename) {
  return !EXCLUDED_PATTERNS.some((pattern) =>
    pattern.test(filename)
  );
}

// Convert filename into readable title
function generateImageTitle(filename) {
  return filename
    .replace(/\.[^.]+$/, "")
    .replace(/[-_]/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .replace(/\b\w/g, (char) => char.toUpperCase());
}

// Automatically scan public folder recursively
function scanImages(directory) {
  if (!fs.existsSync(directory)) {
    return [];
  }

  const entries = fs.readdirSync(directory, {
    withFileTypes: true,
  });

  let images = [];

  for (const entry of entries) {
    const fullPath = path.join(directory, entry.name);

    // Scan subfolders
    if (entry.isDirectory()) {
      images.push(...scanImages(fullPath));
    }

    // Process image files
    if (entry.isFile()) {
      const extension = path.extname(entry.name).toLowerCase();

      if (
        IMAGE_EXTENSIONS.includes(extension) &&
        isSEOImage(entry.name)
      ) {
        const relativePath = path
          .relative(PUBLIC_DIR, fullPath)
          .split(path.sep)
          .join("/");

        images.push({
          url: `/${relativePath}`,
          filename: entry.name,
          folder: path.dirname(relativePath),
          title: generateImageTitle(entry.name),
        });
      }
    }
  }

  return images;
}

// Identify the correct website page for each image
function getPageForImage(image) {
  const folder = image.folder.toLowerCase();
  const filename = image.filename.toLowerCase();

  // Facilities page
  if (folder.includes("facilities")) {
    return "/facilities";
  }

  // Gallery page
  if (folder.includes("gallery")) {
    return "/gallery";
  }

  // Rooms page
  const roomKeywords = [
    "deluxe",
    "delux",
    "deluex",
    "executive-suite",
    "luxury-suite",
    "suite",
    "room",
  ];

  if (
    roomKeywords.some((keyword) =>
      filename.includes(keyword)
    ) ||
    folder.includes("rooms")
  ) {
    return "/rooms";
  }

  // Other hotel images belong to homepage
  return "/";
}

// Main image sitemap generator
export function generateImageSitemap() {
  const scannedImages = scanImages(PUBLIC_DIR);

  const result = scannedImages.map((image) => ({
    page: getPageForImage(image),

    // Original public image path
    url: image.url,

    // Search-friendly image title
    title: image.title,

    // Image description
    caption: `${image.title} at The Rings Hotel, Triplicane, Chennai`,
  }));

  // Remove duplicate URLs
  const uniqueImages = [
    ...new Map(
      result.map((image) => [image.url, image])
    ).values(),
  ];

  // Sort images alphabetically
  uniqueImages.sort((a, b) =>
    a.url.localeCompare(b.url, undefined, {
      numeric: true,
    })
  );

  return uniqueImages;
}