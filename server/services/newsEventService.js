
import * as newsEventRepo from "../repositories/newsEventRepo.js";

import {
  uploadToCloudinary,
  deleteFromCloudinary,
} from "../utils/cloudinaryUtil.js";

import { paginationHelper } from "../utils/paginationHelper.js";

// ==========================================
// HELPER: GENERATE CHRONICLE CODE
// ==========================================

const generateChronicleCode = async () => {
  const year = new Date().getFullYear();

  const latestNewsEvent =
    await newsEventRepo.getLatestNewsEventRepo(year);

  let nextNumber = 1;

  if (latestNewsEvent?.chronicleCode) {
    const lastNumber = Number(
      latestNewsEvent.chronicleCode.split("-").pop()
    );

    nextNumber = lastNumber + 1;
  }

  return `EVENTS-${year}-${String(nextNumber).padStart(3, "0")}`;
};

// ==========================================
// HELPER: PARSE ENTRY CLASSIFICATION
// ==========================================

const parseEntryClassification = (value) => {
  if (!value) return [];

  if (Array.isArray(value)) return value;

  try {
    const parsed = JSON.parse(value);

    return Array.isArray(parsed) ? parsed : [parsed];
  } catch {
    return [value];
  }
};

// ==========================================
// HELPER: PARSE SYNDICATION
// ==========================================

const parseSyndication = (value) => {
  if (!value) return undefined;

  if (typeof value === "object") return value;

  return JSON.parse(value);
};

// ==========================================
// HELPER: SEARCH REGEX
// ==========================================

const escapeRegex = (value) => {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
};

// ==========================================
// CREATE NEWS EVENT
// ==========================================

export const createNewsEventService = async (
  data,
  file,
  userId
) => {
  let uploadedImage = null;

  try {
    if (!file) {
      throw new Error("Primary media image is required");
    }

    const chronicleCode = await generateChronicleCode();

    // Upload image to Cloudinary
    uploadedImage = await uploadToCloudinary(
      file.buffer,
      "news-events"
    );

    const newsEventData = {
      ...data,

      chronicleCode,

      entryClassification: parseEntryClassification(
        data.entryClassification
      ),

      primaryMedia: {
        url: uploadedImage.url,
        public_id: uploadedImage.publicId,
        originalFilename: file.originalname,
      },

      syndication: parseSyndication(data.syndication),

      createdBy: userId,
    };

    return await newsEventRepo.createNewsEventRepo(
      newsEventData
    );
  } catch (error) {
    // Cleanup uploaded image if database creation fails
    if (uploadedImage?.publicId) {
      try {
        await deleteFromCloudinary(uploadedImage.publicId);
      } catch (cleanupError) {
        console.error(
          "NewsEvent image cleanup failed:",
          cleanupError.message
        );
      }
    }

    throw error;
  }
};

// ==========================================
// UPDATE NEWS EVENT
// ==========================================

export const updateNewsEventService = async (
  id,
  data,
  file,
  userId
) => {
  const existingNewsEvent =
    await newsEventRepo.getNewsEventByIdRepo(id);

  if (!existingNewsEvent) {
    throw new Error("News event not found");
  }

  let uploadedImage = null;

  const updateData = { ...data };

  try {
    // Parse array fields
    if (data.entryClassification !== undefined) {
      updateData.entryClassification =
        parseEntryClassification(data.entryClassification);
    }

    // Parse syndication
    if (data.syndication !== undefined) {
      updateData.syndication =
        parseSyndication(data.syndication);
    }

    // Upload new image if provided
    if (file) {
      uploadedImage = await uploadToCloudinary(
        file.buffer,
        "news-events"
      );

      updateData.primaryMedia = {
        url: uploadedImage.url,
        public_id: uploadedImage.publicId,
        originalFilename: file.originalname,
      };
    }

    updateData.updatedBy = userId;

    const updatedNewsEvent =
      await newsEventRepo.updateNewsEventRepo(
        id,
        updateData
      );

    if (!updatedNewsEvent) {
      throw new Error("Failed to update news event");
    }

    // Delete previous image after successful update
    if (
      uploadedImage &&
      existingNewsEvent.primaryMedia?.public_id
    ) {
      try {
        await deleteFromCloudinary(
          existingNewsEvent.primaryMedia.public_id
        );
      } catch (error) {
        console.error(
          "Old NewsEvent image deletion failed:",
          error.message
        );
      }
    }

    return updatedNewsEvent;

  } catch (error) {
    // Delete newly uploaded image if database update fails
    if (uploadedImage?.publicId) {
      try {
        await deleteFromCloudinary(uploadedImage.publicId);
      } catch (cleanupError) {
        console.error(
          "New NewsEvent image cleanup failed:",
          cleanupError.message
        );
      }
    }

    throw error;
  }
};

// ==========================================
// GET ALL NEWS EVENTS WITH PAGINATION
// ==========================================

export const getAllNewsEventsService = async (query = {}) => {
  const {
    page,
    limit,
    paginate,
    skip,
  } = paginationHelper(query);

  const filter = {};

  // Filter by entry classification
  if (query.entryClassification) {
    filter.entryClassification = query.entryClassification;
  }

  // Filter by publication status
  if (query.status) {
    filter.status = query.status;
  }

  // Search
  if (query.search) {
    const searchRegex = {
      $regex: escapeRegex(query.search.trim()),
      $options: "i",
    };

    filter.$or = [
      { headline: searchRegex },
      { chronicleCode: searchRegex },
      { synopsis: searchRegex },
    ];
  }

  const [newsEvents, totalRecords] = await Promise.all([
    newsEventRepo.getAllNewsEventsRepo(filter, {
      skip,
      limit,
      paginate,
    }),

    newsEventRepo.countNewsEventsRepo(filter),
  ]);

  return {
    newsEvents,

    pagination: {
      totalRecords,
      currentPage: page,
      limit: paginate ? limit : totalRecords,
      totalPages: paginate
        ? Math.ceil(totalRecords / limit)
        : 1,

      hasNextPage: paginate
        ? page < Math.ceil(totalRecords / limit)
        : false,

      hasPrevPage: paginate
        ? page > 1
        : false,
    },
  };
};

// ==========================================
// GET NEWS EVENT BY ID
// ==========================================

export const getNewsEventByIdService = async (id) => {
  const newsEvent =
    await newsEventRepo.getNewsEventByIdRepo(id);

  if (!newsEvent) {
    throw new Error("News event not found");
  }

  return newsEvent;
};

// ==========================================
// PERMANENT DELETE NEWS EVENT
// ==========================================

export const deleteNewsEventService = async (id) => {
  const existingNewsEvent =
    await newsEventRepo.getNewsEventByIdRepo(id);

  if (!existingNewsEvent) {
    throw new Error("News event not found");
  }

  // Permanently delete from MongoDB
  const deletedNewsEvent =
    await newsEventRepo.deleteNewsEventRepo(id);

  if (!deletedNewsEvent) {
    throw new Error("Failed to delete news event");
  }

  // Delete image from Cloudinary
  if (existingNewsEvent.primaryMedia?.public_id) {
    try {
      await deleteFromCloudinary(
        existingNewsEvent.primaryMedia.public_id
      );
    } catch (error) {
      console.error(
        "NewsEvent Cloudinary deletion failed:",
        error.message
      );
    }
  }

  return deletedNewsEvent;
};
