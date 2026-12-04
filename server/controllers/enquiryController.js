
import * as enquiryService from "../services/enquiryService.js";

// CREATE ENQUIRY
export const createEnquiry = async (req, res, next) => {
  try {
    const {
      fullName,
      email,
      countryCode,
      phoneNumber,
      relationshipToStudent,
      studentFullName,
      existingSchool,
      gradeInterestedIn,
      academicYearOfInterest,
      focusOfEnquiry,
      additionalInquiries,
      consent,
    } = req.body;

    const result = await enquiryService.createEnquiryService({
      fullName,
      email,
      countryCode,
      phoneNumber,
      relationshipToStudent,
      studentFullName,
      existingSchool,
      gradeInterestedIn,
      academicYearOfInterest,
      focusOfEnquiry,
      additionalInquiries,
      consent,
    });

    return res.status(201).json({
      success: true,
      message: "Enquiry submitted successfully",
      data: result.enquiry,
      emailStatus: result.emailStatus,
    });
  } catch (error) {
    next(error);
  }
};

// VIEW ALL ENQUIRIES
export const getAllEnquiries = async (req, res, next) => {
  try {
    const enquiries = await enquiryService.getAllEnquiriesService(
      req.query
    );

    return res.status(200).json({
      success: true,
      message: "Enquiries fetched successfully",
      data: enquiries.enquiries,
      summary: enquiries.summary,
      pagination: enquiries.pagination,
    });
  } catch (error) {
    next(error);
  }
};

// VIEW ONE ENQUIRY
export const getEnquiryById = async (req, res, next) => {
  try {
    const { id } = req.params;

    const enquiry = await enquiryService.getEnquiryByIdService(id);

    return res.status(200).json({
      success: true,
      message: "Enquiry fetched successfully",
      data: enquiry,
    });
  } catch (error) {
    next(error);
  }
};

// UPDATE ENQUIRY STATUS
export const updateEnquiryStatus = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const enquiry = await enquiryService.updateEnquiryStatusService(
      id,
      status,
      req.user?.id || req.user?._id
    );

    return res.status(200).json({
      success: true,
      message: "Enquiry status updated successfully",
      data: enquiry,
    });
  } catch (error) {
    next(error);
  }
};

// DELETE ENQUIRY
export const deleteEnquiry = async (req, res, next) => {
  try {
    const { id } = req.params;

    await enquiryService.deleteEnquiryService(id);

    return res.status(200).json({
      success: true,
      message: "Enquiry deleted successfully",
    });
  } catch (error) {
    next(error);
  }
};
