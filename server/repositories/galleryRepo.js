import Gallery from "../models/Gallery.js";

// CREATE GALLERY
export const createGalleryRepo = async (data) => {
  return await Gallery.create(data);
};

// UPDATE GALLERY
export const updateGalleryRepo = async (id, data) => {
  return await Gallery.findByIdAndUpdate(
    id,
    { $set: data },
    {
      new: true,
      runValidators: true,
    }
  )
    .populate("createdBy", "username email")
    .populate("updatedBy", "username email");
};

// VIEW ONE GALLERY
export const getGalleryByIdRepo = async (id) => {
  return await Gallery.findById(id)
    .populate("createdBy", "username email")
    .populate("updatedBy", "username email");
};

// VIEW ALL GALLERIES
export const getAllGalleriesRepo = async (
  filter = {},
  { skip = 0, limit = 10, paginate = false } = {}
) => {
  let query = Gallery.find(filter)
    .populate("createdBy", "username email")
    .populate("updatedBy", "username email")
    .sort({ createdAt: -1 });

  if (paginate) {
    query = query.skip(skip).limit(limit);
  }

  return await query;
};

// PERMANENTLY DELETE GALLERY
export const deleteGalleryRepo = async (id) => {
  return await Gallery.findByIdAndDelete(id);
};

// COUNT GALLERIES
export const countGalleriesRepo = async (filter = {}) => {
  return await Gallery.countDocuments(filter);
};