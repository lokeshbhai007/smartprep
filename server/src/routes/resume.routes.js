const express = require("express");
const router = express.Router();
const { uploadResume, getResumeHistory, deleteResume } = require("../controllers/resume.controller");
const { protect } = require("../middleware/auth");
const { upload } = require("../middleware/upload");

router.post("/upload", protect, upload.single("resumeFile"), uploadResume);
router.get("/history", protect, getResumeHistory);
router.delete("/:id", protect, deleteResume);

module.exports = router;