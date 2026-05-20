import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../redux/auth/authSlice";
import resumeReducer from "../redux/resume/resumeSlice";
import interviewReducer from "../redux/interview/interviewSlice";
import atsReducer from "../redux/ats/atsSlice";
import jdReducer from "../redux/jd/jdSlice";
import geminiReducer from "../redux/apiKey/geminiSlice";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    resume: resumeReducer,
    interview: interviewReducer,
    ats: atsReducer,
    jd: jdReducer,
    gemini: geminiReducer,
  },
});