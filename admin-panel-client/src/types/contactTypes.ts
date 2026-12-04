export type ContactStatus =
  | "Pending"
  | "Contacted"
  | "Scheduled"
  | "Completed"
  | "Cancelled";

export interface Contact {
  _id: string;
  fullName: string;
  email: string;
  countryCode: string;
  phone: string;
  anticipatedGradeLevel: string;
  preferredDate: string;
  preferredWindow: string;
  discussionAreas: string;
  status: ContactStatus;
  createdAt: string;
  updatedAt: string;
}

export interface ContactDashboardSummary {
  total: number;
  pending: number;
  contacted: number;
  scheduled: number;
  completed: number;
  cancelled: number;
  today: number;
}

export interface ContactPagination {
  currentPage: number;
  limit: number;
  totalRecords: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPrevPage: boolean;
  paginate: boolean;
}

export interface GetAllContactsResponse {
  success: boolean;
  message: string;
  summary: ContactDashboardSummary;
  total: number;
  data: Contact[];
  pagination: ContactPagination;
}

export interface CreateContactPayload {
  fullName: string;
  email: string;
  countryCode?: string;
  phone: string;
  anticipatedGradeLevel: string;
  preferredDate: string; // ISO date format YYYY-MM-DD
  preferredWindow: string;
  discussionAreas?: string;
}

export interface UpdateContactPayload {
  fullName?: string;
  email?: string;
  countryCode?: string;
  phone?: string;
  anticipatedGradeLevel?: string;
  preferredDate?: string;
  preferredWindow?: string;
  discussionAreas?: string;
}