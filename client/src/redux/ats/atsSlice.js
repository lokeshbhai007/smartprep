import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { analyzeATS } from "../../api/atsApi";

export const analyzeATSThunk = createAsyncThunk("ats/analyze", async (data, { rejectWithValue }) => {
  try { const res = await analyzeATS(data); return res.data; }
  catch (err) { return rejectWithValue(err.response?.data?.message || "Analysis failed"); }
});

const atsSlice = createSlice({
  name: "ats",
  initialState: { result: null, loading: false, error: null },
  reducers: { clearResult: (s) => { s.result = null; } },
  extraReducers: (b) => {
    b.addCase(analyzeATSThunk.pending, (s) => { s.loading = true; s.error = null; })
     .addCase(analyzeATSThunk.fulfilled, (s, a) => { s.loading = false; s.result = a.payload; })
     .addCase(analyzeATSThunk.rejected, (s, a) => { s.loading = false; s.error = a.payload; });
  },
});

export const { clearResult } = atsSlice.actions;
export default atsSlice.reducer;