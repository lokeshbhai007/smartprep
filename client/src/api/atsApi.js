import api from "./axios";

export const analyzeATS = (data) => api.post("/ats/analyze", data);
export const getATSHistory = () => api.get("/ats/history");