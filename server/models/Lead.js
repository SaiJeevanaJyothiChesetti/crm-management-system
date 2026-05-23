const mongoose = require("mongoose");

const leadSchema = new mongoose.Schema(
  {
    clientName: {
      type: String,
      required: true,
      trim: true,
    },
    company: {
      type: String,
      required: true,
      trim: true,
    },
    phone: {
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
    leadStatus: {
      type: String,
      enum: ["New", "Interested", "Negotiation", "Won", "Lost"],
      default: "New",
    },
    pipelineStage: {
      type: String,
      enum: ["New", "Contacted", "Proposal", "Negotiation", "Closed"],
      default: "New",
    },
    assignedEmployee: {
      type: String,
      required: true,
      trim: true,
    },
    nextFollowUpDate: {
      type: Date,
      required: true,
    },
    estimatedRevenue: {
      type: Number,
      default: 0,
      min: 0,
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Lead", leadSchema);
