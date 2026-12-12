import { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate, Link } from "react-router-dom";
import { Droplets, Mail, Lock, Eye, EyeOff } from "lucide-react";
import { loginSuccess } from "../features/auth/authSlice";
import "./Login.css";

function Login() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (!email || !password) {
      setError("Please enter your email and password.");
      return;
    }

    if (password.length < 8) {
      setError("Password must contain at least 8 characters.");
      return;
    }

    // Get registered users from localStorage
    const registeredUsers =
      JSON.parse(localStorage.getItem("floodlens_users")) || [];

    // Find user by email and password
    const user = registeredUsers.find(
      (registeredUser) =>
        registeredUser.email.toLowerCase() === email.trim().toLowerCase() &&
        registeredUser.password === password
    );

    if (!user) {
      setError("Invalid email or password. Please register first.");
      return;
    }

    // Prepare user information without password
    const loggedInUser = {
      fullName: user.fullName,
      email: user.email,
      role: user.role,
    };

    // Save login information in Redux and localStorage
    dispatch(loginSuccess(loggedInUser));

    // Navigate to dashboard
    navigate("/");
  };

  return (
    <div className="login-page">
      <div className="login-brand">
        <div className="login-logo">
          <Droplets size={30} />
        </div>
        <h1>FloodLens</h1>
        <p>SMART FLOOD MONITORING</p>
      </div>

      <div className="login-card">
        <h2>Welcome back</h2>
        <p className="login-subtitle">
          Sign in to access your monitoring dashboard.
        </p>

        <form onSubmit={handleSubmit}>
          <label>Email Address</label>

          <div className="login-input">
            <Mail size={18} />
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <label>Password</label>

          <div className="login-input">
            <Lock size={18} />
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              minLength={8}
              required
            />

            <button
              type="button"
              className="password-toggle"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>

          {error && <p className="login-error">{error}</p>}

          <div className="forgot-password">
            <Link to="/forgot-password">Forgot password?</Link>
          </div>

          <button className="login-submit" type="submit">
            Sign In
          </button>
        </form>

        <p className="login-footer">
          Don't have an account? <Link to="/register">Create account</Link>
        </p>
      </div>

      <p className="login-copyright">
        © 2026 FloodLens. Smart monitoring for safer communities.
      </p>
    </div>
  );
}

export default Login;