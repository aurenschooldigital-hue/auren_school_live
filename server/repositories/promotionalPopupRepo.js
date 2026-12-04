import PromotionalPopup from "../models/PromotionalPopup.js";

export const createPromotionalPopupRepo = async (data) => {
  return await PromotionalPopup.create(data);
};

export const getAllPromotionalPopupsRepo = async () => {
  return await PromotionalPopup.find()
    .populate("createdBy", "username email")
    .populate("updatedBy", "username email")
    .sort({ isActive: -1, updatedAt: -1 });
};

export const getPromotionalPopupByIdRepo = async (id) => {
  return await PromotionalPopup.findById(id)
    .populate("createdBy", "username email")
    .populate("updatedBy", "username email");
};

export const getActivePromotionalPopupRepo = async (now = new Date()) => {
  return await PromotionalPopup.findOne({
    isActive: true,
    status: "Published",
    $and: [
      { $or: [{ startDate: null }, { startDate: { $lte: now } }] },
      { $or: [{ endDate: null }, { endDate: { $gte: now } }] },
    ],
  }).sort({ updatedAt: -1 });
};

export const deactivateOtherPopupsRepo = async (excludeId) => {
  return await PromotionalPopup.updateMany(
    { _id: { $ne: excludeId }, isActive: true },
    { $set: { isActive: false } }
  );
};

export const updatePromotionalPopupRepo = async (id, data) => {
  return await PromotionalPopup.findByIdAndUpdate(
    id,
    { $set: data },
    { returnDocument: "after", runValidators: true }
  );
};

export const deletePromotionalPopupRepo = async (id) => {
  return await PromotionalPopup.findByIdAndDelete(id);
};