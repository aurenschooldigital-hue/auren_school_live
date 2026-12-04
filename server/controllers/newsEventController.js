
import * as newsEventService from "../services/newsEventService.js";

// ==========================================
// CREATE NEWS EVENT
// ==========================================

export const createNewsEventController = async (req, res) => {
  try {
    const result = await newsEventService.createNewsEventService(
      req.body,
      req.file,
      req.member_id
    );

    return res.status(201).json({
      success: true,
      message: "News event created successfully",
      data: result,
    });
  } catch (error) {
    console.error("Create News Event Error:", error);

    return res.status(error.statusCode || 400).json({
      success: false,
      message: error.message || "Failed to create news event",
    });
  }
};

// ==========================================
// UPDATE NEWS EVENT
// ==========================================

export const updateNewsEventController = async (req, res) => {
  try {
    const { id } = req.params;

    const result = await newsEventService.updateNewsEventService(
      id,
      req.body,
      req.file,
      req.member_id
    );

    return res.status(200).json({
      success: true,
      message: "News event updated successfully",
      data: result,
    });
  } catch (error) {
    console.error("Update News Event Error:", error);

    return res.status(error.statusCode || 400).json({
      success: false,
      message: error.message || "Failed to update news event",
    });
  }
};

// ==========================================
// GET ALL NEWS EVENTS
// ==========================================

export const getAllNewsEventsController = async (req, res) => {
  try {
    const result = await newsEventService.getAllNewsEventsService(
      req.query
    );

    return res.status(200).json({
      success: true,
      message: "News events fetched successfully",
      data: result.newsEvents,
      pagination: result.pagination,
    });
  } catch (error) {
    console.error("Get All News Events Error:", error);

    return res.status(error.statusCode || 500).json({
      success: false,
      message: error.message || "Failed to fetch news events",
    });
  }
};

// ==========================================
// GET NEWS EVENT BY ID
// ==========================================

export const getNewsEventByIdController = async (req, res) => {
  try {
    const { id } = req.params;

    const result = await newsEventService.getNewsEventByIdService(id);

    return res.status(200).json({
      success: true,
      message: "News event fetched successfully",
      data: result,
    });
  } catch (error) {
    console.error("Get News Event By ID Error:", error);

    return res.status(error.statusCode || 404).json({
      success: false,
      message: error.message || "Failed to fetch news event",
    });
  }
};

// ==========================================
// PERMANENT DELETE NEWS EVENT
// ==========================================

export const deleteNewsEventController = async (req, res) => {
  try {
    const { id } = req.params;

    const result = await newsEventService.deleteNewsEventService(id);

    return res.status(200).json({
      success: true,
      message: "News event permanently deleted successfully",
      data: result,
    });
  } catch (error) {
    console.error("Delete News Event Error:", error);

    return res.status(error.statusCode || 404).json({
      success: false,
      message: error.message || "Failed to delete news event",
    });
  }
};
