
import * as knowledgeService from "../services/knowledgeService.js";

// ------------------------------------------
// CREATE KNOWLEDGE DOCUMENT
// ------------------------------------------

export const createKnowledgeController = async (req, res) => {
  try {
    const knowledge = await knowledgeService.createKnowledgeService(
      req.body,
      req.file || null,
      req.admin?.id || req.user?.id || null
    );

    return res.status(201).json({
      success: true,
      message: "Knowledge document created and processed successfully",
      data: knowledge,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: error.message || "Failed to create knowledge document",
    });
  }
};

// ------------------------------------------
// GET ALL KNOWLEDGE DOCUMENTS
// ------------------------------------------

export const getAllKnowledgeController = async (req, res) => {
  try {
    const knowledge = await knowledgeService.getAllKnowledgeService(
      req.query
    );

    return res.status(200).json({
      success: true,
      message: "Knowledge documents fetched successfully",
      data: knowledge,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message || "Failed to fetch knowledge documents",
    });
  }
};

// ------------------------------------------
// GET KNOWLEDGE DOCUMENT BY ID
// ------------------------------------------

export const getKnowledgeByIdController = async (req, res) => {
  try {
    const knowledge = await knowledgeService.getKnowledgeByIdService(
      req.params.id
    );

    return res.status(200).json({
      success: true,
      message: "Knowledge document fetched successfully",
      data: knowledge,
    });
  } catch (error) {
    return res.status(404).json({
      success: false,
      message: error.message || "Knowledge document not found",
    });
  }
};

// ------------------------------------------
// UPDATE KNOWLEDGE DOCUMENT
// ------------------------------------------

export const updateKnowledgeController = async (req, res) => {
  try {
    const knowledge = await knowledgeService.updateKnowledgeService(
      req.params.id,
      req.body,
      req.file || null,
      req.admin?.id || req.user?.id || null
    );

    return res.status(200).json({
      success: true,
      message: "Knowledge document updated successfully",
      data: knowledge,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: error.message || "Failed to update knowledge document",
    });
  }
};

// ------------------------------------------
// UPDATE KNOWLEDGE STATUS
// ------------------------------------------

export const updateKnowledgeStatusController = async (req, res) => {
  try {
    const { status } = req.body;

    const knowledge = await knowledgeService.updateKnowledgeStatusService(
      req.params.id,
      status,
      req.admin?.id || req.user?.id || null
    );

    return res.status(200).json({
      success: true,
      message: "Knowledge document status updated successfully",
      data: knowledge,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: error.message || "Failed to update knowledge status",
    });
  }
};

// ------------------------------------------
// PERMANENTLY DELETE KNOWLEDGE DOCUMENT
// ------------------------------------------

export const deleteKnowledgeController = async (req, res) => {
  try {
    await knowledgeService.deleteKnowledgeService(req.params.id);

    return res.status(200).json({
      success: true,
      message: "Knowledge document and its chunks permanently deleted",
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: error.message || "Failed to delete knowledge document",
    });
  }
};
