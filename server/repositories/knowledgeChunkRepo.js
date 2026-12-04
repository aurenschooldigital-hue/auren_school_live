
import KnowledgeChunk from "../models/KnowledgeChunk.js";

// ------------------------------------------
// CREATE SINGLE KNOWLEDGE CHUNK
// ------------------------------------------

export const createKnowledgeChunkRepository = async (data) => {
  return await KnowledgeChunk.create(data);
};

// ------------------------------------------
// CREATE MULTIPLE KNOWLEDGE CHUNKS
// ------------------------------------------

export const createManyKnowledgeChunksRepository = async (data) => {
  if (!data || data.length === 0) {
    return [];
  }

  return await KnowledgeChunk.insertMany(data, {
    ordered: true,
  });
};

// ------------------------------------------
// GET CHUNKS BY DOCUMENT ID
// ------------------------------------------

export const getKnowledgeChunksByDocumentRepository = async (
  documentId
) => {
  return await KnowledgeChunk.find({
    documentId,
  }).sort({ chunkIndex: 1 });
};

// ------------------------------------------
// DELETE ALL CHUNKS BY DOCUMENT ID
// ------------------------------------------

export const deleteKnowledgeChunksByDocumentRepository = async (
  documentId
) => {
  return await KnowledgeChunk.deleteMany({
    documentId,
  });
};

// ------------------------------------------
// UPDATE CHUNK ACTIVATION STATUS
// ------------------------------------------

export const updateKnowledgeChunksStatusRepository = async (
  documentId,
  isActive
) => {
  return await KnowledgeChunk.updateMany(
    { documentId },
    {
      $set: { isActive },
    }
  );
};

// ------------------------------------------
// COUNT CHUNKS BY DOCUMENT ID
// ------------------------------------------

export const countKnowledgeChunksRepository = async (documentId) => {
  return await KnowledgeChunk.countDocuments({
    documentId,
  });
};

// ------------------------------------------
// GET CHUNK BY ID
// ------------------------------------------

export const getKnowledgeChunkByIdRepository = async (id) => {
  return await KnowledgeChunk.findById(id);
};
