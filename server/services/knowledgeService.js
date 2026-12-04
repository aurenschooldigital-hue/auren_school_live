
import * as knowledgeRepository from "../repositories/knowledgeDocumentRepo.js";
import * as knowledgeChunkRepository from "../repositories/knowledgeChunkRepo.js";

import { extractDocumentText } from "./documentProcessingService.js";
import { splitTextIntoChunks } from "../utils/textChunker.js";
import { generateEmbeddings } from "./embeddingService.js";

import {
  uploadDocumentToCloudinary,
  deleteDocumentFromCloudinary,
} from "../utils/cloudinaryUtil.js";

// ------------------------------------------
// UPLOAD DOCUMENT TO CLOUDINARY
// ------------------------------------------

const uploadKnowledgeFile = async (file) => {
  if (!file) {
    throw new Error("Document file is required");
  }

  return await uploadDocumentToCloudinary(
    file.buffer,
    "auren/knowledge",
    file.originalname
  );
};

// ------------------------------------------
// PROCESS DOCUMENT AND GENERATE CHUNKS
// ------------------------------------------

const processKnowledgeContent = async (document, extractedText) => {
  if (!extractedText || !extractedText.trim()) {
    throw new Error("No readable text found in the document");
  }

  const chunks = splitTextIntoChunks(extractedText);

  if (!chunks || chunks.length === 0) {
    throw new Error("Unable to generate knowledge chunks");
  }

  const embeddings = await generateEmbeddings(chunks);

  if (embeddings.length !== chunks.length) {
    throw new Error("Embedding generation failed for some chunks");
  }

  const chunkData = chunks.map((content, index) => ({
    documentId: document._id,
    chunkIndex: index,
    content,
    embedding: embeddings[index],
    metadata: {
      title: document.title,
      sourceType: document.sourceType,
    },
    isActive: document.status === "Active",
  }));

  // Replace previous chunks
  await knowledgeChunkRepository.deleteKnowledgeChunksByDocumentRepository(
    document._id
  );

  await knowledgeChunkRepository.createManyKnowledgeChunksRepository(
    chunkData
  );

  return chunkData.length;
};

// ------------------------------------------
// CREATE KNOWLEDGE DOCUMENT
// ------------------------------------------

export const createKnowledgeService = async (
  data,
  file = null,
  adminId = null
) => {
  if (!data.title?.trim()) {
    throw new Error("Document title is required");
  }

  if (!["PDF", "DOCX", "TEXT"].includes(data.sourceType)) {
    throw new Error("Invalid document source type");
  }

  let uploadedFile = null;
  let document = null;

  try {
    let extractedText = "";

    if (data.sourceType === "TEXT") {
      if (!data.content?.trim()) {
        throw new Error("Text content is required");
      }

      extractedText = data.content;
    } else {
      if (!file) {
        throw new Error("PDF or DOCX file is required");
      }

      uploadedFile = await uploadKnowledgeFile(file);

      extractedText = await extractDocumentText(
        file.buffer,
        data.sourceType
      );
    }

    const documentData = {
      title: data.title,
      description: data.description || "",
      sourceType: data.sourceType,
      content: data.sourceType === "TEXT" ? data.content : "",

      fileUrl: uploadedFile?.url || null,
      publicId: uploadedFile?.publicId || null,
      fileName: uploadedFile?.originalFilename || null,
      fileSize: uploadedFile?.size || 0,
      resourceType: uploadedFile?.resourceType || null,

      status: data.status || "Active",
      processingStatus: "Processing",
      processingStartedAt: new Date(),
      createdBy: adminId,
    };

    document =
      await knowledgeRepository.createKnowledgeRepository(documentData);

    const totalChunks = await processKnowledgeContent(
      document,
      extractedText
    );

    const updatedDocument =
      await knowledgeRepository.updateKnowledgeProcessingRepository(
        document._id,
        {
          totalChunks,
          processingStatus: "Completed",
          processingError: null,
          processedAt: new Date(),
        }
      );

    return updatedDocument;
  } catch (error) {
    // If the database document was created, mark it as failed
    if (document?._id) {
      await knowledgeRepository.updateKnowledgeProcessingRepository(
        document._id,
        {
          processingStatus: "Failed",
          processingError: error.message,
        }
      );
    } else if (uploadedFile?.publicId) {
      // If document creation failed, clean up the uploaded file
      await deleteDocumentFromCloudinary(uploadedFile.publicId);
    }

    throw error;
  }
};

