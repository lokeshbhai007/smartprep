const calculateOverallScore = ({ keywordScore, semanticScore }) => {
  return Math.min(100, Math.round((keywordScore || 0) + (semanticScore || 0)));
};

const averageEvaluation = (evaluation) => {
  const { accuracy = 0, fluency = 0, confidence = 0, completeness = 0 } = evaluation;
  return Math.round((accuracy + fluency + confidence + completeness) / 4);
};

module.exports = { calculateOverallScore, averageEvaluation };