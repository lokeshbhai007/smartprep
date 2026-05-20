const InterviewSession = require("../models/InterviewSession");
const Resume = require("../models/Resume");
const {
  generateQuestions,
  evaluateAnswer,
} = require("../services/interviewService");
const { averageEvaluation } = require("../utils/scoreCalculator");

// POST /api/interview/start
const startInterview = async (req, res, next) => {
  try {
    const { resumeId, type, salaryBand } = req.body;

    if (!resumeId || !type || !salaryBand) {
      return res.status(400).json({
        message: "resumeId, type, and salaryBand are required.",
      });
    }

    const resume = await Resume.findOne({
      _id: resumeId,
      userId: req.user._id,
    });

    if (!resume) {
      return res.status(404).json({
        message: "Resume not found.",
      });
    }

    let questions = await generateQuestions(
      req.user._id,
      resume.parsedText,
      type,
      salaryBand,
    );

    console.log("Questions type:", typeof questions);
    console.log(questions);

    // Fix Gemini string response
    if (typeof questions === "string") {
      questions = JSON.parse(questions);
    }

    console.log(InterviewSession.schema.path("questions"));

    const session = await InterviewSession.create({
      userId: req.user._id,
      resumeId,
      type,
      salaryBand,
      questions,
      currentQuestionIndex: 0,
    });

    res.status(201).json({
      sessionId: session._id,
      question: questions[0],
      totalQuestions: questions.length,
    });
  } catch (err) {
    next(err);
  }
};

// POST /api/interview/answer
const submitAnswer = async (req, res, next) => {
  try {
    const { sessionId, answer } = req.body;

    if (!sessionId || !answer) {
      return res
        .status(400)
        .json({ message: "sessionId and answer are required." });
    }

    const session = await InterviewSession.findOne({
      _id: sessionId,
      userId: req.user._id,
    });
    if (!session)
      return res.status(404).json({ message: "Session not found." });
    if (session.isCompleted)
      return res.status(400).json({ message: "Session already completed." });

    const currentQuestion = session.questions[session.currentQuestionIndex];
    if (!currentQuestion)
      return res.status(400).json({ message: "No current question." });

    // Evaluate answer with Gemini
    const { evaluation, rewrite } = await evaluateAnswer(
      req.user._id,
      currentQuestion.text,
      answer,
    );
    const score = averageEvaluation(evaluation);

    // Push answer
    session.answers.push({
      questionId: currentQuestion.id,
      question: currentQuestion.text,
      answer,
      evaluation,
      rewrite,
      score,
    });

    // Advance or complete
    session.currentQuestionIndex += 1;
    const isLast = session.currentQuestionIndex >= session.questions.length;
    if (isLast) {
      session.isCompleted = true;
      session.score = Math.round(
        session.answers.reduce((acc, a) => acc + a.score, 0) /
          session.answers.length,
      );
    }

    await session.save();

    const nextQuestion = !isLast
      ? session.questions[session.currentQuestionIndex]
      : null;

    res.json({
      evaluation,
      rewrite,
      score,
      nextQuestion,
      isCompleted: isLast,
      questionNumber: session.currentQuestionIndex,
      totalQuestions: session.questions.length,
    });
  } catch (err) {
    next(err);
  }
};

// GET /api/interview/report/:id
const getReport = async (req, res, next) => {
  try {
    const session = await InterviewSession.findOne({
      _id: req.params.id,
      userId: req.user._id,
    });
    if (!session)
      return res.status(404).json({ message: "Session not found." });
    res.json({ session });
  } catch (err) {
    next(err);
  }
};

// GET /api/interview/history
const getHistory = async (req, res, next) => {
  try {
    const interviews = await InterviewSession.find({ userId: req.user._id })
      .sort({ createdAt: -1 })
      .select("type salaryBand score isCompleted createdAt questions");
    res.json({ interviews });
  } catch (err) {
    next(err);
  }
};

module.exports = { startInterview, submitAnswer, getReport, getHistory };
