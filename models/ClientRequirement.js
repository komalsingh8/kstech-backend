import mongoose from "mongoose";

const clientRequirementSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    projectType: {
      type: String,
      required: true,
    },

    description: {
      type: String,
      required: true,
    },

    budget: {
      type: String,
    },

    status: {
      type: String,
      enum: ["Pending", "Reviewed", "Completed"],
      default: "Pending",
    },
  },
  { timestamps: true }
);

export default mongoose.model("ClientRequirement", clientRequirementSchema);
