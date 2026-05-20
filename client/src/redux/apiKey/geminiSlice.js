import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { validateGeminiKey, saveGeminiKey, getGeminiStatus } from "../../api/geminiApi";

export const validateKeyThunk = createAsyncThunk("gemini/validate", async (data, { rejectWithValue }) => {
  try { const res = await validateGeminiKey(data); return res.data; }
  catch (err) { return rejectWithValue(err.response?.data?.message); }
});

export const saveKeyThunk = createAsyncThunk("gemini/save", async (data, { rejectWithValue }) => {
  try { const res = await saveGeminiKey(data); return res.data; }
  catch (err) { return rejectWithValue(err.response?.data?.message); }
});

export const fetchKeyStatusThunk = createAsyncThunk("gemini/status", async (_, { rejectWithValue }) => {
  try { const res = await getGeminiStatus(); return res.data; }
  catch (err) { return rejectWithValue(err.response?.data?.message); }
});

const geminiSlice = createSlice({
  name: "gemini",
  initialState: { isValid: false, isSet: false, loading: false, error: null },
  reducers: {},
  extraReducers: (b) => {
    b.addCase(validateKeyThunk.fulfilled, (s, a) => { s.isValid = a.payload.valid; })
     .addCase(saveKeyThunk.fulfilled, (s) => { s.isSet = true; })
     .addCase(fetchKeyStatusThunk.fulfilled, (s, a) => { s.isSet = a.payload.isSet; s.isValid = a.payload.isValid; });
  },
});

export default geminiSlice.reducer;