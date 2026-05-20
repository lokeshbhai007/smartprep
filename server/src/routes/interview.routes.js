const express = require("express");
const router = express.Router();
const { startInterview, submitAnswer, getReport, getHistory } = require("../controllers/interview.controller");
const { protect } = require("../middleware/auth");

router.post("/start", protect, startInterview);
router.post("/answer", protect, submitAnswer);
router.get("/history", protect, getHistory);
router.get("/report/:id", protect, getReport);

module.exports = router;