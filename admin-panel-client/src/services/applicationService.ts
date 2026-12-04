import { apiClient } from "@/lib/apiClient";
import { SummaryApi } from "@/lib/summaryApi";
import { ApiResponse } from "@/types/authTypes";
import {
  ApplicationStatus,
  GetAllApplicationsResponse,
  JobApplication,
} from "@/types/applicationTypes";

export const applicationService = {
  getAll: (params?: {
    status?: string;
    jobOpening?: string;
    search?: string;
    page?: number;
    limit?: number;
    paginate?: boolean;
    sortBy?: string;
    sortOrder?: "asc" | "desc";
  }) =>
    apiClient<GetAllApplicationsResponse>(SummaryApi.getAllJobApplications, {
      params: { paginate: false, ...params },
    }),

  getById: (id: string) =>
    apiClient<ApiResponse<JobApplication>>(
      SummaryApi.getJobApplicationById(id)
    ),

  update: (
    id: string,
    payload: {
      status?: ApplicationStatus;
      reviewerNotes?: string;
      interviewDate?: string | null;
      interviewLocation?: string;
      rejectionReason?: string;
    }
  ) =>
    apiClient<ApiResponse<JobApplication>>(
      SummaryApi.updateJobApplication(id),
      {
        data: payload,
      }
    ),

  remove: (id: string) =>
    apiClient<ApiResponse<JobApplication>>(
      SummaryApi.deleteJobApplication(id)
    ),
};