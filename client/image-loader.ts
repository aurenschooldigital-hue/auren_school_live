const QUALITY = 90;
const MAX_WIDTH = 1920;

export default function imageLoader({
  src,
  width,
}: {
  src: string;
  width: number;
  quality?: number;
}) {
  /* SVG: vector, no optimization needed. Serve as-is */
  if (src.split("?")[0].toLowerCase().endsWith(".svg")) {
    return src;
  }

  /* Cloudinary: resize + format + quality directly on Cloudinary */
  if (src.includes("res.cloudinary.com") && src.includes("/image/upload/")) {
    return src.replace(
      "/image/upload/",
            `/image/upload/f_webp,q_${QUALITY},w_${Math.min(width, MAX_WIDTH)},c_limit/`,
    );
  }

  /* everything else (unsplash, local): Next.js optimizer */
  return `/_next/image?url=${encodeURIComponent(src)}&w=${width}&q=${QUALITY}`;
}