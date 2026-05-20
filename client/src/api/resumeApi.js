import api from "./axios";

export const uploadResume = (formData, config = {}) =>
  api.post("/resume/upload", formData, {
    headers: { "Content-Type": "multipart/form-data" },
    ...config,
  });

export const getResumeHistory = () => api.get("/resume/history");
export const deleteResume = (id) => api.delete(`/resume/${id}`);