import { createSlice } from "@reduxjs/toolkit";
import { loginThunk, registerThunk, logoutThunk, fetchProfileThunk } from "./authThunk";

const authSlice = createSlice({
  name: "auth",
  initialState: {
    user: null,
    loading: false,
    error: null,
    isAuthenticated: false,
    initialized: false,   // ← NEW: has the app checked auth yet?
  },
  reducers: {
    clearError: (state) => { state.error = null; },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginThunk.pending,    (s) => { s.loading = true;  s.error = null; })
      .addCase(loginThunk.fulfilled,  (s, a) => { s.loading = false; s.user = a.payload; s.isAuthenticated = true; })
      .addCase(loginThunk.rejected,   (s, a) => { s.loading = false; s.error = a.payload; })

      .addCase(registerThunk.pending,   (s) => { s.loading = true;  s.error = null; })
      .addCase(registerThunk.fulfilled, (s, a) => { s.loading = false; s.user = a.payload; s.isAuthenticated = true; })
      .addCase(registerThunk.rejected,  (s, a) => { s.loading = false; s.error = a.payload; })

      .addCase(logoutThunk.fulfilled, (s) => { s.user = null; s.isAuthenticated = false; s.initialized = true; })

      // ↓ These three are the critical fix
      .addCase(fetchProfileThunk.pending,   (s) => { s.loading = true; })
      .addCase(fetchProfileThunk.fulfilled, (s, a) => {
        s.loading = false;
        s.user = a.payload;
        s.isAuthenticated = true;
        s.initialized = true;  // check done, user is logged in
      })
      .addCase(fetchProfileThunk.rejected,  (s) => {
        s.loading = false;
        s.isAuthenticated = false;
        s.initialized = true;  // check done, user is NOT logged in
      });
  },
});

export const { clearError } = authSlice.actions;
export default authSlice.reducer;