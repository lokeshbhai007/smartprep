const mongoose = require("mongoose");

const atsResultSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    resumeId: { type: mongoose.Schema.Types.ObjectId, ref: "Resume", required: true },
    jd: { type: String, required: true },
    targetRole: { type: String, required: true },
    salaryBand: { type: String, required: true },
    totalScore: { type: Number, default: 0 },
    keywordScore: { type: Number, default: 0 },
    semanticScore: { type: Number, default: 0 },
    missingSkills: [{ type: String }],
    strongSections: [{ type: String }],
    weakSections: [{ type: String }],
    suggestions: [{ type: String }],
  },
  { timestamps: true }
);

module.exports = mongoose.model("ATSResult", atsResultSchema);