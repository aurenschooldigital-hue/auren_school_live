
import KnowledgeDocument from "../models/KnowledgeDocument.js";

// ------------------------------------------
// CREATE KNOWLEDGE DOCUMENT
// ------------------------------------------

export const createKnowledgeRepository = async (data) => {
  return await KnowledgeDocument.create(data);
};

// ------------------------------------------
// GET ALL KNOWLEDGE DOCUMENTS
// ------------------------------------------

export const getAllKnowledgeRepository = async (filter = {}) => {
  return await KnowledgeDocument.find({
    ...filter,
    isDeleted: false,
  }).sort({ createdAt: -1 });
};

// ------------------------------------------
// GET KNOWLEDGE DOCUMENT BY ID
// ------------------------------------------

export const getKnowledgeByIdRepository = async (id) => {
  return await KnowledgeDocument.findOne({
    _id: id,
    isDeleted: false,
  });
};

// ------------------------------------------
// UPDATE KNOWLEDGE DOCUMENT
// ------------------------------------------

export const updateKnowledgeRepository = async (id, data) => {
  return await KnowledgeDocument.findOneAndUpdate(
    {
      _id: id,
      isDeleted: false,
    },
    {
      $set: data,
    },
    {
      new: true,
      runValidators: true,
    }
  );
};

// ------------------------------------------
// UPDATE KNOWLEDGE DOCUMENT STATUS
// ------------------------------------------

export const updateKnowledgeStatusRepository = async (id, status) => {
  return await KnowledgeDocument.findOneAndUpdate(
    {
      _id: id,
      isDeleted: false,
    },
    {
      $set: { status },
    },
    {
      new: true,
      runValidators: true,
    }
  );
};

// ------------------------------------------
// DELETE KNOWLEDGE DOCUMENT PERMANENTLY
// ------------------------------------------

export const deleteKnowledgeRepository = async (id) => {
  return await KnowledgeDocument.findOneAndDelete({
    _id: id,
  });
};

// ------------------------------------------
// UPDATE PROCESSING STATUS
// ------------------------------------------

export const updateKnowledgeProcessingRepository = async (
  id,
  data
) => {
  return await KnowledgeDocument.findOneAndUpdate(
    {
      _id: id,
      isDeleted: false,
    },
    {
      $set: data,
    },
    {
      new: true,
      runValidators: true,
    }
  );
};
