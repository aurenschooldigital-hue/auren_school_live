import * as jobApplicationService from "../services/jobApplicationService.js";

// ------------------------------------------
// CREATE JOB APPLICATION
// ------------------------------------------
export const createJobApplication = async (req, res) => {
  try {
    const payload = {
      ...req.body,
      documents: req.file ? [req.file] : [],
    };

    const result =
      await jobApplicationService.createJobApplicationService(
        payload
      );

    return res.status(201).json({
      success: true,
      message: "Job application submitted successfully.",
      data: result,
    });
  } catch (error) {
    return res.status(error.statusCode || 500).json({
      success: false,
      message:
        error.message || "Failed to submit job application.",
    });
  }
};

// ------------------------------------------
// VIEW ALL JOB APPLICATIONS
// ------------------------------------------

export const getAllJobApplications = async (req, res) => {
  try {
    const result =
      await jobApplicationService.getAllJobApplicationsService(
        req.query
      );

    return res.status(200).json({
      success: true,
      message: "Job applications fetched successfully.",
      data: result.applications,
      pagination: result.pagination,
    });
  } catch (error) {
    return res.status(error.statusCode || 500).json({
      success: false,
      message: error.message || "Failed to fetch job applications.",
    });
  }
};

// ------------------------------------------
// VIEW ONE JOB APPLICATION
// ------------------------------------------

export const getJobApplicationById = async (req, res) => {
  try {
    const { id } = req.params;

    const application =
      await jobApplicationService.getJobApplicationByIdService(
        id
      );

    return res.status(200).json({
      success: true,
      message: "Job application fetched successfully.",
      data: application,
    });
  } catch (error) {
    return res.status(error.statusCode || 500).json({
      success: false,
      message: error.message || "Failed to fetch job application.",
    });
  }
};

// ------------------------------------------
// UPDATE JOB APPLICATION
// ------------------------------------------

export const updateJobApplication = async (req, res) => {
  try {
    const { id } = req.params;

    // const payload = {
    //   ...req.body,
    //   ...(req.files?.length && {
    //     documents: req.files,
    //   }),
    // };

    const payload = {
  ...req.body,
  ...(req.file && { documents: [req.file] }),
};

    const application =
      await jobApplicationService.updateJobApplicationService(
        id,
        payload
      );

    return res.status(200).json({
      success: true,
      message: "Job application updated successfully.",
      data: application,
    });
  } catch (error) {
    return res.status(error.statusCode || 500).json({
      success: false,
      message: error.message || "Failed to update job application.",
    });
  }
};

// ------------------------------------------
// DELETE JOB APPLICATION
// ------------------------------------------

export const deleteJobApplication = async (req, res) => {
  try {
    const { id } = req.params;

    const application =
      await jobApplicationService.deleteJobApplicationService(
        id
      );

    return res.status(200).json({
      success: true,
      message: "Job application deleted successfully.",
      data: application,
    });
  } catch (error) {
    return res.status(error.statusCode || 500).json({
      success: false,
      message: error.message || "Failed to delete job application.",
    });
  }
};