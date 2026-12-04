
import Contact from "../models/Contact.js";

// CREATE CONTACT
export const createContactRepo = async (data) => {
  return await Contact.create(data);
};

// GET ALL CONTACTS WITH PAGINATION
export const getAllContactsRepo = async (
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

  let query = Contact.find(filter).sort(sort);

  if (paginate) {
    query = query.skip(skip).limit(limit);
  }

  return await query;
};

// GET CONTACT BY ID
export const getContactByIdRepo = async (id) => {
  return await Contact.findById(id);
};

// UPDATE CONTACT
export const updateContactRepo = async (id, data) => {
  return await Contact.findByIdAndUpdate(id, data, {
    new: true,
    runValidators: true,
  });
};

// UPDATE CONTACT STATUS
export const updateContactStatusRepo = async (id, status) => {
  return await Contact.findByIdAndUpdate(
    id,
    { status },
    {
      new: true,
      runValidators: true,
    }
  );
};

// PERMANENT DELETE CONTACT
export const deleteContactRepo = async (id) => {
  return await Contact.findByIdAndDelete(id);
};

// COUNT CONTACTS
export const countContactsRepo = async (filter = {}) => {
  return await Contact.countDocuments(filter);
};

// CHECK CONTACT EXISTS
export const contactExistsRepo = async (id) => {
  return await Contact.exists({ _id: id });
};

// CONTACT DASHBOARD STATISTICS
export const getContactDashboardStatsRepo = async () => {
  const [
    total,
    pending,
    contacted,
    scheduled,
    completed,
    cancelled,
    today,
  ] = await Promise.all([
    Contact.countDocuments(),
    Contact.countDocuments({ status: "Pending" }),
    Contact.countDocuments({ status: "Contacted" }),
    Contact.countDocuments({ status: "Scheduled" }),
    Contact.countDocuments({ status: "Completed" }),
    Contact.countDocuments({ status: "Cancelled" }),
    Contact.countDocuments({
      createdAt: {
        $gte: new Date(new Date().setHours(0, 0, 0, 0)),
      },
    }),
  ]);

  return {
    total,
    pending,
    contacted,
    scheduled,
    completed,
    cancelled,
    today,
  };
};
