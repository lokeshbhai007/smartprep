const Resume = require("../models/Resume");
const { generateTailoredResume } = require("../services/jdService");

// POST /api/jd/generate
const generate = async (req, res, next) => {
  try {
    const { resumeId, jd } = req.body;

    if (!resumeId || !jd) {
      return res.status(400).json({ message: "resumeId and jd are required." });
    }

    const resume = await Resume.findOne({ _id: resumeId, userId: req.user._id });
    if (!resume) return res.status(404).json({ message: "Resume not found." });
    if (!resume.parsedText) return res.status(400).json({ message: "Resume has no parsed content." });

    const result = await generateTailoredResume(req.user._id, resume.parsedText, jd);
    res.json(result);
  } catch (err) {
    next(err);
  }
};

module.exports = { generate };