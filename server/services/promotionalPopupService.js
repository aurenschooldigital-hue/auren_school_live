import mongoose from "mongoose";
import * as popupRepo from "../repositories/promotionalPopupRepo.js";
import {
  uploadToCloudinary,
  deleteFromCloudinary,
} from "../utils/cloudinaryUtil.js";

const parseBoolean = (val, fallback = false) => {
  if (typeof val === "boolean") return val;
  if (typeof val === "string") {
    if (val.toLowerCase() === "true") return true;
    if (val.toLowerCase() === "false") return false;
  }
  return fallback;
};

const parseOptionalDate = (val) => {
  if (val === undefined) return undefined;
  if (val === null || val === "" || val === "null") return null;
  const parsed = new Date(val);
  if (isNaN(parsed.getTime())) {
    throw new Error("Invalid date & time format");
  }
  return parsed;
};

const validateDestinationUrl = (url) => {
  if (!url || !url.trim()) return "";
  const trimmed = url.trim();
  const isValid =
    trimmed.startsWith("https://") ||
    trimmed.startsWith("http://") ||
    trimmed.startsWith("/");
  if (!isValid) {
    throw new Error(
      "Destination URL must start with https://, http://, or /"
    );
  }
  return trimmed;
};

// ------------------------------------------
// CREATE PROMOTIONAL POPUP
// ------------------------------------------

export const createPromotionalPopupService = async (
  data,
  file,
  userId = null
) => {
  if (!data.name?.trim()) {
    throw new Error("Promotional name is required");
  }
  if (!file) {
    throw new Error("Promotional artwork image is required");
  }

  const status = data.status === "Published" ? "Published" : "Draft";
  const isActive = parseBoolean(data.isActive, true);
  const destinationUrl = validateDestinationUrl(data.destinationUrl);
  const startDate = parseOptionalDate(data.startDate) ?? null;
  const endDate = parseOptionalDate(data.endDate) ?? null;

  if (startDate && endDate && endDate <= startDate) {
    throw new Error("Display end date & time must be after start date & time");
  }

  let uploadedImage = null;

  try {
    uploadedImage = await uploadToCloudinary(
      file.buffer,
      "auren/promotional-popup"
    );

    const popup = await popupRepo.createPromotionalPopupRepo({
      name: data.name.trim(),
      artwork: {
        url: uploadedImage.url,
        publicId: uploadedImage.publicId,
        originalFilename: file.originalname,
        size: file.size || 0,
      },
      destinationUrl,
      startDate,
      endDate,
      isActive,
      status,
      createdBy: userId,
      updatedBy: userId,
    });

    // Enforce single active published popup rule
    if (popup.isActive && popup.status === "Published") {
      await popupRepo.deactivateOtherPopupsRepo(popup._id);
    }

    return await popupRepo.getPromotionalPopupByIdRepo(popup._id);
  } catch (error) {
    if (uploadedImage?.publicId) {
      await deleteFromCloudinary(uploadedImage.publicId, "image").catch(
        () => {}
      );
    }
    throw error;
  }
};

// ------------------------------------------
// GET ALL PROMOTIONAL POPUPS (ADMIN)
// ------------------------------------------

export const getAllPromotionalPopupsService = async () => {
  return await popupRepo.getAllPromotionalPopupsRepo();
};

// ------------------------------------------
// GET ACTIVE PROMOTIONAL POPUP (PUBLIC WEBSITE)
// ------------------------------------------

export const getActivePromotionalPopupService = async () => {
  return await popupRepo.getActivePromotionalPopupRepo(new Date());
};

// ------------------------------------------
// GET BY ID
// ------------------------------------------

export const getPromotionalPopupByIdService = async (id) => {
  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new Error("Invalid promotional popup ID");
  }
  const popup = await popupRepo.getPromotionalPopupByIdRepo(id);
  if (!popup) {
    throw new Error("Promotional popup not found");
  }
  return popup;
};

// ------------------------------------------
// UPDATE PROMOTIONAL POPUP
// ------------------------------------------

