import { createSlice } from "@reduxjs/toolkit";
import { uploadResumeThunk, fetchResumeHistoryThunk } from "./resumeThunk";

const resumeSlice = createSlice({
  name: "resume",
  initialState: {
    current: null,
    history: [],
    uploading: false,
    loading: false,
    error: null,
    uploadProgress: 0,
  },
  reducers: {
    setUploadProgress: (s, a) => { s.uploadProgress = a.payload; },
    clearCurrent: (s) => { s.current = null; },
  },
  extraReducers: (builder) => {
    builder
      .addCase(uploadResumeThunk.pending, (s) => { s.uploading = true; s.error = null; })
      .addCase(uploadResumeThunk.fulfilled, (s, a) => { s.uploading = false; s.current = a.payload; })
      .addCase(uploadResumeThunk.rejected, (s, a) => { s.uploading = false; s.error = a.payload; })
      .addCase(fetchResumeHistoryThunk.pending, (s) => { s.loading = true; })
      .addCase(fetchResumeHistoryThunk.fulfilled, (s, a) => { s.loading = false; s.history = a.payload; })
      .addCase(fetchResumeHistoryThunk.rejected, (s, a) => { s.loading = false; s.error = a.payload; });
  },
});

export const { setUploadProgress, clearCurrent } = resumeSlice.actions;
export default resumeSlice.reducer;