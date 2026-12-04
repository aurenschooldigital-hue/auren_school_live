
import NewsEvent from "../models/NewsEvent.js";

// ==========================================
// CREATE NEWS EVENT
// ==========================================

export const createNewsEventRepo = async (data) => {
  return await NewsEvent.create(data);
};

// ==========================================
// UPDATE NEWS EVENT
// ==========================================

export const updateNewsEventRepo = async (id, data) => {
  return await NewsEvent.findByIdAndUpdate(
    id,
    { $set: data },
    {
      new: true,
      runValidators: true,
    }
  );
};

// ==========================================
// GET ALL NEWS EVENTS
// ==========================================

export const getAllNewsEventsRepo = async (
  filter = {},
  { skip = 0, limit = 10, paginate = true } = {}
) => {
  let query = NewsEvent.find(filter)
    .populate("createdBy", "name email")
    .populate("updatedBy", "name email")
    .sort({ createdAt: -1 });

  if (paginate) {
    query = query.skip(skip).limit(limit);
  }

  return await query;
};

// ==========================================
// GET NEWS EVENT BY ID
// ==========================================

export const getNewsEventByIdRepo = async (id) => {
  return await NewsEvent.findById(id)
    .populate("createdBy", "name email")
    .populate("updatedBy", "name email");
};

// ==========================================
// COUNT NEWS EVENTS
// ==========================================

export const countNewsEventsRepo = async (filter = {}) => {
  return await NewsEvent.countDocuments(filter);
};

// ==========================================
// GET LATEST CHRONICLE CODE
// ==========================================

export const getLatestNewsEventRepo = async (year) => {
  return await NewsEvent.findOne({
    chronicleCode: {
      $regex: `^CHRON-${year}-`,
    },
  }).sort({ chronicleCode: -1 });
};

// ==========================================
// PERMANENT DELETE NEWS EVENT
// ==========================================

export const deleteNewsEventRepo = async (id) => {
  return await NewsEvent.findByIdAndDelete(id);
};
