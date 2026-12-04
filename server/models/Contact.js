
import mongoose from "mongoose";

const contactSchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: [true, "Name is required"],
      trim: true,
    },

    email: {
      type: String,
      required: [true, "Email is required"],
      trim: true,
      lowercase: true,
      match: [
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
        "Please enter a valid email address",
      ],
    },

    countryCode: {
      type: String,
      default: "+91",
      trim: true,
    },

    phone: {
      type: String,
      required: [true, "Phone number is required"],
      trim: true,
    },

    anticipatedGradeLevel: {
      type: String,
      required: [true, "Anticipated grade level is required"],
      trim: true,
    },

    preferredDate: {
      type: Date,
      required: [true, "Preferred date is required"],
    },

    preferredWindow: {
      type: String,
      required: [true, "Preferred time window is required"],
      trim: true,
    },

    discussionAreas: {
      type: String,
      trim: true,
      default: "",
    },

    status: {
      type: String,
      enum: ["Pending", "Contacted", "Scheduled", "Completed", "Cancelled"],
      default: "Pending",
    },
  },
  {
    timestamps: true,
  }
);

const Contact = mongoose.model("Contact", contactSchema);

export default Contact;
