import { createSlice } from "@reduxjs/toolkit";

const savedUser = localStorage.getItem("floodlens_user");

const initialState = {
  user: savedUser ? JSON.parse(savedUser) : null,
  isAuthenticated: !!savedUser,
  loading: false,
  error: null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    loginSuccess: (state, action) => {
      state.user = action.payload;
      state.isAuthenticated = true;
      state.error = null;

      localStorage.setItem(
        "floodlens_user",
        JSON.stringify(action.payload)
      );
    },
    updateProfile: (state, action) => {
  state.user = action.payload;

  localStorage.setItem(
    "floodlens_user",
    JSON.stringify(action.payload)
  );
},

    logout: (state) => {
      state.user = null;
      state.isAuthenticated = false;

      localStorage.removeItem("floodlens_user");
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
} = authSlice.actions;

export default authSlice.reducer;