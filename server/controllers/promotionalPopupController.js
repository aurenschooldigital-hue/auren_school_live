import * as popupService from "../services/promotionalPopupService.js";

export const createPromotionalPopupController = async (req, res) => {
  try {
    const userId = req.user?.id || req.user?._id || null;
    const popup = await popupService.createPromotionalPopupService(
      req.body,
      req.file || null,
      userId
    );

    return res.status(201).json({
      success: true,
      message:
        popup.status === "Published"
          ? "Promotional popup saved and published"
          : "Promotional popup saved as draft",
      data: popup,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: error.message || "Failed to create promotional popup",
    });
  }
};

export const getAllPromotionalPopupsController = async (req, res) => {
  try {
    const popups = await popupService.getAllPromotionalPopupsService();
    return res.status(200).json({
      success: true,
      message: "Promotional popups fetched successfully",
      data: popups,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message || "Failed to fetch promotional popups",
    });
  }
};

export const getActivePromotionalPopupController = async (req, res) => {
  try {
    const popup = await popupService.getActivePromotionalPopupService();
    return res.status(200).json({
      success: true,
      message: popup
        ? "Active promotional popup fetched"
        : "No active promotional popup currently scheduled",
      data: popup || null,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message || "Failed to fetch active popup",
    });
  }
};

export const getPromotionalPopupByIdController = async (req, res) => {
  try {
    const popup = await popupService.getPromotionalPopupByIdService(
      req.params.id
    );
    return res.status(200).json({
      success: true,
      message: "Promotional popup fetched successfully",
      data: popup,
    });
  } catch (error) {
    return res.status(404).json({
      success: false,
      message: error.message || "Promotional popup not found",
    });
  }
};

export const updatePromotionalPopupController = async (req, res) => {
  try {
    const userId = req.user?.id || req.user?._id || null;
    const popup = await popupService.updatePromotionalPopupService(
      req.params.id,
      req.body,
      req.file || null,
      userId
    );

    return res.status(200).json({
      success: true,
      message:
        popup.status === "Published"
          ? "Promotional popup updated and published"
          : "Promotional popup draft updated",
      data: popup,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: error.message || "Failed to update promotional popup",
    });
  }
};

export const updatePromotionalPopupStatusController = async (req, res) => {
  try {
    const userId = req.user?.id || req.user?._id || null;
    const popup = await popupService.updatePromotionalPopupStatusService(
      req.params.id,
      req.body,
      userId
    );

    return res.status(200).json({
      success: true,
      message: "Promotional popup status updated",
      data: popup,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: error.message || "Failed to update popup status",
    });
  }
};

export const deletePromotionalPopupController = async (req, res) => {
  try {
    const result = await popupService.deletePromotionalPopupService(
      req.params.id
    );
    return res.status(200).json({
      success: true,
      message: result.message,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: error.message || "Failed to delete promotional popup",
    });
  }
};