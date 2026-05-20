import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { generateResume } from "../../api/jdApi";

export const generateResumeThunk = createAsyncThunk("jd/generate", async (data, { rejectWithValue }) => {
  try { const res = await generateResume(data); return res.data; }
  catch (err) { return rejectWithValue(err.response?.data?.message); }
});

const jdSlice = createSlice({
  name: "jd",
  initialState: { result: null, loading: false, error: null },
  reducers: { clearResult: (s) => { s.result = null; } },
  extraReducers: (b) => {
    b.addCase(generateResumeThunk.pending, (s) => { s.loading = true; s.error = null; })
     .addCase(generateResumeThunk.fulfilled, (s, a) => { s.loading = false; s.result = a.payload; })
     .addCase(generateResumeThunk.rejected, (s, a) => { s.loading = false; s.error = a.payload; });
  },
});

export const { clearResult } = jdSlice.actions;
export default jdSlice.reducer;