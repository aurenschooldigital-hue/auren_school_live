import { apiClient } from "@/lib/apiClient";
import { SummaryApi } from "@/lib/summaryApi";
import { ApiResponse } from "@/types/authTypes";
import {
  ExistingImageUpdate,
  Gallery,
  GalleryStatus,
  GetAllGalleriesResponse,
} from "@/types/galleryTypes";

export const galleryService = {
  getAll: (params?: {
    status?: GalleryStatus;
    page?: number;
    limit?: number;
    paginate?: boolean;
  }) =>
    apiClient<GetAllGalleriesResponse>(SummaryApi.getAllGalleries, {
      params: { paginate: false, ...params },
    }),

  getById: (id: string) =>
    apiClient<ApiResponse<Gallery>>(SummaryApi.getGalleryById(id)),

  create: (payload: {
    status: GalleryStatus;
    files: File[];
    imageTags: string[];
    imageTitles: string[];
  }) => {
    const formData = new FormData();
    formData.append("status", payload.status);
    payload.files.forEach((file) => formData.append("images", file));
    formData.append("imageTags", JSON.stringify(payload.imageTags));
    formData.append("imageTitles", JSON.stringify(payload.imageTitles));

    return apiClient<ApiResponse<Gallery>>(SummaryApi.createGallery, {
      data: formData,
    });
  },

  update: (
    id: string,
    payload: {
      status?: GalleryStatus;
      existingImages?: ExistingImageUpdate[];
      newFiles?: File[];
      newImageTags?: string[];
      newImageTitles?: string[];
    }
  ) => {
    const formData = new FormData();
    if (payload.status !== undefined) formData.append("status", payload.status);
    if (payload.existingImages !== undefined) {
      formData.append("existingImages", JSON.stringify(payload.existingImages));
    }
    if (payload.newFiles && payload.newFiles.length > 0) {
      payload.newFiles.forEach((file) => formData.append("images", file));
      formData.append("imageTags", JSON.stringify(payload.newImageTags || []));
      formData.append(
        "imageTitles",
        JSON.stringify(payload.newImageTitles || [])
      );
    }

    return apiClient<ApiResponse<Gallery>>(SummaryApi.updateGallery(id), {
      data: formData,
    });
  },

  remove: (id: string) =>
    apiClient<ApiResponse<Gallery>>(SummaryApi.deleteGallery(id)),
};