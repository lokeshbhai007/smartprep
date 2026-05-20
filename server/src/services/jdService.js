const { runGeminiPrompt } = require("./geminiService");

/**
 * Generate a tailored LaTeX resume from resume text + JD
 */
const generateTailoredResume = async (userId, resumeText, jd) => {
  const prompt = `
You are an expert resume writer and LaTeX specialist. Create a tailored LaTeX resume based on the candidate's existing resume content, optimized for the given job description.

Original Resume Content:
${resumeText.slice(0, 3000)}

Job Description:
${jd.slice(0, 2000)}

Tasks:
1. Reorder and rewrite bullets to highlight the most relevant experience first
2. Add JD-matching keywords naturally
3. Improve bullet points with stronger action verbs and metrics
4. Identify skills/experiences missing from the resume that the JD requires

Return ONLY this JSON (no extra text):
{
  "latexCode": "<complete LaTeX document as a string>",
  "gaps": ["<gap 1>", "<gap 2>", "<gap 3>"]
}

The LaTeX document must:
- Use article documentclass
- Have sections: Summary, Experience, Skills, Education, Projects
- Be clean and ATS-friendly
- Use \\textbf for emphasis, \\begin{itemize} for bullets
`;

  try {
    const raw = await runGeminiPrompt(userId, prompt);
    const clean = raw.replace(/```json|```/g, "").trim();
    const parsed = JSON.parse(clean);
    return {
      latexCode: parsed.latexCode || getDefaultLatex(resumeText),
      gaps: parsed.gaps || [],
    };
  } catch (err) {
    console.error("JD generation error:", err.message);
    return {
      latexCode: getDefaultLatex(resumeText),
      gaps: ["Could not perform gap analysis. Please try again."],
    };
  }
};

const getDefaultLatex = (text) => `\\documentclass{article}
\\usepackage[margin=1in]{geometry}
\\usepackage{enumitem}
\\begin{document}
\\begin{center}
{\\LARGE \\textbf{Resume}}
\\end{center}
\\section*{Content}
${text.slice(0, 500)}
\\end{document}`;

module.exports = { generateTailoredResume };