// ------------------------------------------
// GET ALL KNOWLEDGE DOCUMENTS
// ------------------------------------------

export const getAllKnowledgeService = async (filters = {}) => {
  const allowedFilters = {};

  if (filters.status) {
    allowedFilters.status = filters.status;
  }

  if (filters.sourceType) {
    allowedFilters.sourceType = filters.sourceType;
  }

  if (filters.processingStatus) {
    allowedFilters.processingStatus = filters.processingStatus;
  }

  return await knowledgeRepository.getAllKnowledgeRepository(
    allowedFilters
  );
};

// ------------------------------------------
// GET KNOWLEDGE DOCUMENT BY ID
// ------------------------------------------

export const getKnowledgeByIdService = async (id) => {
  const document =
    await knowledgeRepository.getKnowledgeByIdRepository(id);

  if (!document) {
    throw new Error("Knowledge document not found");
  }

  const chunks =
    await knowledgeChunkRepository.getKnowledgeChunksByDocumentRepository(
      document._id
    );

  return {
    ...document.toObject(),
    chunks,
  };
};

// ------------------------------------------
// UPDATE KNOWLEDGE DOCUMENT
// ------------------------------------------

export const updateKnowledgeService = async (
  id,
  data,
  file = null,
  adminId = null
) => {
  const existingDocument =
    await knowledgeRepository.getKnowledgeByIdRepository(id);

  if (!existingDocument) {
    throw new Error("Knowledge document not found");
  }

  const updateData = {
    updatedBy: adminId,
  };

  if (data.title !== undefined) {
    updateData.title = data.title;
  }

  if (data.description !== undefined) {
    updateData.description = data.description;
  }

  if (data.status !== undefined) {
    updateData.status = data.status;
  }

  if (data.sourceType !== undefined) {
    updateData.sourceType = data.sourceType;
  }

  const newSourceType =
    updateData.sourceType || existingDocument.sourceType;

  if (!["PDF", "DOCX", "TEXT"].includes(newSourceType)) {
    throw new Error("Invalid document source type");
  }

  const contentChanged =
    file !== null ||
    data.content !== undefined ||
    data.sourceType !== undefined;

  let uploadedFile = null;
  let extractedText = "";
  let oldPublicId = null;

  // ------------------------------------------
  // HANDLE TEXT DOCUMENT
  // ------------------------------------------

  if (newSourceType === "TEXT") {
    if (file) {
      throw new Error("File upload is not required for TEXT documents");
    }

    const newContent =
      data.content !== undefined
        ? data.content
        : existingDocument.content;

    if (contentChanged && !newContent?.trim()) {
      throw new Error("Text content is required");
    }

    if (contentChanged) {
      updateData.content = newContent;
      extractedText = newContent;
    }

    if (existingDocument.publicId) {
      oldPublicId = existingDocument.publicId;
    }

    updateData.fileUrl = null;
    updateData.publicId = null;
    updateData.fileName = null;
    updateData.fileSize = 0;
    updateData.resourceType = null;
  }

  // ------------------------------------------
  // HANDLE PDF / DOCX DOCUMENT
  // ------------------------------------------

  else {
    if (file) {
      uploadedFile = await uploadKnowledgeFile(file);

      try {
        extractedText = await extractDocumentText(
          file.buffer,
          newSourceType
        );
      } catch (error) {
        await deleteDocumentFromCloudinary(uploadedFile.publicId);
        throw error;
      }

      if (existingDocument.publicId) {
        oldPublicId = existingDocument.publicId;
      }

      updateData.fileUrl = uploadedFile.url;
      updateData.publicId = uploadedFile.publicId;
      updateData.fileName = uploadedFile.originalFilename;
      updateData.fileSize = uploadedFile.size;
      updateData.resourceType = uploadedFile.resourceType;
      updateData.content = "";
    } else if (newSourceType !== existingDocument.sourceType) {
      throw new Error(
        "A new PDF or DOCX file is required when changing document type"
      );
    } else if (contentChanged) {
      throw new Error("A new document file is required for reprocessing");
    }
  }

  // ------------------------------------------
  // UPDATE PROCESSING STATUS
  // ------------------------------------------

  if (contentChanged) {
    updateData.processingStatus = "Processing";
    updateData.processingError = null;
    updateData.processingStartedAt = new Date();
    updateData.processedAt = null;
  }

  // ------------------------------------------
  // SAVE DOCUMENT DETAILS
  // ------------------------------------------

  const updatedDocument =
    await knowledgeRepository.updateKnowledgeRepository(
      id,
      updateData
    );

  try {
    // ------------------------------------------
    // REGENERATE CHUNKS
    // ------------------------------------------

    if (contentChanged) {
      if (!extractedText) {
        throw new Error("No content available for processing");
      }

      const totalChunks = await processKnowledgeContent(
        updatedDocument,
        extractedText
      );

      await knowledgeRepository.updateKnowledgeProcessingRepository(
        id,
        {
          totalChunks,
          processingStatus: "Completed",
          processingError: null,
          processedAt: new Date(),
        }
      );
    }

    // ------------------------------------------
    // UPDATE CHUNK STATUS
    // ------------------------------------------

    if (data.status !== undefined) {
      if (!["Active", "Inactive"].includes(data.status)) {
        throw new Error("Invalid knowledge document status");
      }

      if (
        updatedDocument.processingStatus !== "Completed" &&
        !contentChanged
      ) {
        throw new Error(
          "Only successfully processed documents can be activated or deactivated"
        );
      }

      await knowledgeChunkRepository.updateKnowledgeChunksStatusRepository(
        id,
        data.status === "Active"
      );
    }

    // ------------------------------------------
    // DELETE OLD CLOUDINARY FILE
    // ONLY AFTER SUCCESSFUL REPLACEMENT
    // ------------------------------------------

    if (oldPublicId) {
      try {
        await deleteDocumentFromCloudinary(oldPublicId);
      } catch (cloudinaryError) {
        console.error(
          "Old Cloudinary document cleanup failed:",
          cloudinaryError.message
        );
      }
    }

    return await knowledgeRepository.getKnowledgeByIdRepository(id);
  } catch (error) {
    await knowledgeRepository.updateKnowledgeProcessingRepository(
      id,
      {
        processingStatus: "Failed",
        processingError: error.message,
      }
    );

    // Do not delete the new Cloudinary file here.
    // The document record may already reference it.

    throw error;
  }
};

