
import * as admissionDashboardService from "../services/adminDashboardService.js";

// ------------------------------------------
// GET ADMISSION DASHBOARD
// ------------------------------------------

export const getAdmissionDashboardController = async (req, res) => {
  try {
    const dashboard =
      await admissionDashboardService.getAdmissionDashboardService();

    return res.status(200).json({
      success: true,
      message: "Admission dashboard fetched successfully",
      data: dashboard,
    });
  } catch (error) {
    console.error("Admission Dashboard Error:", error);

    return res.status(error.statusCode || 500).json({
      success: false,
      message: error.message || "Failed to fetch admission dashboard",
    });
  }
};
