import React from "react";
import ReactDOM from "react-dom/client";
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import { Provider } from "react-redux";

import { store } from "./app/store";
import App from "./App";
import Login from "./pages/Login";
import Register from "./pages/Register";
import ProtectedRoute from "./components/auth/ProtectedRoute";
import ForgotPassword from "./pages/ForgotPassword";

import "./index.css";

function MainRouter() {
  return (
    <Provider store={store}>
      <BrowserRouter>
        <Routes>
          {/* Public Routes */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />

          {/* Routes accessible to authenticated users */}
          <Route element={<ProtectedRoute />}>
            <Route path="/" element={<App />} />
            <Route path="/monitoring" element={<App />} />
            <Route path="/alerts" element={<App />} />
            <Route path="/weather" element={<App />} />
            <Route path="/community" element={<App />} />
            <Route path="/profile" element={<App />} />
          </Route>

          {/* Reports: Administrators and Emergency Responders */}
          <Route
            element={
              <ProtectedRoute
                allowedRoles={["Administrator", "Emergency Responder"]}
              />
            }
          >
            <Route path="/reports" element={<App />} />
          </Route>

          {/* Unknown Routes */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </Provider>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <MainRouter />
  </React.StrictMode>
);