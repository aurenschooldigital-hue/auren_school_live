import mongoose from "mongoose";
import sharp from "sharp";

import * as galleryRepo from "../repositories/galleryRepo.js";

import {
  uploadToCloudinary,
  deleteFromCloudinary,
} from "../utils/cloudinaryUtil.js";

import { paginationHelper } from "../utils/paginationHelper.js";

const GALLERY_FOLDER = "auren/gallery";

// Parse JSON fields received through multipart/form-data
const parseArray = (value, fieldName) => {
  if (value === undefined || value === null || value === "") {
    return [];
  }

  if (Array.isArray(value)) {
    return value;
  }

  try {
    const parsed = JSON.parse(value);

    if (!Array.isArray(parsed)) {
      throw new Error();
    }

    return parsed;
  } catch {
    throw new Error(`${fieldName} must be a valid JSON array`);
  }
};

// Normalize single image tag
const normalizeTag = (tag) => {
  if (Array.isArray(tag)) {
    return String(tag[0] || "").trim();
  }
  return tag !== undefined && tag !== null ? String(tag).trim() : "";
};

// Read real pixel size from the uploaded buffer (never blocks the upload)
const getImageDimensions = async (buffer) => {
  try {
    const meta = await sharp(buffer).metadata();
    let width = meta.width || 0;
    let height = meta.height || 0;

    // EXIF orientation 5-8 means the image is displayed rotated 90deg
    if (meta.orientation && meta.orientation >= 5) {
      [width, height] = [height, width];
    }

    return { width, height };
  } catch (error) {
    console.error("Image metadata read failed:", error.message);
    return { width: 0, height: 0 };
  }
};

// Square images are treated as landscape
const getOrientation = ({ width, height }) => {
  if (!width || !height) return null;
  return height > width ? "portrait" : "landscape";
};

// Upload images to Cloudinary
const uploadGalleryFiles = async (
  files,
  imageTags = [],
  imageTitles = []
) => {
  const uploadedImages = [];

  try {
    for (let i = 0; i < files.length; i++) {
      const file = files[i];

      const dimensions = await getImageDimensions(file.buffer);

      const cloudinaryResult = await uploadToCloudinary(
        file.buffer,
        GALLERY_FOLDER,
        "image"
      );

      uploadedImages.push({
        title: String(imageTitles[i] || "").trim(),
        url: cloudinaryResult.url,
        public_id: cloudinaryResult.publicId,
        originalFilename: file.originalname,
        tag: normalizeTag(imageTags[i]),
        orientation: getOrientation(dimensions),
        width: dimensions.width,
        height: dimensions.height,
        uploadedAt: new Date(),
      });
    }

    return uploadedImages;
  } catch (error) {
    await Promise.allSettled(
      uploadedImages.map((image) =>
        deleteFromCloudinary(image.public_id)
      )
    );

    throw error;
  }
};

// CREATE GALLERY
export const createGalleryService = async (
  data,
  files,
  userId
) => {
  if (!userId || !mongoose.isValidObjectId(userId)) {
    throw new Error("Valid creator ID is required");
  }

  if (!files || files.length === 0) {
    throw new Error("At least one gallery image is required");
  }

  const imageTags = parseArray(data.imageTags, "Image tags");
  const imageTitles = parseArray(data.imageTitles, "Image titles");

  if (imageTags.length > files.length) {
    throw new Error("Image tags cannot exceed the number of images");
  }

  if (imageTitles.length > files.length) {
    throw new Error("Image titles cannot exceed the number of images");
  }

  const uploadedImages = await uploadGalleryFiles(
    files,
    imageTags,
    imageTitles
  );

  try {
    return await galleryRepo.createGalleryRepo({
      title: data.title?.trim() || "",
      status: data.status || "Active",
      images: uploadedImages,
      createdBy: userId,
    });
  } catch (error) {
    await Promise.allSettled(
      uploadedImages.map((image) =>
        deleteFromCloudinary(image.public_id)
      )
    );

    throw error;
  }
};

