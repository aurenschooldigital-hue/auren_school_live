import { apiClient } from "@/lib/apiClient";
import { SummaryApi } from "@/lib/summaryApi";
import { DashboardResponse } from "@/types/dashboardTypes";

export const dashboardService = {
  getOverallData: () =>
    apiClient<DashboardResponse>(SummaryApi.getDashboardData),
};