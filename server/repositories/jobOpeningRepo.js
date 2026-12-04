
import JobOpening from "../models/JobOpening.js";


// ------------------------------------------
// JOB APPLICATION DASHBOARD STATISTICS
// ------------------------------------------

// export const getJobApplicationDashboardStatsRepo = async (
//   startOfWeek
// ) => {
//   const [
//     totalApplications,
//     receivedThisWeek,
//     screened,
//   ] = await Promise.all([
//     JobApplication.countDocuments(),

//     JobApplication.countDocuments({
//       createdAt: { $gte: startOfWeek },
//     }),

//     JobApplication.countDocuments({
//       status: {
//         $in: ["Screened", "Shortlisted"],
//       },
//     }),
//   ]);

//   return {
//     totalApplications,
//     receivedThisWeek,
//     screened,
//   };
// };


// ------------------------------------------
// CREATE JOB OPENING
// ------------------------------------------
export const createJobOpeningRepo = async (data) => {
  return await JobOpening.create(data);
};

// ------------------------------------------
// GET ALL JOB OPENINGS
// ------------------------------------------
// ------------------------------------------
// GET ALL JOB OPENINGS
// ------------------------------------------

export const getAllJobOpeningsRepo = async (
  filter = {},
  options = {}
) => {
  const {
    skip = 0,
    limit = 10,
    paginate = false,
    sortBy = "createdAt",
    sortOrder = "desc",
  } = options;

  const sort = {
    [sortBy]: sortOrder === "asc" ? 1 : -1,
  };

  let query = JobOpening.find(filter)
    .populate("createdBy", "username email")
    .populate("updatedBy", "username email")
    .sort(sort);

  if (paginate) {
    query = query.skip(skip).limit(limit);
  }

  return await query;
};

// ------------------------------------------
// GET JOB OPENING BY ID
// ------------------------------------------
export const getJobOpeningByIdRepo = async (id) => {
  return await JobOpening.findById(id)
    .populate("createdBy", "username email")
    .populate("updatedBy", "username email");
};

// ------------------------------------------
// GET JOB OPENING BY REQUISITION NUMBER
// ------------------------------------------
export const getJobOpeningByRequisitionNumberRepo = async (
  requisitionNumber
) => {
  return await JobOpening.findOne({ requisitionNumber });
};

// ------------------------------------------
// UPDATE JOB OPENING
// ------------------------------------------
export const updateJobOpeningRepo = async (id, data) => {
  return await JobOpening.findByIdAndUpdate(id, data, {
    new: true,
    runValidators: true,
  })
    .populate("createdBy", "username email")
    .populate("updatedBy", "username email");
};

// ------------------------------------------
// DELETE JOB OPENING (PERMANENT)
// ------------------------------------------
export const deleteJobOpeningRepo = async (id) => {
  return await JobOpening.findByIdAndDelete(id);
};

// ------------------------------------------
// CHECK JOB OPENING EXISTS
// ------------------------------------------
export const jobOpeningExistsRepo = async (id) => {
  return await JobOpening.exists({ _id: id });
};

// ------------------------------------------
// COUNT JOB OPENINGS
// ------------------------------------------
export const countJobOpeningsRepo = async (filter = {}) => {
  return await JobOpening.countDocuments(filter);
};

// ------------------------------------------
// GET JOB OPENINGS BY STATUS
// ------------------------------------------
export const getJobOpeningsByStatusRepo = async (status) => {
  return await JobOpening.find({ status })
    .populate("createdBy", "username email")
    .populate("updatedBy", "username email")
    .sort({ createdAt: -1 });
};

// ------------------------------------------
// GET PUBLISHED JOB OPENINGS (PUBLIC PORTAL)
// ------------------------------------------
export const getPublishedJobOpeningsRepo = async () => {
  return await JobOpening.find({
    status: "Published",
    "publishingChannels.publicPortal": true,
  }).sort({ createdAt: -1 });
};
