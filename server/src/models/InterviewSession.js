const mongoose = require("mongoose");

const answerSchema = new mongoose.Schema({
  questionId: String,
  question: String,
  answer: String,
  evaluation: {
    accuracy: Number,
    fluency: Number,
    confidence: Number,
    completeness: Number,
  },
  rewrite: String,
  score: Number,
});

const questionSchema = new mongoose.Schema(
  {
    id: { type: String },
    text: { type: String },
    type: { type: String },
  },
  { _id: false },
);

const interviewSessionSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    resumeId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Resume",
      required: true,
    },

    type: {
      type: String,
      enum: [
        "Technical",
        "Behavioral",
        "HR",
        "Situational",
        "Mixed",
      ],
      default: "Mixed",
    },

    salaryBand: {
      type: String,
      required: true,
    },

    questions: [questionSchema],

    answers: [answerSchema],

    currentQuestionIndex: {
      type: Number,
      default: 0,
    },

    isCompleted: {
      type: Boolean,
      default: false,
    },

    score: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true },
);

module.exports =
  mongoose.models.InterviewSession ||
  mongoose.model("InterviewSession", interviewSessionSchema);
