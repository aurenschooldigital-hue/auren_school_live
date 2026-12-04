import JobApplication from "../models/JobApplication.js";

export const createJobApplication = async (payload) => {
  return JobApplication.create(payload);
};

export const findDuplicateApplication = async (jobOpening, email) => {
  return JobApplication.findOne({
    jobOpening,
    email,
  });
};

export const getAllJobApplications = async (
  filter = {},
  options = {}
) => {
  const {
    skip = 0,
    limit = 10,
    paginate = true,
    sortBy = "createdAt",
    sortOrder = "desc",
  } = options;

  const sort = {
    [sortBy]: sortOrder === "asc" ? 1 : -1,
  };

  let query = JobApplication.find(filter).sort(sort);

  if (paginate) {
    query = query.skip(skip).limit(limit);
  }

  const [applications, total] = await Promise.all([
    query.lean(),
    JobApplication.countDocuments(filter),
  ]);

  return {
    applications,
    total,
  };
};
export const getJobApplicationById = async (id) => {
  return JobApplication.findById(id).lean();
};

export const getApplicationsByJobOpening = async (
  jobOpeningId,
  options = {}
) => {
  return getAllJobApplications(
    { jobOpening: jobOpeningId },
    options
  );
};

export const getApplicationByNumber = async (applicationNumber) => {
  return JobApplication.findOne({ applicationNumber }).lean();
};

export const updateJobApplication = async (id, payload) => {
  return JobApplication.findByIdAndUpdate(id, payload, {
    new: true,
    runValidators: true,
  });
};

export const deleteJobApplication = async (id) => {
  return JobApplication.findByIdAndDelete(id);
};

export const updateApplicationStatus = async (
  id,
  status,
  updatedBy
) => {
  return JobApplication.findByIdAndUpdate(
    id,
    {
      status,
      updatedBy,
    },
    {
      new: true,
      runValidators: true,
    }
  );
};

export const getJobApplicationDashboardStatsRepo = async (startOfWeek) => {
  const [totalApplications, receivedThisWeek, screened] = await Promise.all([
    JobApplication.countDocuments(),
    JobApplication.countDocuments({ createdAt: { $gte: startOfWeek } }),
    JobApplication.countDocuments({
      status: { $in: ["Under_Review", "Shortlisted", "Interview_Scheduled", "Interviewed"] },
    }),
  ]);

  return { totalApplications, receivedThisWeek, screened };
};