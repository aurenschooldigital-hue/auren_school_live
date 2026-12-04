import { apiClient } from "@/lib/apiClient";
import { SummaryApi } from "@/lib/summaryApi";
import { ApiResponse } from "@/types/authTypes";
import {
  Contact,
  ContactStatus,
  CreateContactPayload,
  GetAllContactsResponse,
  UpdateContactPayload,
} from "@/types/contactTypes";

export const contactService = {
  getAll: (params?: {
    page?: number;
    limit?: number;
    paginate?: boolean;
    search?: string;
    status?: string;
    sortBy?: string;
    sortOrder?: "asc" | "desc";
  }) =>
    apiClient<GetAllContactsResponse>(SummaryApi.getAllContacts, {
      params,
    }),

  getById: (id: string) =>
    apiClient<ApiResponse<Contact>>(SummaryApi.getContactById(id)),

  create: (payload: CreateContactPayload) =>
    apiClient<ApiResponse<Contact>>(SummaryApi.createContact, {
      data: payload,
    }),

  update: (id: string, payload: UpdateContactPayload) =>
    apiClient<ApiResponse<Contact>>(SummaryApi.updateContact(id), {
      data: payload,
    }),

  updateStatus: (id: string, status: ContactStatus) =>
    apiClient<ApiResponse<Contact>>(SummaryApi.updateContactStatus(id), {
      data: { status },
    }),

  remove: (id: string) =>
    apiClient<ApiResponse>(SummaryApi.deleteContact(id)),
};