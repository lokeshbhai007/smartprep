import { createAsyncThunk } from "@reduxjs/toolkit";
import { loginUser, registerUser, logoutUser, getProfile } from "../../api/authApi";

export const loginThunk = createAsyncThunk("auth/login", async (data, { rejectWithValue }) => {
  try {
    const res = await loginUser(data);
    return res.data.user;
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || "Login failed");
  }
});

export const registerThunk = createAsyncThunk("auth/register", async (data, { rejectWithValue }) => {
  try {
    const res = await registerUser(data);
    return res.data.user;
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || "Registration failed");
  }
});

export const logoutThunk = createAsyncThunk("auth/logout", async () => {
  await logoutUser();
});

export const fetchProfileThunk = createAsyncThunk("auth/fetchProfile", async (_, { rejectWithValue }) => {
  try {
    const res = await getProfile();
    return res.data.user;
  } catch (err) {
    return rejectWithValue(err.response?.data?.message);
  }
});