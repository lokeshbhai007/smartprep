import api from "./axios";

export const generateResume = (data) => api.post("/jd/generate", data);