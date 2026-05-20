const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const geminiKeySchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true,
    },
    encryptedKey: { type: String, required: true },
    isValid: { type: Boolean, default: false },
  },
  { timestamps: true }
);

module.exports = mongoose.model("GeminiKey", geminiKeySchema);