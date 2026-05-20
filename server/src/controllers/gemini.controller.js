const GeminiKey = require("../models/GeminiKey");
const { validateGeminiKey } = require("../services/geminiService");

// POST /api/gemini/validate
const validate = async (req, res, next) => {
  try {
    const { key } = req.body;
    if (!key) return res.status(400).json({ message: "API key is required." });

    const valid = await validateGeminiKey(key);
    res.json({ valid });
  } catch (err) {
    next(err);
  }
};

// POST /api/gemini/save
const save = async (req, res, next) => {
  try {
    const { key } = req.body;
    if (!key) return res.status(400).json({ message: "API key is required." });

    const valid = await validateGeminiKey(key);
    if (!valid) return res.status(400).json({ message: "Invalid Gemini API key." });

    await GeminiKey.findOneAndUpdate(
      { userId: req.user._id },
      { encryptedKey: key, isValid: true },
      { upsert: true, new: true }
    );

    res.json({ message: "API key saved successfully.", isSet: true });
  } catch (err) {
    next(err);
  }
};

// GET /api/gemini/status
const status = async (req, res, next) => {
  try {
    const record = await GeminiKey.findOne({ userId: req.user._id });
    res.json({
      isSet: !!record,
      isValid: record?.isValid || false,
    });
  } catch (err) {
    next(err);
  }
};

module.exports = { validate, save, status };