import api from "./axios";

export const validateGeminiKey = (data) => api.post("/gemini/validate", data);
export const saveGeminiKey = (data) => api.post("/gemini/save", data);
export const getGeminiStatus = () => api.get("/gemini/status");