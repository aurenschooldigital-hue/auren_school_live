import cloudinary from "../config/cloudinary.js";
import { compressImage } from "../middlewares/uploadMiddleware.js";

// ==========================================
// IMAGE UPLOAD & DELETE
// ==========================================

export const uploadToCloudinary = async (
  fileBuffer,
  folder,
  resourceType = "auto"
) => {
  if (!fileBuffer) {
    throw new Error("File is required for upload");
  }

  // Compress image before uploading
  const compressedBuffer = await compressImage(fileBuffer);

  return new Promise((resolve, reject) => {
    const uploadStream = cloudinary.uploader.upload_stream(
      {
        folder,
        resource_type: "image",
        format: "webp",
      },
      (error, result) => {
        if (error) {
          return reject(error);
        }

        resolve({
          url: result.secure_url,
          publicId: result.public_id,
          resourceType: result.resource_type,
        });
      }
    );

    uploadStream.end(compressedBuffer);
  });
};

export const deleteFromCloudinary = async (
  publicId,
  resourceType = "image"
) => {
  if (!publicId) {
    throw new Error("Cloudinary public ID is required");
  }

  return await cloudinary.uploader.destroy(publicId, {
    resource_type: resourceType,
  });
};

// ==========================================
// PDF / DOCX DOCUMENT UPLOAD & DELETE
// ==========================================

export const uploadDocumentToCloudinary = async (
  fileBuffer,
  folder,
  originalFilename = ""
) => {
  if (!fileBuffer) {
    throw new Error("Document file is required for upload");
  }

  const lowerName = String(originalFilename).toLowerCase();

  if (lowerName.endsWith(".docx")) {
    // DOCX files are ZIP archives starting with "PK" (0x50 0x4B)
    const isZipSignature =
      fileBuffer.length >= 2 &&
      fileBuffer[0] === 0x50 &&
      fileBuffer[1] === 0x4b;

    if (!isZipSignature) {
      throw new Error("Invalid DOCX file");
    }
  } else {
    // Validate PDF signature
    const pdfSignature = fileBuffer.subarray(0, 5).toString();
    if (pdfSignature !== "%PDF-") {
      throw new Error("Invalid PDF file");
    }
  }

  return new Promise((resolve, reject) => {
    const uploadStream = cloudinary.uploader.upload_stream(
      {
        folder,
        resource_type: "raw",
        use_filename: true,
        unique_filename: true,
        filename_override: originalFilename,
      },
      (error, result) => {
        if (error) {
          return reject(error);
        }

        resolve({
          url: result.secure_url,
          publicId: result.public_id,
          resourceType: result.resource_type,
          originalFilename,
          format: result.format,
          size: result.bytes,
        });
      }
    );

    uploadStream.end(fileBuffer);
  });
};

export const deleteDocumentFromCloudinary = async (
  publicId,
  resourceType = "raw"
) => {
  if (!publicId) {
    return null;
  }

  return await cloudinary.uploader.destroy(publicId, {
    resource_type: resourceType,
  });
};