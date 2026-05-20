const express = require("express");
const router = express.Router();
const { validate, save, status } = require("../controllers/gemini.controller");
const { protect } = require("../middleware/auth");

router.post("/validate", validate); // No auth needed to validate
router.post("/save", protect, save);
router.get("/status", protect, status);

module.exports = router;