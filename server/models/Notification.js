import mongoose from "mongoose";

const notificationSchema = new mongoose.Schema(
  {
    recipientRole: {
      type: String,
      enum: ["owner", "admin", "all"],
      default: "owner",
      index: true,
    },

    module: {
      type: String,
      enum: ["enquiry", "gallery", "job_opening", "job_application", "campus_visit", "system"],
      required: true,
      index: true,
    },

    type: {
      type: String,
      required: true, // e.g. "NEW_ENQUIRY", "NEW_APPLICATION"
    },

    title: {
      type: String,
      required: true,
      trim: true,
    },

    message: {
      type: String,
      required: true,
      trim: true,
    },

    referenceId: {
      type: mongoose.Schema.Types.ObjectId,
      default: null,
    },

    actionUrl: {
      type: String,
      default: "/enquiries",
    },

    metadata: {
      type: mongoose.Schema.Types.Mixed,
      default: {},
    },

    isRead: {
      type: Boolean,
      default: false,
      index: true,
    },

    readAt: {
      type: Date,
      default: null,
    },
  },
  { timestamps: true }
);

notificationSchema.index({ createdAt: -1 });

export default mongoose.model("Notification", notificationSchema);