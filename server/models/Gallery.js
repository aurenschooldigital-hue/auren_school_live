import mongoose from "mongoose";

// Cloudinary Image Schema
const galleryImageSchema = new mongoose.Schema(
  {
    title: { type: String, trim: true, default: "" },
    url: { type: String, required: true, trim: true },
    public_id: { type: String, required: true, trim: true },
    originalFilename: { type: String, required: true, trim: true },

    // Single tag per image
    tag: { type: String, trim: true, default: "" },

    // NEW: detected on the server from the real image pixels.
    // null = old image not yet backfilled
    orientation: {
      type: String,
      enum: ["portrait", "landscape"],
      default: null,
    },
    width: { type: Number, default: 0 },
    height: { type: Number, default: 0 },

    uploadedAt: { type: Date, default: Date.now },
  },
  { _id: true }
);

// Gallery Schema
const gallerySchema = new mongoose.Schema(
  {
    title: {
      type: String,
      trim: true,
      default: "",
    },

    images: {
      type: [galleryImageSchema],
      default: [],
      validate: {
        validator: (images) => images.length > 0,
        message: "At least one gallery image is required",
      },
    },

    status: {
      type: String,
      enum: ["Active", "Inactive"],
      default: "Active",
    },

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

gallerySchema.index({ "images.title": 1 });
gallerySchema.index({ "images.tag": 1 });
gallerySchema.index({ status: 1 });

const Gallery = mongoose.model("Gallery", gallerySchema);

export default Gallery;