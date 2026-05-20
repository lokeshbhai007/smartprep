import { createSlice } from "@reduxjs/toolkit";
import { startInterviewThunk, submitAnswerThunk, fetchReportThunk, fetchHistoryThunk } from "./interviewThunk";

const interviewSlice = createSlice({
  name: "interview",
  initialState: {
    session: null,
    currentQuestion: null,
    answers: [],
    report: null,
    history: [],
    loading: false,
    error: null,
  },
  reducers: {
    clearSession: (s) => { s.session = null; s.currentQuestion = null; s.answers = []; },
  },
  extraReducers: (builder) => {
    builder
      .addCase(startInterviewThunk.pending, (s) => { s.loading = true; })
      .addCase(startInterviewThunk.fulfilled, (s, a) => { s.loading = false; s.session = a.payload.sessionId; s.currentQuestion = a.payload.question; })
      .addCase(startInterviewThunk.rejected, (s, a) => { s.loading = false; s.error = a.payload; })
      .addCase(submitAnswerThunk.fulfilled, (s, a) => { s.answers.push(a.payload); s.currentQuestion = a.payload.nextQuestion || null; })
      .addCase(fetchReportThunk.fulfilled, (s, a) => { s.report = a.payload; })
      .addCase(fetchHistoryThunk.fulfilled, (s, a) => { s.history = a.payload; });
  },
});

export const { clearSession } = interviewSlice.actions;
export default interviewSlice.reducer;