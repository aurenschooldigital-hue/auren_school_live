
import * as jobOpeningService from "../services/jobOpeningService.js";

// ------------------------------------------
// CREATE JOB OPENING
// ------------------------------------------

export const createJobOpeningController = async (req, res) => {
  try {
    const jobOpening = await jobOpeningService.createJobOpeningService(
      req.body,
      req.user.id
    );

    return res.status(201).json({
      success: true,
      message: "Job opening created successfully",
      data: jobOpening,
    });
  } catch (error) {
    console.error("Create Job Opening Error:", error);

    return res.status(400).json({
      success: false,
      message: error.message || "Failed to create job opening",
    });
  }
};

// ------------------------------------------
// VIEW ALL JOB OPENINGS + DASHBOARD
// ------------------------------------------

export const getAllJobOpeningsController = async (req, res) => {
  try {
    const result =
      await jobOpeningService.getAllJobOpeningsService(req.query);

    return res.status(200).json({
      success: true,
      message: "Job openings fetched successfully",
      summary: result.summary,
      total: result.pagination.totalRecords,
      data: result.jobOpenings,
      pagination: result.pagination,
    });
  } catch (error) {
    console.error("View All Job Openings Error:", error);

    return res.status(error.statusCode || 500).json({
      success: false,
      message: error.message || "Failed to fetch job openings",
    });
  }
};

// ------------------------------------------
// VIEW ONE JOB OPENING
// ------------------------------------------

export const getJobOpeningByIdController = async (req, res) => {
  try {
    const jobOpening =
      await jobOpeningService.getJobOpeningByIdService(
        req.params.id
      );

    return res.status(200).json({
      success: true,
      message: "Job opening fetched successfully",
      data: jobOpening,
    });
  } catch (error) {
    console.error("View Job Opening Error:", error);

    return res.status(404).json({
      success: false,
      message: error.message || "Job opening not found",
    });
  }
};

// ------------------------------------------
// UPDATE JOB OPENING
// ------------------------------------------

export const updateJobOpeningController = async (req, res) => {
  try {
    const jobOpening =
      await jobOpeningService.updateJobOpeningService(
        req.params.id,
        req.body,
        req.user.id
      );

    return res.status(200).json({
      success: true,
      message: "Job opening updated successfully",
      data: jobOpening,
    });
  } catch (error) {
    console.error("Update Job Opening Error:", error);

    return res.status(400).json({
      success: false,
      message: error.message || "Failed to update job opening",
    });
  }
};



export const updateJobOpeningStatusController = async (req, res) => {
  try {
    const jobOpening =
      await jobOpeningService.updateJobOpeningStatusService(
        req.params.id,
        req.body.status,
        req.user.id
      );

    return res.status(200).json({
      success: true,
      message: "Job opening status updated successfully",
      data: jobOpening,
    });
  } catch (error) {
    console.error("Update Job Opening Status Error:", error);

    return res.status(error.statusCode || 400).json({
      success: false,
      message: error.message || "Failed to update job opening status",
    });
  }
};

// ------------------------------------------
// DELETE JOB OPENING (PERMANENT)
// ------------------------------------------

export const deleteJobOpeningController = async (req, res) => {
  try {
    const jobOpening =
      await jobOpeningService.deleteJobOpeningService(
        req.params.id
      );

    return res.status(200).json({
      success: true,
      message: "Job opening permanently deleted successfully",
      data: jobOpening,
    });
  } catch (error) {
    console.error("Delete Job Opening Error:", error);

    return res.status(400).json({
      success: false,
      message: error.message || "Failed to delete job opening",
    });
  }
};
