export type CropArea = { x: number; y: number; width: number; height: number };

const loadImage = (src: string) =>
  new Promise<HTMLImageElement>((resolve, reject) => {
    const img = new window.Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error("Could not load image for cropping"));
    img.src = src;
  });

export async function getCroppedFile(
  src: string,
  area: CropArea,
  outWidth: number,
  outHeight: number,
  originalName: string
): Promise<File> {
  const img = await loadImage(src);

  const canvas = document.createElement("canvas");
  canvas.width = outWidth;
  canvas.height = outHeight;

  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas is not supported");

  ctx.imageSmoothingQuality = "high";
  ctx.drawImage(
    img,
    area.x,
    area.y,
    area.width,
    area.height,
    0,
    0,
    outWidth,
    outHeight
  );

  const blob = await new Promise<Blob | null>((resolve) =>
    canvas.toBlob(resolve, "image/webp", 0.92)
  );
  if (!blob) throw new Error("Crop export failed");

  const ext = blob.type === "image/webp" ? "webp" : "png";
  const base = originalName.replace(/\.[^.]+$/, "") || "image";

  return new File([blob], `${base}.${ext}`, { type: blob.type });
}