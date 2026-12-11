import { Gallery, GalleryImage, ImageOrientation } from "@/types/galleryTypes";

export function formatShortGalleryId(id: string): string {
  return `#MED-${id.slice(-6).toUpperCase()}`;
}

export function getImageTag(img?: Partial<GalleryImage> | null): string {
  if (!img) return "";
  if (img.tag) return img.tag;
  if (Array.isArray(img.tags) && img.tags.length > 0) return img.tags[0];
  return "";
}

/* Old images without orientation fall back to width/height, then landscape */
export function getImageOrientation(
  img?: Partial<GalleryImage> | null
): ImageOrientation {
  if (!img) return "landscape";
  if (img.orientation) return img.orientation;
  if (img.width && img.height) {
    return img.height > img.width ? "portrait" : "landscape";
  }
  return "landscape";
}

export function getGalleryDisplayTitle(gallery: Gallery): string {
  const first = gallery.images[0];
  return first?.title || first?.originalFilename || "Untitled Media";
}

export function exportGalleriesToCsv(galleries: Gallery[]) {
  const headers = [
    "Asset ID",
    "Image Titles",
    "Tags",
    "Orientations",
    "Status",
    "Image Count",
    "Image URLs",
    "Created At",
  ];

  const esc = (val: string) => `"${val.replace(/"/g, '""')}"`;

  const rows = galleries.map((g) => {
    const allTags = Array.from(
      new Set(g.images.map((img) => getImageTag(img)).filter(Boolean))
    ).join(" | ");
    const allTitles = g.images
      .map((img) => img.title || img.originalFilename)
      .join(" | ");
    const allUrls = g.images.map((img) => img.url).join(" | ");
    const allOrientations = g.images
      .map((img) => getImageOrientation(img))
      .join(" | ");

    return [
      formatShortGalleryId(g._id),
      allTitles,
      allTags || "Untagged",
      allOrientations,
      g.status,
      String(g.images.length),
      allUrls,
      new Date(g.createdAt).toLocaleString("en-IN"),
    ];
  });

  const csvContent = [
    headers.map(esc).join(","),
    ...rows.map((r) => r.map((cell) => esc(cell)).join(",")),
  ].join("\n");

  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.setAttribute(
    "download",
    `auren-gallery-metadata-${new Date().toISOString().slice(0, 10)}.csv`
  );
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}