export type PromotionalPopupStatus = "Draft" | "Published";

export interface PromotionalArtwork {
  url: string;
  publicId: string;
  originalFilename: string;
  size: number;
}

export interface PromotionalPopupUserRef {
  _id: string;
  username: string;
  email: string;
}

export interface PromotionalPopup {
  _id: string;
  name: string;
  artwork: PromotionalArtwork;
  destinationUrl: string;
  startDate: string | null;
  endDate: string | null;
  isActive: boolean;
  status: PromotionalPopupStatus;
  createdBy?: PromotionalPopupUserRef | string | null;
  updatedBy?: PromotionalPopupUserRef | string | null;
  createdAt: string;
  updatedAt: string;
}

export interface SavePromotionalPopupPayload {
  name: string;
  destinationUrl?: string;
  startDate?: string | null;
  endDate?: string | null;
  isActive: boolean;
  status: PromotionalPopupStatus;
  artwork?: File | null;
}