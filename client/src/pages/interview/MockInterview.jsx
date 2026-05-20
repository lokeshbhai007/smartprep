import { useState } from "react";
import { useInterview } from "../../hooks/useInterview";
import { useSelector } from "react-redux";
import QuestionCard from "../../components/interview/QuestionCard";
import VoiceRecorder from "../../components/interview/VoiceRecorder";
import TranscriptBox from "../../components/interview/TranscriptBox";
import AnswerEvaluation from "../../components/interview/AnswerEvaluation";
import ProfessionalRewrite from "../../components/interview/ProfessionalRewrite";
import InterviewControls from "../../components/interview/InterviewControls";
import SessionReport from "../../components/interview/SessionReport";
import { INTERVIEW_TYPES, SALARY_BANDS } from "../../utils/constants";
import { toast } from "react-toastify";

export default function MockInterview() {
  const {
    start,
    answer,
    clear,
    session,
    currentQuestion,
    answers,
    report,
    loading,
  } = useInterview();
  const { current: resume } = useSelector((s) => s.resume);
  const [config, setConfig] = useState({
    type: "Mixed",
    salaryBand: "6-10 LPA",
  });
  const [transcript, setTranscript] = useState("");
  const [currentEval, setCurrentEval] = useState(null);
  const [step, setStep] = useState("setup"); // setup | interview | report

  const handleStart = async () => {
    if (!resume?.resumeId) {
      toast.warn("Please upload a resume first.");
      return;
    }
    await start({ ...config, resumeId: resume.resumeId });
    setStep("interview");
  };

  const handleAnswer = async () => {
    if (!transcript) return;
    const res = await answer({
      sessionId: session,
      answer: transcript,
      questionId: currentQuestion?.id,
    });
    setCurrentEval(res.payload?.evaluation);
    setTranscript("");
  };

  const handleNext = () => {
    setCurrentEval(null);
    if (!currentQuestion) setStep("report");
  };

  if (step === "report")
    return (
      <div className="p-8 max-w-2xl">
        <SessionReport report={{ answers, type: config.type }} />
        <button
          onClick={() => {
            clear();
            setStep("setup");
          }}
          className="mt-6 px-4 py-2 rounded-lg bg-white/5 hover:bg-white/10 text-sm text-zinc-300"
        >
          New Session
        </button>
      </div>
    );

  if (step === "interview")
    return (
      <div className="p-8 max-w-2xl space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-xl font-bold text-white">
            {config.type} Interview
          </h1>
          <span className="text-xs text-zinc-500">
            {answers.length} answered
          </span>
        </div>
        {currentQuestion && (
          <QuestionCard
            question={currentQuestion.text}
            index={answers.length + 1}
            type={config.type}
          />
        )}
        <VoiceRecorder onResult={setTranscript} />
        {transcript && <TranscriptBox transcript={transcript} />}
        {transcript && (
          <button
            onClick={handleAnswer}
            disabled={loading}
            className="w-full py-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white text-sm font-medium"
          >
            {loading ? "Evaluating…" : "Submit Answer"}
          </button>
        )}
        {currentEval && <AnswerEvaluation evaluation={currentEval} />}
        {answers[answers.length - 1]?.rewrite && (
          <ProfessionalRewrite rewrite={answers[answers.length - 1].rewrite} />
        )}
        <InterviewControls
          onNext={handleNext}
          onSkip={handleNext}
          onEnd={() => setStep("report")}
          isLast={!currentQuestion}
        />
      </div>
    );

  return (
    <div className="p-8 max-w-lg space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Mock Interview</h1>
        <p className="text-zinc-500 text-sm mt-1">
          Configure and start your AI mock interview
        </p>
      </div>
      <div className="rounded-2xl border border-white/10 bg-white/5 p-6 space-y-5">
        <div>
          <label className="block text-sm text-zinc-400 mb-1.5">
            Interview Type
          </label>
          <select
            value={config.type}
            onChange={(e) => setConfig({ ...config, type: e.target.value })}
            className="w-full px-4 py-2.5 rounded-lg bg-[#0d0d14] border border-white/10 text-white focus:outline-none focus:border-violet-500 text-sm"
          >
            {INTERVIEW_TYPES.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-sm text-zinc-400 mb-1.5">
            Salary Band
          </label>
          <select
            value={config.salaryBand}
            onChange={(e) =>
              setConfig({ ...config, salaryBand: e.target.value })
            }
            className="w-full px-4 py-2.5 rounded-lg bg-[#0d0d14] border border-white/10 text-white focus:outline-none focus:border-violet-500 text-sm"
          >
            {SALARY_BANDS.map((b) => (
              <option key={b} value={b}>
                {b}
              </option>
            ))}
          </select>
        </div>
        <button
          onClick={handleStart}
          disabled={loading}
          className="w-full py-2.5 rounded-lg bg-violet-600 hover:bg-violet-500 disabled:opacity-50 text-white font-medium text-sm"
        >
          {loading ? "Starting…" : "Start Interview"}
        </button>
      </div>
    </div>
  );
}
