
import mongoose from "mongoose";

// Image Schema
const newsEventImageSchema = new mongoose.Schema(
  {
    url: {
      type: String,
      required: true,
      trim: true,
    },

    public_id: {
      type: String,
      required: true,
      trim: true,
    },

    originalFilename: {
      type: String,
      required: true,
      trim: true,
    },
  },
  { _id: false }
);

// Main News & Events Schema
const newsEventSchema = new mongoose.Schema(
  {
    // Chronicle Code
    chronicleCode: {
      type: String,
      unique: true,
      trim: true,
    },

    // Entry Classification
    entryClassification: [
      {
        type: String,
        trim: true,
      },
    ],

    // Headline
    headline: {
      type: String,
      required: true,
      trim: true,
    },

    // Slug
    slug: {
      type: String,
      trim: true,
      lowercase: true,
    },

    // Event Details
    eventDate: {
      type: Date,
    },

    eventTime: {
      type: String,
      trim: true,
    },

    timezone: {
      type: String,
      default: "Asia/Kolkata",
    },

    campusLocation: {
      type: String,
      trim: true,
    },

    // Primary Media Asset
    primaryMedia: {
      type: newsEventImageSchema,
      required: true,
    },

    // Synopsis
    synopsis: {
      type: String,
      trim: true,
    },

    // Syndication & Distribution
    syndication: {
      pinToHomepage: {
        type: Boolean,
        default: false,
      },

      enablePublicRSVP: {
        type: Boolean,
        default: false,
      },

      syndicateToAdmissions: {
        type: Boolean,
        default: false,
      },

      dispatchEmailDigest: {
        type: Boolean,
        default: false,
      },
    },

    // Publication Status
    status: {
      type: String,
      enum: ["Draft", "Published", "Archived"],
      default: "Draft",
    },

    publishedAt: {
      type: Date,
      default: null,
    },

    // User References
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },

    updatedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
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

// Indexes
newsEventSchema.index({ slug: 1 });
newsEventSchema.index({ status: 1 });
newsEventSchema.index({ entryClassification: 1 });
newsEventSchema.index({ eventDate: 1 });

const NewsEvent = mongoose.model(
  "NewsEvent",
  newsEventSchema
);

export default NewsEvent;
