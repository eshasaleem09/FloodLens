/* eslint-disable react-refresh/only-export-components */
import React, { useEffect } from "react";
import ReactDOM from "react-dom/client";

import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import { Provider, useDispatch } from "react-redux";

import { store } from "./app/store";
import App from "./App";

import Login from "./pages/Login";
import Register from "./pages/Register";
import ForgotPassword from "./pages/ForgotPassword";

import ProtectedRoute from "./components/auth/ProtectedRoute";

import {
  loginSuccess,
  logout,
  authCheckComplete,
} from "./features/auth/authSlice";

import api from "./services/api";

import "./index.css";

function AuthInitializer({ children }) {
  const dispatch = useDispatch();

  useEffect(() => {
    const verifySession = async () => {
      const token = localStorage.getItem("floodlens_token");

      if (!token) {
        dispatch(authCheckComplete());
        return;
      }

      try {
        const response = await api.get("/auth/me");

        dispatch(
          loginSuccess({
            user: response.data.user,
            token,
          })
        );
      } catch (error) {
        if (error.response?.status === 401 ||
            error.response?.status === 403) {
          dispatch(logout());
        } else {
          // Keep the saved session if the server is temporarily unavailable.
          dispatch(authCheckComplete());
        }
      }
    };

    verifySession();
  }, [dispatch]);

  return children;
}

function MainRouter() {
  return (
    <Provider store={store}>
      <BrowserRouter>
        <AuthInitializer>
          <Routes>
            {/* Public Routes */}
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/forgot-password" element={<ForgotPassword />} />

           {/* Authenticated Routes */}
<Route element={<ProtectedRoute />}>
  <Route path="/" element={<App />} />
  <Route path="/monitoring" element={<App />} />
  <Route path="/alerts" element={<App />} />
  <Route path="/weather" element={<App />} />
  <Route path="/community" element={<App />} />
  <Route path="/profile" element={<App />} />
  <Route path="/reports" element={<App />} />
</Route>
{/* Administrator Only Routes */}
<Route element={<ProtectedRoute allowedRoles={["Administrator"]} />}>
  <Route path="/users" element={<App />} />
</Route>
            {/* Unknown Routes */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </AuthInitializer>
      </BrowserRouter>
    </Provider>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <MainRouter />
  </React.StrictMode>
);
