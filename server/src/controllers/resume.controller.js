const Resume = require("../models/Resume");
const { uploadToCloudinary } = require("../middleware/upload");
const { parseResumePDF } = require("../services/resumeParserService");

// POST /api/resume/upload
const uploadResume = async (req, res, next) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "No file uploaded." });
    }

    // Parse PDF text
    const parsedText = await parseResumePDF(req.file.buffer);

    // Upload to Cloudinary
    const cloudResult = await uploadToCloudinary(req.file.buffer);

    // Save to DB
    const resume = await Resume.create({
      userId: req.user._id,
      filename: req.file.originalname,
      cloudinaryUrl: cloudResult.secure_url,
      cloudinaryPublicId: cloudResult.public_id,
      parsedText,
      fileSize: req.file.size,
    });

    res.status(201).json({
      resumeId: resume._id,
      cloudinaryUrl: resume.cloudinaryUrl,
      parsedText: resume.parsedText,
      filename: resume.filename,
    });
  } catch (err) {
    next(err);
  }
};

// GET /api/resume/history
const getResumeHistory = async (req, res, next) => {
  try {
    const resumes = await Resume.find({ userId: req.user._id })
      .select("-parsedText")
      .sort({ createdAt: -1 });
    res.json({ resumes });
  } catch (err) {
    next(err);
  }
};

// DELETE /api/resume/:id
const deleteResume = async (req, res, next) => {
  try {
    const resume = await Resume.findOne({ _id: req.params.id, userId: req.user._id });
    if (!resume) return res.status(404).json({ message: "Resume not found." });

    // Delete from Cloudinary
    const cloudinary = require("../config/cloudinary");
    await cloudinary.uploader.destroy(resume.cloudinaryPublicId, { resource_type: "raw" });

    await resume.deleteOne();
    res.json({ message: "Resume deleted." });
  } catch (err) {
    next(err);
  }
};

module.exports = { uploadResume, getResumeHistory, deleteResume };