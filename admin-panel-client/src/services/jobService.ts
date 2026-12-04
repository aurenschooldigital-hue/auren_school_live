import { apiClient } from "@/lib/apiClient";
import { SummaryApi } from "@/lib/summaryApi";
import { ApiResponse } from "@/types/authTypes";
import {
  GetAllJobOpeningsResponse,
  JobOpening,
  JobOpeningPayload,
  JobStatus,
} from "@/types/jobTypes";

export const jobService = {
  getAll: (params?: {
    status?: string;
    department?: string;
    search?: string;
    page?: number;
    limit?: number;
    paginate?: boolean;
  }) =>
    apiClient<GetAllJobOpeningsResponse>(SummaryApi.getAllJobOpenings, {
      params: { paginate: false, ...params },
    }),

  getById: (id: string) =>
    apiClient<ApiResponse<JobOpening>>(SummaryApi.getJobOpeningById(id)),

  create: (payload: JobOpeningPayload) =>
    apiClient<ApiResponse<JobOpening>>(SummaryApi.createJobOpening, {
      data: payload,
    }),

  update: (id: string, payload: Partial<JobOpeningPayload>) =>
    apiClient<ApiResponse<JobOpening>>(SummaryApi.updateJobOpening(id), {
      data: payload,
    }),

  updateStatus: (id: string, status: JobStatus) =>
    apiClient<ApiResponse<JobOpening>>(SummaryApi.updateJobOpeningStatus(id), {
      data: { status },
    }),

  remove: (id: string) =>
    apiClient<ApiResponse<JobOpening>>(SummaryApi.deleteJobOpening(id)),
};