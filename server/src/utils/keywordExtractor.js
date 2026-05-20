// Tech skill keywords database
const TECH_SKILLS = [
  "javascript","typescript","python","java","c++","c#","go","rust","kotlin","swift",
  "react","angular","vue","next.js","nuxt","svelte","node.js","express","fastapi",
  "django","flask","spring","laravel","rails","nestjs",
  "mongodb","postgresql","mysql","redis","elasticsearch","cassandra","dynamodb",
  "aws","azure","gcp","docker","kubernetes","ci/cd","jenkins","github actions",
  "terraform","ansible","linux","nginx","apache",
  "machine learning","deep learning","tensorflow","pytorch","scikit-learn","pandas","numpy",
  "rest api","graphql","grpc","microservices","websocket","kafka","rabbitmq",
  "git","agile","scrum","jira","figma","postman","jest","mocha","cypress",
  "html","css","tailwind","sass","webpack","vite","babel",
  "sql","nosql","orm","prisma","sequelize","mongoose",
  "oauth","jwt","ssl","tls","security","authentication",
];

const SOFT_SKILLS = [
  "communication","leadership","teamwork","problem solving","critical thinking",
  "time management","adaptability","creativity","attention to detail",
];

/**
 * Extract keywords from a text
 */
const extractKeywords = (text) => {
  if (!text) return [];
  const lower = text.toLowerCase();
  const found = new Set();
  [...TECH_SKILLS, ...SOFT_SKILLS].forEach((skill) => {
    if (lower.includes(skill)) found.add(skill);
  });
  return Array.from(found);
};

/**
 * Find keywords in JD but missing from resume
 */
const findMissingKeywords = (resumeText, jdText) => {
  const resumeKeywords = new Set(extractKeywords(resumeText));
  const jdKeywords = extractKeywords(jdText);
  return jdKeywords.filter((k) => !resumeKeywords.has(k));
};

/**
 * Calculate keyword score (out of 60)
 */
const calculateKeywordScore = (resumeText, jdText) => {
  const jdKeywords = extractKeywords(jdText);
  if (jdKeywords.length === 0) return 45; // default if no recognizable keywords

  const resumeKeywords = new Set(extractKeywords(resumeText));
  const matched = jdKeywords.filter((k) => resumeKeywords.has(k));
  const ratio = matched.length / jdKeywords.length;

  // Scale to 60
  return Math.round(ratio * 60);
};

/**
 * Detect strong/weak sections from resume text
 */
const detectSections = (resumeText) => {
  const lower = resumeText.toLowerCase();
  const sectionMap = {
    "Work Experience": ["experience", "work history", "employment"],
    "Education": ["education", "degree", "university", "college"],
    "Skills": ["skills", "technologies", "tech stack"],
    "Projects": ["projects", "portfolio", "built"],
    "Achievements": ["achievement", "award", "honor", "recognition"],
    "Summary": ["summary", "objective", "about me", "profile"],
    "Certifications": ["certification", "certificate", "certified"],
  };

  const strong = [];
  const weak = [];

  Object.entries(sectionMap).forEach(([section, keywords]) => {
    const found = keywords.some((k) => lower.includes(k));
    if (found) strong.push(section);
    else weak.push(section);
  });

  return { strong, weak };
};

module.exports = { extractKeywords, findMissingKeywords, calculateKeywordScore, detectSections };