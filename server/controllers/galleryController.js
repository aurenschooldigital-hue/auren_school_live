
import * as galleryService from "../services/galleryService.js";

// CREATE GALLERY
export const createGalleryController = async (req, res) => {
  try {
    const gallery = await galleryService.createGalleryService(
      req.body,
      req.files,
      req.user.id
    );

    return res.status(201).json({
      success: true,
      message: "Gallery created successfully",
      data: gallery,
    });
  } catch (error) {
    console.error("Create Gallery Error:", error);

    return res.status(400).json({
      success: false,
      message: error.message || "Failed to create gallery",
    });
  }
};

// UPDATE GALLERY
export const updateGalleryController = async (req, res) => {
  try {
    const gallery = await galleryService.updateGalleryService(
      req.params.id,
      req.body,
      req.files || [],
      req.user.id
    );

    return res.status(200).json({
      success: true,
      message: "Gallery updated successfully",
      data: gallery,
    });
  } catch (error) {
    console.error("Update Gallery Error:", error);

    return res.status(400).json({
      success: false,
      message: error.message || "Failed to update gallery",
    });
  }
};

// VIEW ALL GALLERIES
export const getAllGalleriesController = async (req, res) => {
  try {
    const result = await galleryService.getAllGalleriesService(
      req.query
    );

    return res.status(200).json({
      success: true,
      message: "Galleries fetched successfully",
      total: result.total,
      data: result.galleries,
      pagination: result.pagination,
    });
  } catch (error) {
    console.error("View All Galleries Error:", error);

    return res.status(500).json({
      success: false,
      message: error.message || "Failed to fetch galleries",
    });
  }
};

// VIEW ONE GALLERY
export const getGalleryByIdController = async (req, res) => {
  try {
    const gallery = await galleryService.getGalleryByIdService(
      req.params.id
    );

    return res.status(200).json({
      success: true,
      message: "Gallery fetched successfully",
      data: gallery,
    });
  } catch (error) {
    console.error("View Gallery Error:", error);

    return res.status(404).json({
      success: false,
      message: error.message || "Gallery not found",
    });
  }
};

// DELETE GALLERY

export const deleteGalleryController = async (req, res) => {
  try {
    const gallery = await galleryService.deleteGalleryService(
      req.params.id
    );

    return res.status(200).json({
      success: true,
      message: "Gallery permanently deleted successfully",
      data: gallery,
    });
  } catch (error) {
    console.error("Delete Gallery Error:", error);

    return res.status(400).json({
      success: false,
      message: error.message || "Failed to delete gallery",
    });
  }
};

