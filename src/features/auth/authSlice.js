import { createSlice } from "@reduxjs/toolkit";

const savedUser = localStorage.getItem("floodlens_user");
const savedToken = localStorage.getItem("floodlens_token");

let parsedUser = null;

try {
  parsedUser = savedUser ? JSON.parse(savedUser) : null;
} catch {
  localStorage.removeItem("floodlens_user");
  localStorage.removeItem("floodlens_token");
}

const hasSession = !!(parsedUser && savedToken);

const initialState = {
  user: parsedUser,
  token: savedToken,
  isAuthenticated: hasSession,
  isCheckingAuth: hasSession,
  loading: false,
  error: null,
};

const normalizeUser = (user) => ({
  ...user,
  // Backend uses Admin; frontend displays Administrator.
  role: user.role === "Admin" ? "Administrator" : user.role,
});

const authSlice = createSlice({
  name: "auth",
  initialState,

  reducers: {
    loginSuccess: (state, action) => {
      state.user = normalizeUser(action.payload.user);
      state.token = action.payload.token;
      state.isAuthenticated = true;
      state.isCheckingAuth = false;
      state.error = null;

      localStorage.setItem(
        "floodlens_user",
        JSON.stringify(state.user)
      );

      localStorage.setItem("floodlens_token", action.payload.token);
    },

    updateProfile: (state, action) => {
      state.user = action.payload;

      localStorage.setItem(
        "floodlens_user",
        JSON.stringify(action.payload)
      );
    },

    authCheckComplete: (state) => {
      state.isCheckingAuth = false;
    },

    logout: (state) => {
      state.user = null;
      state.token = null;
      state.isAuthenticated = false;
      state.isCheckingAuth = false;
      state.error = null;

      localStorage.removeItem("floodlens_user");
      localStorage.removeItem("floodlens_token");
    },

    setAuthError: (state, action) => {
      state.error = action.payload;
    },

    clearAuthError: (state) => {
      state.error = null;
    },
  },
});

export const {
  loginSuccess,
  logout,
  setAuthError,
  clearAuthError,
  updateProfile,
  authCheckComplete,
} = authSlice.actions;

export default authSlice.reducer;