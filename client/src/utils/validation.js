export const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
export const isStrongPassword = (pw) => pw.length >= 8;
export const isValidFile = (file, maxMB = 5) =>
  file && file.type === "application/pdf" && file.size <= maxMB * 1024 * 1024;