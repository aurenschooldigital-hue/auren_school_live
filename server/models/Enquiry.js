
import mongoose from "mongoose";

const enquirySchema = new mongoose.Schema(
  {
    // Parent & Guardian Details
    fullName: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
    },

    countryCode: {
      type: String,
      default: "+91",
      trim: true,
    },

    phoneNumber: {
      type: String,
      required: true,
      trim: true,
    },

    relationshipToStudent: {
      type: String,
      enum: [
        "Father",
        "Mother",
        "Parent",
        "Guardian",
        "Uncle",
        "Other",
      ],
      default: "Parent",
    },

    // Student Aspirations
    studentFullName: {
      type: String,
      trim: true,
      default: null,
    },

    existingSchool: {
      type: String,
      trim: true,
      default: null,
    },

    gradeInterestedIn: {
      type: [String],
      required: true,
      validate: {
        validator: (value) => value.length > 0,
        message: "At least one grade must be selected.",
      },
    },

    academicYearOfInterest: {
      type: [String],
      default: [],
    },

    // Focus of Enquiry
    focusOfEnquiry: {
      type: [String],
      default: [],
      trim: true,
    },

    additionalInquiries: {
      type: String,
      trim: true,
      default: null,
    },

    // Consent
    consent: {
      type: Boolean,
      required: true,
      validate: {
        validator: (value) => value === true,
        message: "Consent is required to submit an enquiry.",
      },
    },

    // Enquiry Management
   status: {
  type: String,
  enum: [
    "New",
    "Contacted",
    "In_Progress",
    "Visit_Scheduled",
    "Enrollment_Ready",
    "Converted",
    "Closed",
  ],
  default: "New",
},
  updatedBy: {
  type: mongoose.Schema.Types.ObjectId,
  ref: "User",
  default: null,
  },

 deletedBy: {
  type: mongoose.Schema.Types.ObjectId,
  ref: "User",
  default: null,
},
  },
  {
    timestamps: true,
  }
);

const Enquiry = mongoose.model("Enquiry", enquirySchema);

export default Enquiry;
