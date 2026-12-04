import { apiClient } from "@/lib/apiClient";
import { SummaryApi } from "@/lib/summaryApi";
import { ApiResponse } from "@/types/authTypes";
import {
  PromotionalPopup,
  PromotionalPopupStatus,
  SavePromotionalPopupPayload,
} from "@/types/promotionalPopupTypes";

function buildPopupFormData(payload: SavePromotionalPopupPayload): FormData {
  const formData = new FormData();
  formData.append("name", payload.name);
  formData.append("destinationUrl", payload.destinationUrl ?? "");
  formData.append("isActive", String(payload.isActive));
  formData.append("status", payload.status);
  formData.append("startDate", payload.startDate ?? "");
  formData.append("endDate", payload.endDate ?? "");

  if (payload.artwork instanceof File) {
    formData.append("artwork", payload.artwork);
  }

  return formData;
}

export const promotionalPopupService = {
  getAll: () =>
    apiClient<ApiResponse<PromotionalPopup[]>>(
      SummaryApi.getAllPromotionalPopups
    ),

  getById: (id: string) =>
    apiClient<ApiResponse<PromotionalPopup>>(
      SummaryApi.getPromotionalPopupById(id)
    ),

  create: (payload: SavePromotionalPopupPayload) =>
    apiClient<ApiResponse<PromotionalPopup>>(
      SummaryApi.createPromotionalPopup,
      { data: buildPopupFormData(payload) }
    ),

  update: (id: string, payload: SavePromotionalPopupPayload) =>
    apiClient<ApiResponse<PromotionalPopup>>(
      SummaryApi.updatePromotionalPopup(id),
      { data: buildPopupFormData(payload) }
    ),

  updateStatus: (
    id: string,
    body: { isActive?: boolean; status?: PromotionalPopupStatus }
  ) =>
    apiClient<ApiResponse<PromotionalPopup>>(
      SummaryApi.updatePromotionalPopupStatus(id),
      { data: body }
    ),

  remove: (id: string) =>
    apiClient<ApiResponse>(SummaryApi.deletePromotionalPopup(id)),
};