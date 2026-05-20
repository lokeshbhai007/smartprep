export const resumeUploadSchema = {
  resumeFile: {
    required: "Please upload a PDF resume",
    validate: (file) =>
      (file && file.type === "application/pdf") || "Only PDF files are accepted",
  },
};