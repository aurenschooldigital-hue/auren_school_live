export type ApplicationStatus =
  | "Applied"
  | "Under_Review"
  | "Shortlisted"
  | "Interview_Scheduled"
  | "Interviewed"
  | "Offered"
  | "Hired"
  | "Rejected"
  | "Withdrawn";

export type InterviewStatus =
  | "Not_Scheduled"
  | "Scheduled"
  | "Completed"
  | "Cancelled";

export type OfferStatus =
  | "None"
  | "In_Review"
  | "Extended"
  | "Confirmed"
  | "Declined"
  | "Withdrawn";

export type SafeguardingStatus =
  | "Pending"
  | "In_Progress"
  | "Verified"
  | "Failed";

export interface ApplicationDocument {
  _id: string;
  url: string;
  publicId: string;
  originalFilename: string;
  resourceType: "raw" | "image";
  format?: string | null;
  uploadedAt: string;
}

export interface JobRef {
  _id: string;
  jobTitle: string;
  requisitionNumber?: string;
  department?: string[];
}

export interface UserRef {
  _id: string;
  username: string;
  email: string;
}

export interface JobApplication {
  _id: string;
  jobOpening: JobRef | string;
  jobTitle: string;
  applicantName: string;
  applicationNumber: string;
  email: string;
  phoneNumber: string;
  currentInstitutionAndRole: string;
  teachingExperience: string;
  coverLetter: string;
  documents: ApplicationDocument[];
  consentGiven: boolean;
  consentGivenAt?: string | null;
  status: ApplicationStatus;
  interviewStatus: InterviewStatus;
  interviewMode?: "In_Person" | "Hybrid" | "Online" | null;
  interviewDate?: string | null;
  interviewLocation?: string;
  interviewNotes?: string;
  offerStatus: OfferStatus;
  offerDate?: string | null;
  safeguardingStatus: SafeguardingStatus;
  reviewerNotes?: string;
  rejectionReason?: string;
  assignedSearchChair?: UserRef | string | null;
  reviewedBy?: UserRef | string | null;
  reviewedAt?: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface GetAllApplicationsResponse {
  success: boolean;
  message: string;
  data: JobApplication[];
  total: number;
  pagination: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
    hasNextPage: boolean;
    hasPreviousPage: boolean;
  };
}