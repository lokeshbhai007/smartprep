import { useSelector, useDispatch } from "react-redux";

import {
  loginThunk,
  registerThunk,
  logoutThunk,
} from "../redux/auth/authThunk";

import { clearError } from "../redux/auth/authSlice";

export function useAuth() {
  const dispatch = useDispatch();

  const { user, loading, error, isAuthenticated } =
    useSelector((s) => s.auth);

  return {
    user,
    loading,
    error,
    isAuthenticated,

    login: (data) => dispatch(loginThunk(data)),
    register: (data) => dispatch(registerThunk(data)),
    logout: () => dispatch(logoutThunk()),
    clearError: () => dispatch(clearError()),
  };
}