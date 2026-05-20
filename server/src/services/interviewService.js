const { runGeminiPrompt } = require("./geminiService");
const { v4: uuidv4 } = require("crypto");

/**
 * Generate interview questions from resume + config
 */
const generateQuestions = async (userId, resumeText, type, salaryBand, count = 7) => {
  const prompt = `
You are an expert technical interviewer. Generate ${count} interview questions based on the candidate's resume and job context.

Resume (excerpt):
${resumeText.slice(0, 2000)}

Interview Type: ${type}
Salary Band: ${salaryBand}

Rules:
- Questions must be relevant to the resume content and ${type} interview type
- For Technical: focus on skills, technologies, problem-solving
- For Behavioral: focus on STAR-method situations
- For HR: focus on culture, goals, motivation
- For Situational: focus on hypothetical scenarios
- For Mixed: blend all types

Return ONLY a valid JSON array (no markdown, no extra text):
[
  { "id": "q1", "text": "<question>", "type": "${type}" },
  ...
]
`;

  try {
    const raw = await runGeminiPrompt(userId, prompt);
    const clean = raw.replace(/```json|```/g, "").trim();
    const questions = JSON.parse(clean);
    return questions.map((q, i) => ({
      id: q.id || `q${i + 1}`,
      text: q.text,
      type: q.type || type,
    }));
  } catch (err) {
    console.error("Question generation error:", err.message);
    // Fallback questions
    return [
      { id: "q1", text: "Tell me about yourself and your background.", type },
      { id: "q2", text: "What is your biggest technical achievement?", type },
      { id: "q3", text: "Describe a challenging problem you solved.", type },
      { id: "q4", text: "How do you stay updated with technology trends?", type },
      { id: "q5", text: "Where do you see yourself in 5 years?", type },
    ];
  }
};

/**
 * Evaluate a candidate's answer
 */
const evaluateAnswer = async (userId, question, answer) => {
  const prompt = `
You are an expert interview evaluator. Evaluate this candidate's answer to the interview question.

Question: ${question}
Answer: ${answer}

Evaluate on 4 metrics (0-100 each):
1. Accuracy: Is the answer factually correct and relevant?
2. Fluency: Is it well-structured and coherent?
3. Confidence: Does it sound confident and assertive?
4. Completeness: Does it fully address the question?

Also provide a professionally rewritten version of the answer.

Return ONLY this JSON (no markdown):
{
  "evaluation": {
    "accuracy": <0-100>,
    "fluency": <0-100>,
    "confidence": <0-100>,
    "completeness": <0-100>
  },
  "rewrite": "<professional rewrite of the answer>"
}
`;

  try {
    const raw = await runGeminiPrompt(userId, prompt);
    const clean = raw.replace(/```json|```/g, "").trim();
    return JSON.parse(clean);
  } catch (err) {
    console.error("Answer evaluation error:", err.message);
    return {
      evaluation: { accuracy: 65, fluency: 65, confidence: 65, completeness: 65 },
      rewrite: answer,
    };
  }
};

module.exports = { generateQuestions, evaluateAnswer };