// ------------------------------------------
// ACTIVATE / DEACTIVATE KNOWLEDGE DOCUMENT
// ------------------------------------------

export const updateKnowledgeStatusService = async (
  id,
  status,
  adminId = null
) => {
  if (!["Active", "Inactive"].includes(status)) {
    throw new Error("Invalid knowledge document status");
  }

  const document =
    await knowledgeRepository.getKnowledgeByIdRepository(id);

  if (!document) {
    throw new Error("Knowledge document not found");
  }

  if (document.processingStatus !== "Completed") {
    throw new Error(
      "Only successfully processed documents can be activated or deactivated"
    );
  }

  const updatedDocument =
    await knowledgeRepository.updateKnowledgeRepository(id, {
      status,
      updatedBy: adminId,
    });

  await knowledgeChunkRepository.updateKnowledgeChunksStatusRepository(
    id,
    status === "Active"
  );

  return updatedDocument;
};

// ------------------------------------------
// PERMANENTLY DELETE KNOWLEDGE DOCUMENT
// ------------------------------------------

export const deleteKnowledgeService = async (id) => {
  const document =
    await knowledgeRepository.getKnowledgeByIdRepository(id);

  if (!document) {
    throw new Error("Knowledge document not found");
  }

  // Delete original Cloudinary document
  if (document.publicId) {
    await deleteDocumentFromCloudinary(document.publicId);
  }

  // Delete associated chunks
  await knowledgeChunkRepository.deleteKnowledgeChunksByDocumentRepository(
    id
  );

  // Delete document record
  await knowledgeRepository.deleteKnowledgeRepository(id);

  return {
    message: "Knowledge document and its chunks deleted successfully",
  };
};
