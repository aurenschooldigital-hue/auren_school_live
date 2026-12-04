export type EnquiryStatus =
  | "New"
  | "Contacted"
  | "In_Progress"
  | "Visit_Scheduled"
  | "Enrollment_Ready"
  | "Converted"
  | "Closed";

export type RelationshipToStudent =
  | "Father"
  | "Mother"
  | "Parent"
  | "Guardian"
  | "Uncle"
  | "Other";

export interface EnquiryUserRef {
  _id: string;
  username: string;
  email: string;
}

export interface Enquiry {
  _id: string;
  fullName: string;
  email: string;
  countryCode: string;
  phoneNumber: string;
  relationshipToStudent: RelationshipToStudent;
  studentFullName: string | null;
  existingSchool: string | null;
  gradeInterestedIn: string[];
  academicYearOfInterest: string[];
  focusOfEnquiry: string[];
  additionalInquiries: string | null;
  consent: boolean;
  status: EnquiryStatus;
  updatedBy?: EnquiryUserRef | string | null;
  createdAt: string;
  updatedAt: string;
}

export interface EnquirySummary {
  totalIntake: number;
  newUnreviewed: number;
  underReview: number;
  underReviewPercentage: number;
  visitScheduled: number;
  visitScheduledPercentage: number;
  enrollmentReady: number;
}

export interface GetAllEnquiriesResponse {
  success: boolean;
  message: string;
  data: Enquiry[];
  summary: EnquirySummary;
}

export interface CreateEnquiryPayload {
  fullName: string;
  email: string;
  countryCode: string;
  phoneNumber: string;
  relationshipToStudent: RelationshipToStudent;
  studentFullName?: string;
  existingSchool?: string;
  gradeInterestedIn: string[];
  academicYearOfInterest: string[];
  focusOfEnquiry: string[];
  additionalInquiries?: string;
  consent: boolean;
}