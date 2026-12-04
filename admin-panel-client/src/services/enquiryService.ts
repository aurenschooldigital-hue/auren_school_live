import { apiClient } from "@/lib/apiClient";
import { SummaryApi } from "@/lib/summaryApi";
import { ApiResponse } from "@/types/authTypes";
import {
  CreateEnquiryPayload,
  Enquiry,
  EnquiryStatus,
  GetAllEnquiriesResponse,
} from "@/types/enquiryTypes";

export const enquiryService = {
  getAll: (params?: { page?: number; limit?: number; paginate?: boolean }) =>
    apiClient<GetAllEnquiriesResponse>(SummaryApi.getAllEnquiries, {
      params,
    }),

  getById: (id: string) =>
    apiClient<ApiResponse<Enquiry>>(SummaryApi.getEnquiryById(id)),

  create: (payload: CreateEnquiryPayload) =>
    apiClient<ApiResponse<Enquiry>>(SummaryApi.createEnquiry, {
      data: payload,
    }),

  updateStatus: (id: string, status: EnquiryStatus) =>
    apiClient<ApiResponse<Enquiry>>(SummaryApi.updateEnquiryStatus(id), {
      data: { status },
    }),

  remove: (id: string) =>
    apiClient<ApiResponse>(SummaryApi.deleteEnquiry(id)),
};