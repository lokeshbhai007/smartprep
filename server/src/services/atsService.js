const { runGeminiPrompt } = require("./geminiService");
const { calculateKeywordScore, findMissingKeywords, detectSections } = require("../utils/keywordExtractor");
const { calculateOverallScore } = require("../utils/scoreCalculator");

/**
 * Layer 1: Rule-based keyword + section analysis (60 marks)
 */
const layer1Analysis = (resumeText, jdText) => {
  const keywordScore = calculateKeywordScore(resumeText, jdText);
  const missingSkills = findMissingKeywords(resumeText, jdText);
  const { strong: strongSections, weak: weakSections } = detectSections(resumeText);
  return { keywordScore, missingSkills, strongSections, weakSections };
};

/**
 * Layer 2: Gemini semantic analysis (40 marks)
 */
const layer2Analysis = async (userId, resumeText, jdText, targetRole, salaryBand) => {
  const prompt = `
You are an expert ATS resume evaluator. Analyze the resume against the job description and return ONLY a valid JSON object.

Resume:
${resumeText.slice(0, 3000)}

Job Description:
${jdText.slice(0, 2000)}

Target Role: ${targetRole}
Salary Band: ${salaryBand}

Evaluate on these criteria (total 40 marks):
1. Relevance of experience to JD (0-15)
2. Quality of achievements & impact (0-15)
3. Overall professional quality (0-10)

Return ONLY this JSON (no markdown, no explanation):
{
  "semanticScore": <number 0-40>,
  "suggestions": [<string>, <string>, <string>]
}
`;

  try {
    const raw = await runGeminiPrompt(userId, prompt);
    // Strip markdown fences if present
    const clean = raw.replace(/```json|```/g, "").trim();
    const parsed = JSON.parse(clean);
    return {
      semanticScore: Math.min(40, Math.max(0, parsed.semanticScore || 20)),
      suggestions: parsed.suggestions || [],
    };
  } catch (err) {
    console.error("Gemini ATS layer2 error:", err.message);
    return { semanticScore: 20, suggestions: ["Tailor your experience bullets to match the JD keywords", "Quantify achievements with metrics", "Add a strong professional summary"] };
  }
};

/**
 * Full ATS analysis
 */
const analyzeResume = async (userId, resumeText, jdText, targetRole, salaryBand) => {
  const { keywordScore, missingSkills, strongSections, weakSections } = layer1Analysis(resumeText, jdText);
  const { semanticScore, suggestions } = await layer2Analysis(userId, resumeText, jdText, targetRole, salaryBand);

  const totalScore = calculateOverallScore({ keywordScore, semanticScore });

  return {
    totalScore,
    keywordScore,
    semanticScore,
    missingSkills,
    strongSections,
    weakSections,
    suggestions,
  };
};

module.exports = { analyzeResume };