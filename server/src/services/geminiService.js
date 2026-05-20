const { getGeminiClient } = require("../config/gemini");
const GeminiKey = require("../models/GeminiKey");

/**
 * Get user's stored Gemini key
 */
const getUserGeminiKey = async (userId) => {
  const record = await GeminiKey.findOne({ userId });
  if (!record) throw new Error("No Gemini API key found. Please add your key in Settings.");
  return record.encryptedKey; // stored as plain for now (can add encryption layer)
};

/**
 * Run a Gemini prompt and return text response
 */
const runGeminiPrompt = async (userId, prompt) => {
  const apiKey = await getUserGeminiKey(userId);
  const model = getGeminiClient(apiKey);
  const result = await model.generateContent(prompt);
  return result.response.text();
};

/**
 * Validate a Gemini API key by making a test call
 */
const validateGeminiKey = async (apiKey) => {
  try {
    const model = getGeminiClient(apiKey);
    await model.generateContent("Say OK");
    return true;
  } catch {
    return false;
  }
};

module.exports = { runGeminiPrompt, validateGeminiKey, getUserGeminiKey };