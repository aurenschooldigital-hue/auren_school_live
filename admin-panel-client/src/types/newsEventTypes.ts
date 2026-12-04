export type NewsEventStatus = "Draft" | "Published" | "Archived";

export interface NewsEventImage {
  url: string;
  public_id: string;
  originalFilename: string;
}

export interface NewsEventSyndication {
  pinToHomepage: boolean;
  enablePublicRSVP: boolean;
  syndicateToAdmissions: boolean;
  dispatchEmailDigest: boolean;
}

export interface NewsEventUserRef {
  _id: string;
  name?: string;
  username?: string;
  email: string;
}

export interface NewsEvent {
  _id: string;
  chronicleCode: string;
  entryClassification: string[];
  headline: string;
  slug: string;
  eventDate?: string;
  eventTime?: string;
  timezone: string;
  campusLocation?: string;
  primaryMedia: NewsEventImage;
  synopsis?: string;
  syndication?: NewsEventSyndication;
  status: NewsEventStatus;
  publishedAt?: string | null;
  createdBy?: NewsEventUserRef | string;
  updatedBy?: NewsEventUserRef | string;
  createdAt: string;
  updatedAt: string;
}

export interface NewsEventPagination {
  totalRecords: number;
  currentPage: number;
  limit: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPrevPage: boolean;
}

export interface GetAllNewsEventsResponse {
  success: boolean;
  message: string;
  data: NewsEvent[];
  pagination: NewsEventPagination;
}

export interface CreateNewsEventPayload {
  headline: string;
  slug?: string;
  entryClassification?: string[];
  eventDate?: string;
  eventTime?: string;
  timezone?: string;
  campusLocation?: string;
  synopsis?: string;
  syndication?: NewsEventSyndication;
  status?: NewsEventStatus;
  primaryMedia: File;
}

export interface UpdateNewsEventPayload {
  headline?: string;
  slug?: string;
  entryClassification?: string[];
  eventDate?: string;
  eventTime?: string;
  timezone?: string;
  campusLocation?: string;
  synopsis?: string;
  syndication?: NewsEventSyndication;
  status?: NewsEventStatus;
  primaryMedia?: File;
}