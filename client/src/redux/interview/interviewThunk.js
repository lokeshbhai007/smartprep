import { createAsyncThunk } from "@reduxjs/toolkit";
import { startInterview, submitAnswer, getInterviewReport, getInterviewHistory } from "../../api/interviewApi";

export const startInterviewThunk = createAsyncThunk("interview/start", async (data, { rejectWithValue }) => {
  try { const res = await startInterview(data); return res.data; }
  catch (err) { return rejectWithValue(err.response?.data?.message); }
});

export const submitAnswerThunk = createAsyncThunk("interview/answer", async (data, { rejectWithValue }) => {
  try { const res = await submitAnswer(data); return res.data; }
  catch (err) { return rejectWithValue(err.response?.data?.message); }
});

export const fetchReportThunk = createAsyncThunk("interview/report", async (id, { rejectWithValue }) => {
  try { const res = await getInterviewReport(id); return res.data; }
  catch (err) { return rejectWithValue(err.response?.data?.message); }
});

export const fetchHistoryThunk = createAsyncThunk("interview/history", async (_, { rejectWithValue }) => {
  try { const res = await getInterviewHistory(); return res.data.interviews; }
  catch (err) { return rejectWithValue(err.response?.data?.message); }
});