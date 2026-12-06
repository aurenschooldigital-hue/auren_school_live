import api from "@/common/apiClient";
import SummaryApi from "@/common/SummaryApi";

export type ImageOrientation = "portrait" | "landscape";

export type GalleryImage = {
  _id?: string;
  url: string;
  tag?: string;
  tags?: string[];
  title?: string;
  orientation?: ImageOrientation | null;
  width?: number;
  height?: number;
  uploadedAt?: string;
};

export type Gallery = {
  _id?: string;
  images?: GalleryImage[];
  title: string;
  status?: string;
  createdAt?: string;
};

/*
  Returns the image orientation, or null when it cannot be known (old data).
  Order: server orientation -> width/height -> null
*/
export const getImageOrientation = (
  img?: Partial<GalleryImage> | null,
): ImageOrientation | null => {
  if (!img) return null;
  if (img.orientation === "portrait" || img.orientation === "landscape") {
    return img.orientation;
  }
  if (
    typeof img.width === "number" &&
    typeof img.height === "number" &&
    img.width > 0 &&
    img.height > 0
  ) {
    return img.height > img.width ? "portrait" : "landscape";
  }
  return null;
};

export const fetchAllActiveGalleries = async (): Promise<Gallery[]> => {
  const firstRes = await api.get(SummaryApi.getAllGalleries.url, {
    params: {
      status: "Active",
      page: 1,
      limit: 100,
    },
  });

  const firstData = firstRes.data;
  const allGalleries = [...(firstData?.data ?? [])];
  const pagination = firstData?.pagination;

  // Safe check for totalPages > 1 (handles 0 or undefined correctly)
  if (pagination && pagination.totalPages > 1) {
    const remainingPages = await Promise.all(
      Array.from({ length: pagination.totalPages - 1 }, (_, i) =>
        api.get(SummaryApi.getAllGalleries.url, {
          params: {
            status: "Active",
            page: i + 2,
            limit: pagination.limit,
          },
        }),
      ),
    );

    remainingPages.forEach((res) => {
      allGalleries.push(...(res.data?.data ?? []));
    });
  }

  return allGalleries;
};