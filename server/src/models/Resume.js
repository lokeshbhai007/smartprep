const mongoose = require("mongoose");

const resumeSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    filename: { type: String, required: true },
    cloudinaryUrl: { type: String, required: true },
    cloudinaryPublicId: { type: String, required: true },
    parsedText: { type: String, default: "" },
    fileSize: { type: Number },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Resume", resumeSchema);