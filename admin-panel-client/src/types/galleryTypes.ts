export type GalleryStatus = "Active" | "Inactive";

export type ImageOrientation = "portrait" | "landscape";

export interface GalleryImage {
  _id: string;
  title?: string;
  url: string;
  public_id: string;
  originalFilename: string;
  tag?: string;
  tags?: string[];
  orientation?: ImageOrientation | null;
  width?: number;
  height?: number;
  uploadedAt: string;
}

export interface GalleryUserRef {
  _id: string;
  username: string;
  email: string;
}

export interface Gallery {
  _id: string;
  title?: string;
  images: GalleryImage[];
  status: GalleryStatus;
  createdBy: GalleryUserRef | string;
  updatedBy?: GalleryUserRef | string | null;
  createdAt: string;
  updatedAt: string;
}

export interface GetAllGalleriesResponse {
  success: boolean;
  message: string;
  total: number;
  data: Gallery[];
}

export interface ExistingImageUpdate {
  _id: string;
  title: string;
  tag: string;
}