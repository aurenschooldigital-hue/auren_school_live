import { apiClient } from "@/lib/apiClient";
import { SummaryApi } from "@/lib/summaryApi";
import { ApiResponse } from "@/types/authTypes";
import {
  CreateNewsEventPayload,
  GetAllNewsEventsResponse,
  NewsEvent,
  UpdateNewsEventPayload,
} from "@/types/newsEventTypes";

function createFormDataFromPayload(
  payload: CreateNewsEventPayload | UpdateNewsEventPayload
): FormData {
  const formData = new FormData();

  if (payload.headline !== undefined) {
    formData.append("headline", payload.headline);
  }
  if (payload.slug !== undefined) {
    formData.append("slug", payload.slug);
  }
  if (payload.eventDate !== undefined) {
    formData.append("eventDate", payload.eventDate);
  }
  if (payload.eventTime !== undefined) {
    formData.append("eventTime", payload.eventTime);
  }
  if (payload.timezone !== undefined) {
    formData.append("timezone", payload.timezone);
  }
  if (payload.campusLocation !== undefined) {
    formData.append("campusLocation", payload.campusLocation);
  }
  if (payload.synopsis !== undefined) {
    formData.append("synopsis", payload.synopsis);
  }
  if (payload.status !== undefined) {
    formData.append("status", payload.status);
  }

  if (payload.entryClassification !== undefined) {
    formData.append(
      "entryClassification",
      JSON.stringify(payload.entryClassification)
    );
  }

  if (payload.syndication !== undefined) {
    formData.append("syndication", JSON.stringify(payload.syndication));
  }

  if (payload.primaryMedia instanceof File) {
    formData.append("primaryMedia", payload.primaryMedia);
  }

  return formData;
}

export const newsEventService = {
  getAll: (params?: {
    page?: number;
    limit?: number;
    paginate?: boolean;
    search?: string;
    status?: string;
    entryClassification?: string;
  }) =>
    apiClient<GetAllNewsEventsResponse>(SummaryApi.getAllNewsEvents, {
      params,
    }),

  getById: (id: string) =>
    apiClient<ApiResponse<NewsEvent>>(SummaryApi.getNewsEventById(id)),

  create: (payload: CreateNewsEventPayload) => {
    const formData = createFormDataFromPayload(payload);
    return apiClient<ApiResponse<NewsEvent>>(SummaryApi.createNewsEvent, {
      data: formData,
    });
  },

  update: (id: string, payload: UpdateNewsEventPayload) => {
    const formData = createFormDataFromPayload(payload);
    return apiClient<ApiResponse<NewsEvent>>(SummaryApi.updateNewsEvent(id), {
      data: formData,
    });
  },

  remove: (id: string) =>
    apiClient<ApiResponse<NewsEvent>>(SummaryApi.deleteNewsEvent(id)),
};