import { Enquiry } from "./enquiryTypes";
import { Contact } from "./contactTypes";

export interface GalleryItem {
  _id: string;
  title: string;
  category?: string;
  status: "Active" | "Inactive";
  mediaUrl?: string;
  images?: Array<{ url: string }>;
  createdAt: string;
}

export interface DashboardSummary {
  // Enquiries
  totalEnquiries: number;
  pendingEnquiries: number;
  contactedEnquiries: number;
  inProgressEnquiries: number;
  convertedEnquiries: number;
  closedEnquiries: number;

  // Contacts
  totalContacts: number;
  pendingContacts: number;
  scheduledContacts: number;
  completedContacts: number;

  // Careers / Applications
  totalApplications: number;
  receivedThisWeek: number;
  underReview: number;
  shortlisted: number;
  hired: number;

  // Job Openings
  totalJobOpenings: number;
  publishedJobOpenings: number;
  draftJobOpenings: number;
  closedJobOpenings: number;

  // Gallery
  totalGalleries: number;
  activeGalleries: number;
  inactiveGalleries: number;
}

export interface DashboardOverallData {
  summary: DashboardSummary;
  recentAdmissionEnquiries: Enquiry[];
  recentContacts: Contact[];
  recentGalleries: GalleryItem[];
}

export interface DashboardResponse {
  success: boolean;
  message: string;
  data: DashboardOverallData;
}