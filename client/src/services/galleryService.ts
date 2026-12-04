import api from "@/common/apiClient";
import SummaryApi from "@/common/SummaryApi";

export type GalleryImage = {
  _id?: string;
  url: string;
  tag?: string;
  tags?: string[];
  title?: string;
  uploadedAt?: string;
};

export type Gallery = {
  _id?: string;
  images?: GalleryImage[];
  title: string;
  status?: string;
  createdAt?: string;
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