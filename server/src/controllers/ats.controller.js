const Resume = require("../models/Resume");
const ATSResult = require("../models/ATSResult");
const { analyzeResume } = require("../services/atsService");

// POST /api/ats/analyze
const analyze = async (req, res, next) => {
  try {
    const { resumeId, jd, targetRole, salaryBand } = req.body;

    if (!resumeId || !jd || !targetRole || !salaryBand) {
      return res.status(400).json({ message: "resumeId, jd, targetRole, and salaryBand are required." });
    }

    // Get resume
    const resume = await Resume.findOne({ _id: resumeId, userId: req.user._id });
    if (!resume) return res.status(404).json({ message: "Resume not found." });
    if (!resume.parsedText) return res.status(400).json({ message: "Resume has no parsed text." });

    // Run analysis
    const result = await analyzeResume(req.user._id, resume.parsedText, jd, targetRole, salaryBand);

    // Save result
    const atsResult = await ATSResult.create({
      userId: req.user._id,
      resumeId,
      jd,
      targetRole,
      salaryBand,
      ...result,
    });

    res.json({ ...result, _id: atsResult._id });
  } catch (err) {
    next(err);
  }
};

// GET /api/ats/history
const getHistory = async (req, res, next) => {
  try {
    const history = await ATSResult.find({ userId: req.user._id })
      .sort({ createdAt: -1 })
      .populate("resumeId", "filename");
    res.json({ history });
  } catch (err) {
    next(err);
  }
};

module.exports = { analyze, getHistory };