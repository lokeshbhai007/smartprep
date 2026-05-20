import { createAsyncThunk } from "@reduxjs/toolkit";
import { uploadResume, getResumeHistory } from "../../api/resumeApi";
import { setUploadProgress } from "./resumeSlice";

export const uploadResumeThunk = createAsyncThunk("resume/upload", async (formData, { dispatch, rejectWithValue }) => {
  try {
    const res = await uploadResume(formData, {
      onUploadProgress: (e) => {
        const pct = Math.round((e.loaded * 100) / e.total);
        dispatch(setUploadProgress(pct));
      },
    });
    return res.data;
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || "Upload failed");
  }
});

export const fetchResumeHistoryThunk = createAsyncThunk("resume/history", async (_, { rejectWithValue }) => {
  try {
    const res = await getResumeHistory();
    return res.data.resumes;
  } catch (err) {
    return rejectWithValue(err.response?.data?.message);
  }
});