
import mongoose from "mongoose";

const jobOpeningSchema = new mongoose.Schema(
  {
    // Job Title
    jobTitle: {
      type: String,
      required: [true, "Job title is required"],
      trim: true,
    },

    // Department / Academic Cluster
    department: {
      type: [String],
      required: [true, "Department is required"],
      default: [],
    },

    // Grade Levels / Division
    gradeLevels: {
      type: [String],
      required: [true, "Grade levels are required"],
      default: [],
    },
    // Job Location
location: {
  type: String,
  required: [true, "Job location is required"],
  trim: true,
},

    // Employment Modality
    employmentModality: {
      type: [String],
      required: [true, "Employment modality is required"],
      default: [],
    },

    // Remuneration Band & Tenor
    remunerationBandAndTenor: {
      type: [String],
      default: [],
    },

    // Key Responsibilities & Pedagogy Brief
    responsibilities: {
      type: String,
      required: [true, "Key responsibilities are required"],
      trim: true,
    },

    // Required Qualifications & Licenses
    requiredQualifications: {
      type: [String],
      default: [],
    },

    // Publishing Channels
    publishingChannels: {
      publicPortal: {
        type: Boolean,
        default: false,
      },

      tesGlobal: {
        type: Boolean,
        default: false,
      },

      linkedinEducation: {
        type: Boolean,
        default: false,
      },
    },

    // Job Publication Status
    status: {
      type: String,
      enum: ["Draft", "Published", "Inactive", "Closed"],
      default: "Draft",
    },

    // Requisition Number
    requisitionNumber: {
      type: String,
      unique: true,
      trim: true,
    },

    closingDate: {
  type: Date,
  default: null,
},

    // Audit Fields
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    updatedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },
  },
  {
    timestamps: true,
  }
);

// Indexes
jobOpeningSchema.index({ jobTitle: 1 });
jobOpeningSchema.index({ department: 1 });
jobOpeningSchema.index({ gradeLevels: 1 });
jobOpeningSchema.index({ status: 1 });
jobOpeningSchema.index({ createdAt: -1 });

const JobOpening = mongoose.model("JobOpening", jobOpeningSchema);

export default JobOpening;