export const updatePromotionalPopupService = async (
  id,
  data,
  file = null,
  userId = null
) => {
  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new Error("Invalid promotional popup ID");
  }

  const existing = await popupRepo.getPromotionalPopupByIdRepo(id);
  if (!existing) {
    throw new Error("Promotional popup not found");
  }

  const updateData = { updatedBy: userId };

  if (data.name !== undefined) {
    if (!data.name.trim()) throw new Error("Promotional name is required");
    updateData.name = data.name.trim();
  }

  if (data.destinationUrl !== undefined) {
    updateData.destinationUrl = validateDestinationUrl(data.destinationUrl);
  }

  if (data.status !== undefined) {
    if (!["Draft", "Published"].includes(data.status)) {
      throw new Error("Invalid popup status");
    }
    updateData.status = data.status;
  }

  if (data.isActive !== undefined) {
    updateData.isActive = parseBoolean(data.isActive, existing.isActive);
  }

  const parsedStart = parseOptionalDate(data.startDate);
  const parsedEnd = parseOptionalDate(data.endDate);

  if (parsedStart !== undefined) updateData.startDate = parsedStart;
  if (parsedEnd !== undefined) updateData.endDate = parsedEnd;

  const finalStart =
    updateData.startDate !== undefined
      ? updateData.startDate
      : existing.startDate;
  const finalEnd =
    updateData.endDate !== undefined ? updateData.endDate : existing.endDate;

  if (finalStart && finalEnd && finalEnd <= finalStart) {
    throw new Error("Display end date & time must be after start date & time");
  }

  let uploadedImage = null;

  try {
    if (file) {
      uploadedImage = await uploadToCloudinary(
        file.buffer,
        "auren/promotional-popup"
      );

      updateData.artwork = {
        url: uploadedImage.url,
        publicId: uploadedImage.publicId,
        originalFilename: file.originalname,
        size: file.size || 0,
      };
    }

    const updated = await popupRepo.updatePromotionalPopupRepo(id, updateData);

    // Enforce single active published popup rule
    if (updated.isActive && updated.status === "Published") {
      await popupRepo.deactivateOtherPopupsRepo(updated._id);
    }

    // Delete old artwork after successful update
    if (uploadedImage && existing.artwork?.publicId) {
      await deleteFromCloudinary(existing.artwork.publicId, "image").catch(
        (err) => console.error("Old popup artwork cleanup failed:", err.message)
      );
    }

    return await popupRepo.getPromotionalPopupByIdRepo(updated._id);
  } catch (error) {
    if (uploadedImage?.publicId) {
      await deleteFromCloudinary(uploadedImage.publicId, "image").catch(
        () => {}
      );
    }
    throw error;
  }
};

// ------------------------------------------
// TOGGLE ACTIVE STATUS
// ------------------------------------------

export const updatePromotionalPopupStatusService = async (
  id,
  { isActive, status },
  userId = null
) => {
  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new Error("Invalid promotional popup ID");
  }

  const existing = await popupRepo.getPromotionalPopupByIdRepo(id);
  if (!existing) {
    throw new Error("Promotional popup not found");
  }

  const updateData = { updatedBy: userId };

  if (isActive !== undefined) {
    updateData.isActive = parseBoolean(isActive, existing.isActive);
  }
  if (status !== undefined) {
    if (!["Draft", "Published"].includes(status)) {
      throw new Error("Invalid status");
    }
    updateData.status = status;
  }

  const updated = await popupRepo.updatePromotionalPopupRepo(id, updateData);

  if (updated.isActive && updated.status === "Published") {
    await popupRepo.deactivateOtherPopupsRepo(updated._id);
  }

  return await popupRepo.getPromotionalPopupByIdRepo(updated._id);
};

// ------------------------------------------
// DELETE PROMOTIONAL POPUP
// ------------------------------------------

export const deletePromotionalPopupService = async (id) => {
  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new Error("Invalid promotional popup ID");
  }

  const existing = await popupRepo.getPromotionalPopupByIdRepo(id);
  if (!existing) {
    throw new Error("Promotional popup not found");
  }

  if (existing.artwork?.publicId) {
    await deleteFromCloudinary(existing.artwork.publicId, "image").catch(
      (err) => console.error("Popup artwork delete failed:", err.message)
    );
  }

  await popupRepo.deletePromotionalPopupRepo(id);
  return { message: "Promotional popup deleted successfully" };
};