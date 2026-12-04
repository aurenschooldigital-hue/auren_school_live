
import Enquiry from "../../server/models/Enquiry.js";

// Create Enquiry
export const createEnquiryRepo = async (data) => {
  return await Enquiry.create(data);
};

// Update Enquiry Status
export const updateEnquiryStatusRepo = async (id, status, updatedBy) => {
  return await Enquiry.findByIdAndUpdate(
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

// Get Enquiry By ID
export const getEnquiryByIdRepo = async (id) => {
  return await Enquiry.findById(id)
    .populate("updatedBy", "username email")
    .populate("deletedBy", "username email");
};

// Get All Enquiries
export const getAllEnquiriesRepo = async (
  filter = {},
  { skip = 0, limit = 10, paginate = false } = {}
) => {
  let query = Enquiry.find(filter)
    .populate("updatedBy", "username email")
    .populate("deletedBy", "username email")
    .sort({ createdAt: -1 });

  if (paginate) {
    query = query.skip(skip).limit(limit);
  }

  return await query;
};

// Delete Enquiry
export const deleteEnquiryRepo = async (id, deletedBy) => {
  return await Enquiry.findByIdAndDelete(id);
};
