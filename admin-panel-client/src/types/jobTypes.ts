export type JobStatus = "Draft" | "Published" | "Inactive" | "Closed";

export interface PublishingChannels {
  publicPortal: boolean;
  tesGlobal: boolean;
  linkedinEducation: boolean;
}

export interface JobUserRef {
  _id: string;
  username: string;
  email: string;
}

export interface JobOpening {
  _id: string;
  jobTitle: string;
  department: string[];
  gradeLevels: string[];
  location: string;
  employmentModality: string[];
  remunerationBandAndTenor: string[];
  responsibilities: string;
  requiredQualifications: string[];
  publishingChannels: PublishingChannels;
  status: JobStatus;
  requisitionNumber?: string;
  closingDate?: string | null;
  createdBy?: JobUserRef | string;
  updatedBy?: JobUserRef | string | null;
  createdAt: string;
  updatedAt: string;
}

export interface JobOpeningSummary {
  activeOpenings: {
    total: number;
    academic: number;
    leadership: number;
  };
  applications: {
    total: number;
    receivedThisWeek: number;
    screened: number;
    screenedPercentage: number;
  };
  closingSoon: {
    total: number;
    openings: Array<{
      _id: string;
      jobTitle: string;
      requisitionNumber?: string;
      closingDate: string;
    }>;
  };
  recruitingDepartments: {
    total: number;
    departments: string[];
  };
  portalAndFeeds: {
    publicPortal: {
      enabled: number;
      totalPublished: number;
    };
    tesGlobal: { enabled: number };
    linkedinEducation: { enabled: number };
    syncTrackingAvailable: boolean;
  };
}

export interface GetAllJobOpeningsResponse {
  success: boolean;
  message: string;
  summary: JobOpeningSummary;
  total: number;
  data: JobOpening[];
}

export interface JobOpeningPayload {
  jobTitle: string;
  department: string[];
  gradeLevels: string[];
  location: string;
  employmentModality: string[];  remunerationBandAndTenor: string[];
  responsibilities: string;
  requiredQualifications: string[];
  publishingChannels: PublishingChannels;
  status: JobStatus;
  requisitionNumber?: string;
  closingDate?: string | null;
}