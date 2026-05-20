import api from "./axios";

export const startInterview = (data) => api.post("/interview/start", data);
export const submitAnswer = (data) => api.post("/interview/answer", data);
export const getInterviewReport = (id) => api.get(`/interview/report/${id}`);
export const getInterviewHistory = () => api.get("/interview/history");