const express = require("express");
const router = express.Router();
const { analyze, getHistory } = require("../controllers/ats.controller");
const { protect } = require("../middleware/auth");

router.post("/analyze", protect, analyze);
router.get("/history", protect, getHistory);

module.exports = router;