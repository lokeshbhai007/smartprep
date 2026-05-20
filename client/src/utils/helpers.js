export const formatDate = (iso) =>
  new Date(iso).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });

export const getScoreColor = (score) => {
  if (score >= 80) return "text-emerald-500";
  if (score >= 60) return "text-yellow-500";
  return "text-red-500";
};

export const getScoreBg = (score) => {
  if (score >= 80) return "bg-emerald-500";
  if (score >= 60) return "bg-yellow-500";
  return "bg-red-500";
};

export const truncate = (str, n = 60) => str?.length > n ? str.slice(0, n) + "..." : str;

export const bytesToMB = (bytes) => (bytes / 1024 / 1024).toFixed(2);