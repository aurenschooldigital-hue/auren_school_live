import * as contactService from "../services/contactService.js";

// ------------------------------------------
// CREATE CONTACT ENQUIRY
// ------------------------------------------

export const createContactController = async (req, res) => {
  try {
    const result = await contactService.createContactService(req.body);

    return res.status(201).json({
      success: true,
      message: "Contact enquiry submitted successfully",
      data: result.contact,
      integrations: result.integrations,
    });
  } catch (error) {
    console.error("Create contact enquiry error:", error);

    return res.status(error.statusCode || 500).json({
      success: false,
      message: error.message || "Failed to submit contact enquiry",
    });
  }
};

// ------------------------------------------
// GET ALL CONTACT ENQUIRIES
// ------------------------------------------

export const getAllContactsController = async (req, res) => {
  try {
    const result = await contactService.getAllContactsService(req.query);

    return res.status(200).json({
      success: true,
      message: "Contact enquiries fetched successfully",
      summary: result.summary,
      total: result.pagination.totalRecords,
      data: result.contacts,
      pagination: result.pagination,
    });
  } catch (error) {
    console.error("Get all contact enquiries error:", error);

    return res.status(error.statusCode || 500).json({
      success: false,
      message: error.message || "Failed to fetch contact enquiries",
    });
  }
};

// ------------------------------------------
// GET CONTACT ENQUIRY BY ID
// ------------------------------------------

export const getContactByIdController = async (req, res) => {
  try {
    const contact = await contactService.getContactByIdService(
      req.params.id
    );

    return res.status(200).json({
      success: true,
      message: "Contact enquiry fetched successfully",
      data: contact,
    });
  } catch (error) {
    console.error("Get contact enquiry error:", error);

    return res.status(error.statusCode || 500).json({
      success: false,
      message: error.message || "Failed to fetch contact enquiry",
    });
  }
};

// ------------------------------------------
// UPDATE CONTACT ENQUIRY
// ------------------------------------------

export const updateContactController = async (req, res) => {
  try {
    const contact = await contactService.updateContactService(
      req.params.id,
      req.body
    );

    return res.status(200).json({
      success: true,
      message: "Contact enquiry updated successfully",
      data: contact,
    });
  } catch (error) {
    console.error("Update contact enquiry error:", error);

    return res.status(error.statusCode || 500).json({
      success: false,
      message: error.message || "Failed to update contact enquiry",
    });
  }
};

// ------------------------------------------
// UPDATE CONTACT STATUS
// ------------------------------------------

export const updateContactStatusController = async (req, res) => {
  try {
    const { status } = req.body;

    const contact = await contactService.updateContactStatusService(
      req.params.id,
      status
    );

    return res.status(200).json({
      success: true,
      message: "Contact enquiry status updated successfully",
      data: contact,
    });
  } catch (error) {
    console.error("Update contact status error:", error);

    return res.status(error.statusCode || 500).json({
      success: false,
      message: error.message || "Failed to update contact status",
    });
  }
};

// ------------------------------------------
// DELETE CONTACT ENQUIRY
// ------------------------------------------

export const deleteContactController = async (req, res) => {
  try {
    await contactService.deleteContactService(req.params.id);

    return res.status(200).json({
      success: true,
      message: "Contact enquiry deleted successfully",
    });
  } catch (error) {
    console.error("Delete contact enquiry error:", error);

    return res.status(error.statusCode || 500).json({
      success: false,
      message: error.message || "Failed to delete contact enquiry",
    });
  }
};