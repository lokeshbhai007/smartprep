export const calcOverallScore = ({ keywordScore = 0, semanticScore = 0 }) =>
  Math.min(100, keywordScore + semanticScore);

export const scoreLabel = (score) => {
  if (score >= 85) return "Excellent";
  if (score >= 70) return "Good";
  if (score >= 55) return "Average";
  return "Needs Work";
};