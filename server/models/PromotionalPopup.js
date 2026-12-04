import mongoose from "mongoose";

const artworkSchema = new mongoose.Schema(
  {
    url: {
      type: String,
      required: true,
      trim: true,
    },
    publicId: {
      type: String,
      required: true,
      trim: true,
    },
    originalFilename: {
      type: String,
      required: true,
      trim: true,
    },
    size: {
      type: Number,
      default: 0,
    },
  },
  { _id: false }
);

const promotionalPopupSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Promotional name is required"],
      trim: true,
    },

    artwork: {
      type: artworkSchema,
      required: [true, "Promotional artwork image is required"],
    },

    destinationUrl: {
      type: String,
      trim: true,
      default: "",
    },

    startDate: {
      type: Date,
      default: null,
    },

    endDate: {
      type: Date,
      default: null,
    },

    isActive: {
      type: Boolean,
      default: true,
    },

    status: {
      type: String,
      enum: ["Draft", "Published"],
      default: "Draft",
    },

    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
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

promotionalPopupSchema.index({ isActive: 1, status: 1, startDate: 1, endDate: 1 });

const PromotionalPopup = mongoose.model(
  "PromotionalPopup",
  promotionalPopupSchema
);

export default PromotionalPopup;