// UPDATE GALLERY
export const updateGalleryService = async (
  id,
  data,
  files = [],
  userId
) => {
  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new Error("Invalid gallery ID");
  }

  const existingGallery = await galleryRepo.getGalleryByIdRepo(id);

  if (!existingGallery) {
    throw new Error("Gallery not found");
  }

  const existingImagesInput =
    data.existingImages !== undefined
      ? parseArray(data.existingImages, "Existing images")
      : existingGallery.images.map((image) => ({
          _id: image._id.toString(),
          title: image.title,
          tag: image.tag,
        }));

  const retainedImages = [];

  for (const item of existingImagesInput) {
    const existingImage = existingGallery.images.find(
      (image) => image._id.toString() === String(item._id)
    );

    if (!existingImage) {
      throw new Error("Invalid existing gallery image");
    }

    // toObject() keeps orientation / width / height untouched
    retainedImages.push({
      ...existingImage.toObject(),
      title:
        item.title !== undefined
          ? String(item.title).trim()
          : existingImage.title,
      tag:
        item.tag !== undefined
          ? normalizeTag(item.tag)
          : existingImage.tag,
    });
  }

  const imageTags = parseArray(data.imageTags, "Image tags");
  const imageTitles = parseArray(data.imageTitles, "Image titles");

  if (imageTags.length > files.length) {
    throw new Error("Image tags cannot exceed the number of new images");
  }

  if (imageTitles.length > files.length) {
    throw new Error("Image titles cannot exceed the number of new images");
  }

  const newImages = files.length
    ? await uploadGalleryFiles(files, imageTags, imageTitles)
    : [];

  const updatedImages = [...retainedImages, ...newImages];

  if (updatedImages.length === 0) {
    throw new Error("Gallery must contain at least one image");
  }

  const updateData = {
    images: updatedImages,
    updatedBy: userId,
  };

  if (data.title !== undefined) {
    updateData.title = data.title.trim();
  }

  if (data.status !== undefined) {
    if (!["Active", "Inactive"].includes(data.status)) {
      throw new Error("Invalid gallery status");
    }

    updateData.status = data.status;
  }

  let updatedGallery;

  try {
    updatedGallery = await galleryRepo.updateGalleryRepo(id, updateData);

    if (!updatedGallery) {
      throw new Error("Gallery not found");
    }
  } catch (error) {
    await Promise.allSettled(
      newImages.map((image) =>
        deleteFromCloudinary(image.public_id)
      )
    );

    throw error;
  }

  const retainedPublicIds = new Set(
    retainedImages.map((image) => image.public_id)
  );

  const removedImages = existingGallery.images.filter(
    (image) => !retainedPublicIds.has(image.public_id)
  );

  const cleanupResults = await Promise.allSettled(
    removedImages.map((image) =>
      deleteFromCloudinary(image.public_id)
    )
  );

  cleanupResults.forEach((result) => {
    if (result.status === "rejected") {
      console.error(
        "Removed gallery image cleanup failed:",
        result.reason?.message
      );
    }
  });

  return updatedGallery;
};

// VIEW ONE GALLERY
export const getGalleryByIdService = async (id) => {
  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new Error("Invalid gallery ID");
  }

  const gallery = await galleryRepo.getGalleryByIdRepo(id);

  if (!gallery) {
    throw new Error("Gallery not found");
  }

  return gallery;
};

// VIEW ALL GALLERIES
export const getAllGalleriesService = async (filter = {}) => {
  const query = {};

  if (filter.status) {
    if (!["Active", "Inactive"].includes(filter.status)) {
      throw new Error("Invalid gallery status");
    }

    query.status = filter.status;
  }

  const { page, limit, paginate, skip } = paginationHelper(filter);

  const total = await galleryRepo.countGalleriesRepo(query);

  const galleries = await galleryRepo.getAllGalleriesRepo(query, {
    skip,
    limit,
    paginate,
  });

  const totalPages = paginate ? Math.ceil(total / limit) : 1;

  return {
    total,
    galleries,
    pagination: {
      totalRecords: total,
      currentPage: page,
      limit: paginate ? limit : total,
      totalPages,
      hasNextPage: paginate && page < totalPages,
      hasPrevPage: paginate && page > 1,
    },
  };
};

// PERMANENTLY DELETE GALLERY
export const deleteGalleryService = async (id) => {
  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new Error("Invalid gallery ID");
  }

  const gallery = await galleryRepo.getGalleryByIdRepo(id);

  if (!gallery) {
    throw new Error("Gallery not found");
  }

  const cleanupResults = await Promise.allSettled(
    gallery.images.map((image) =>
      deleteFromCloudinary(image.public_id)
    )
  );

  const failedDeletions = cleanupResults.filter(
    (result) => result.status === "rejected"
  );

  if (failedDeletions.length > 0) {
    throw new Error(
      "Some gallery images could not be deleted from Cloudinary. Gallery record was not deleted."
    );
  }

  const deletedGallery = await galleryRepo.deleteGalleryRepo(id);

  if (!deletedGallery) {
    throw new Error("Failed to permanently delete gallery");
  }

  return deletedGallery;
};