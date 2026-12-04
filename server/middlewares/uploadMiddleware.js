import multer from "multer";
import sharp from "sharp";

// ==========================================
// IMAGE UPLOAD CONFIGURATION
// ==========================================

// Maximum original image size: 15 MB
const MAX_FILE_SIZE = 15 * 1024 * 1024;

const storage = multer.memoryStorage();

// Allow only supported image extensions
const fileFilter = (req, file, cb) => {
  const allowedExtensions = [".jpg", ".jpeg", ".png", ".webp"];

  const extension = file.originalname
    .toLowerCase()
    .slice(file.originalname.lastIndexOf("."));

  if (!allowedExtensions.includes(extension)) {
    return cb(
      new Error("Only JPG, JPEG, PNG, and WEBP images are allowed"),
      false
    );
  }

  cb(null, true);
};

// Multer configuration for gallery images
const upload = multer({
  storage,
  limits: {
    fileSize: MAX_FILE_SIZE,
  },
  fileFilter,
});

// ==========================================
// IMAGE VALIDATION & COMPRESSION
// ==========================================

export const compressImage = async (fileBuffer) => {
  if (!fileBuffer) {
    throw new Error("Image file is required");
  }

  const metadata = await sharp(fileBuffer).metadata();

  const allowedFormats = ["jpeg", "png", "webp"];

  if (!allowedFormats.includes(metadata.format)) {
    throw new Error(
      "Invalid image. Only JPG, PNG, and WEBP are allowed"
    );
  }

  return await sharp(fileBuffer)
    .rotate()
    .resize({
      width: 2200,
      height: 2200,
      fit: "inside",
      withoutEnlargement: true,
    })
    .webp({
      quality: 80,
      effort: 5,
    })
    .toBuffer();
};

// ==========================================
// PDF / DOCUMENT UPLOAD CONFIGURATION
// ==========================================

// Maximum PDF size: 5 MB
const MAX_DOCUMENT_SIZE = 5 * 1024 * 1024;

// Maximum PDF files: 1
const MAX_DOCUMENT_FILES = 1;

// PDF storage in memory
const documentStorage = multer.memoryStorage();

// Validate PDF file
const documentFileFilter = (req, file, cb) => {
  const extension = file.originalname
    .toLowerCase()
    .slice(file.originalname.lastIndexOf("."));

  if (
    extension !== ".pdf" ||
    file.mimetype !== "application/pdf"
  ) {
    return cb(
      new Error("Only PDF files are allowed"),
      false
    );
  }

  cb(null, true);
};

// Multer configuration for PDF documents
const documentUpload = multer({
  storage: documentStorage,

  limits: {
    fileSize: MAX_DOCUMENT_SIZE,
    files: MAX_DOCUMENT_FILES,
  },

  fileFilter: documentFileFilter,
});




 // ==========================================
 // KNOWLEDGE DOCUMENT UPLOAD (PDF / DOCX)
 // ==========================================

const MAX_KNOWLEDGE_DOCUMENT_SIZE = 10 * 1024 * 1024;

const knowledgeDocumentStorage = multer.memoryStorage();

const knowledgeDocumentFileFilter = (req, file, cb) => {
  const extension = file.originalname
    .toLowerCase()
    .slice(file.originalname.lastIndexOf("."));

  const allowedDocuments = {
    ".pdf": "application/pdf",
    ".docx":
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  };

  if (
    !allowedDocuments[extension] ||
    file.mimetype !== allowedDocuments[extension]
  ) {
    return cb(
      new Error("Only PDF and DOCX documents are allowed"),
      false
    );
  }

  cb(null, true);
};

const knowledgeDocumentUpload = multer({
  storage: knowledgeDocumentStorage,
  limits: {
    fileSize: MAX_KNOWLEDGE_DOCUMENT_SIZE,
    files: 1,
  },
  fileFilter: knowledgeDocumentFileFilter,
});

// ==========================================
// KNOWLEDGE DOCUMENT UPLOAD
// ==========================================

export const uploadKnowledgeDocument =
  knowledgeDocumentUpload.single("file");

// ==========================================
// GALLERY IMAGE UPLOAD
// ==========================================

export const uploadGalleryImages = upload.array("images");

// ==========================================
// JOB APPLICATION PDF UPLOAD
// ==========================================

// ==========================================
// JOB APPLICATION DOCUMENT UPLOAD (PDF / DOCX)
// ==========================================

const MAX_JOB_APPLICATION_SIZE = 10 * 1024 * 1024;

const jobApplicationStorage = multer.memoryStorage();

const jobApplicationFileFilter = (req, file, cb) => {
  const extension = file.originalname
    .toLowerCase()
    .slice(file.originalname.lastIndexOf("."));

  const allowedDocuments = {
    ".pdf": "application/pdf",
    ".docx":
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  };

  if (
    !allowedDocuments[extension] ||
    file.mimetype !== allowedDocuments[extension]
  ) {
    return cb(
      new Error("Only PDF and DOCX documents are allowed"),
      false
    );
  }

  cb(null, true);
};

const jobApplicationUpload = multer({
  storage: jobApplicationStorage,
  limits: {
    fileSize: MAX_JOB_APPLICATION_SIZE,
    files: 1,
  },
  fileFilter: jobApplicationFileFilter,
});

export const uploadJobApplicationDocuments =
  jobApplicationUpload.single("documents");

// ==========================================
// DEFAULT EXPORT
// ==========================================

export default upload;