import mongoose from "mongoose";

// DOCUMENT SCHEMA
const applicationDocumentSchema = new mongoose.Schema(
  {
    url: { type: String, required: true, trim: true },
    publicId: { type: String, required: true, trim: true },
    originalFilename: { type: String, required: true, trim: true },
    resourceType: { type: String, enum: ["raw", "image"], default: "raw" },
    format: { type: String, default: null },
    uploadedAt: { type: Date, default: Date.now },
  },
  { _id: true }
);

// JOB APPLICATION SCHEMA
const jobApplicationSchema = new mongoose.Schema(
  {
    jobOpening: { type: mongoose.Schema.Types.ObjectId, ref: "JobOpening", required: true },
    jobTitle: { type: String, required: true, trim: true },
    applicantName: { type: String, required: [true, "Full legal name is required"], trim: true },
    applicationNumber: { type: String, required: true, unique: true, trim: true },
    email: { type: String, required: [true, "Email is required"], trim: true, lowercase: true },
    phoneNumber: { type: String, required: [true, "Contact telephone number is required"], trim: true },
    currentInstitutionAndRole: { type: String, required: [true, "Current school/institution and role are required"], trim: true },
    teachingExperience: { type: String, required: [true, "Teaching experience is required"], trim: true },
    coverLetter: {
      type: String,
      required: [true, "Statement of educational intent is required"],
      trim: true,
      validate: {
        validator: (value) => value.trim().split(/\s+/).length <= 500,
        message: "Cover letter cannot exceed 500 words",
      },
    },
    documents: {
      type: [applicationDocumentSchema],
      default: [],
      validate: {
        validator: (documents) => documents.length > 0,
        message: "At least one CV or portfolio document is required",
      },
    },
    consentGiven: {
      type: Boolean,
      required: true,
      validate: { validator: (value) => value === true, message: "Applicant consent is required" },
    },
    consentGivenAt: { type: Date, default: null },
    consentVersion: { type: String, default: "1.0" },
    status: {
      type: String,
      enum: ["Applied", "Under_Review", "Shortlisted", "Interview_Scheduled", "Interviewed", "Offered", "Hired", "Rejected", "Withdrawn"],
      default: "Applied",
    },
    searchCommittee: { type: mongoose.Schema.Types.ObjectId, ref: "SearchCommittee", default: null },
    assignedSearchChair: { type: mongoose.Schema.Types.ObjectId, ref: "User", default: null },
    interviewStatus: {
      type: String,
      enum: ["Not_Scheduled", "Scheduled", "Completed", "Cancelled"],
      default: "Not_Scheduled",
    },
    interviewMode: { type: String, enum: ["In_Person", "Hybrid", "Online"], default: null },
    interviewDate: { type: Date, default: null },
    interviewLocation: { type: String, default: "", trim: true },
    interviewNotes: { type: String, default: "", trim: true },
    offerStatus: {
      type: String,
      enum: ["None", "In_Review", "Extended", "Confirmed", "Declined", "Withdrawn"],
      default: "None",
    },
    offerDate: { type: Date, default: null },
    offerResponseDate: { type: Date, default: null },
    safeguardingStatus: { type: String, enum: ["Pending", "In_Progress", "Verified", "Failed"], default: "Pending" },
    backgroundCheckStatus: { type: String, enum: ["Pending", "In_Progress", "Verified", "Failed"], default: "Pending" },
    credentialsStatus: { type: String, enum: ["Pending", "In_Progress", "Verified", "Failed"], default: "Pending" },
    complianceNotes: { type: String, default: "", trim: true },
    complianceVerifiedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User", default: null },
    complianceVerifiedAt: { type: Date, default: null },
    reviewerNotes: { type: String, default: "", trim: true },
    rejectionReason: { type: String, default: "", trim: true },
    reviewedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User", default: null },
    reviewedAt: { type: Date, default: null },
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User", default: null },
    updatedBy:
     { type: mongoose.Schema.Types.ObjectId, ref: "User", default: null },
  },
  { timestamps: true }
);

// INDEXES
jobApplicationSchema.index({ jobOpening: 1 });
jobApplicationSchema.index({ status: 1 });
jobApplicationSchema.index({ createdAt: -1 });
jobApplicationSchema.index({ email: 1 });
jobApplicationSchema.index({ searchCommittee: 1 });
jobApplicationSchema.index({ assignedSearchChair: 1 });
jobApplicationSchema.index({ interviewDate: 1 });
jobApplicationSchema.index({ offerStatus: 1 });
jobApplicationSchema.index({ jobOpening: 1, email: 1 }, { unique: true });

// MODEL
const JobApplication = mongoose.model("JobApplication", jobApplicationSchema);

export default JobApplication;