import { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate, Link } from "react-router-dom";
import {
  Droplets,
  Mail,
  Lock,
  Eye,
  EyeOff,
  ShieldCheck,
  Activity,
  ArrowRight,
  Waves,
} from "lucide-react";
import { loginSuccess } from "../features/auth/authSlice";
import api from "../services/api";
import "./Login.css";

function Login() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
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

    try {
      setLoading(true);

      const response = await api.post("/auth/login", {
        email: email.trim().toLowerCase(),
        password,
      });

      dispatch(
        loginSuccess({
          user: response.data.user,
          token: response.data.token,
        })
      );

      navigate("/");
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to login. Please check your connection."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      <section className="login-visual">
        <div className="visual-brand">
          <div className="visual-logo">
            <Droplets size={25} />
          </div>

          <span>FloodLens</span>
        </div>

        <div className="visual-content">
          <span className="visual-label">
            <Activity size={14} />
            SMART FLOOD MONITORING
          </span>

          <h1>
            Stay informed.
            <br />
            <span>Stay prepared.</span>
          </h1>

          <p>
            Bringing communities and emergency responders together
            through smarter flood monitoring and reporting.
          </p>

          <div className="visual-feature">
            <div className="feature-icon">
              <ShieldCheck size={21} />
            </div>

            <div>
              <strong>Community Protection</strong>
              <span>Better awareness. Safer communities.</span>
            </div>
          </div>
        </div>

        <div className="visual-decoration">
          <div className="visual-circle circle-one"></div>
          <div className="visual-circle circle-two"></div>
          <div className="visual-circle circle-three"></div>

          <Waves className="visual-waves" size={115} />
        </div>

        <div className="visual-bottom">
          <span>MONITOR</span>
          <span className="visual-dot"></span>
          <span>REPORT</span>
          <span className="visual-dot"></span>
          <span>PROTECT</span>
        </div>
      </section>

      <section className="login-form-section">
        <div className="login-form-wrapper">
          <div className="mobile-login-brand">
            <Droplets size={25} />
            <span>FloodLens</span>
          </div>

          <div className="login-heading">
            <span className="login-welcome">WELCOME BACK</span>
            <h2>Sign in to your account</h2>
            <p>
              Enter your details to access your FloodLens dashboard.
            </p>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="login-field">
              <label htmlFor="email">Email Address</label>

              <div className="login-input">
                <Mail size={18} />

                <input
                  id="email"
                  type="email"
                  placeholder="name@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="login-field">
              <label htmlFor="password">Password</label>

              <div className="login-input">
                <Lock size={18} />

                <input
                  id="password"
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
                  aria-label={
                    showPassword ? "Hide password" : "Show password"
                  }
                >
                  {showPassword ? (
                    <EyeOff size={18} />
                  ) : (
                    <Eye size={18} />
                  )}
                </button>
              </div>
            </div>

            {error && <p className="login-error">{error}</p>}

            <div className="forgot-password">
              <Link to="/forgot-password">Forgot password?</Link>
            </div>

            <button
              className="login-submit"
              type="submit"
              disabled={loading}
            >
              {loading ? "Signing In..." : "Sign In"}
              {!loading && <ArrowRight size={18} />}
            </button>
          </form>

          <div className="login-divider">
            <span></span>
            <span>NEW TO FLOODLENS?</span>
            <span></span>
          </div>

          <p className="login-footer">
            Don't have an account?{" "}
            <Link to="/register">Create account</Link>
          </p>

          <div className="login-security">
            <ShieldCheck size={16} />
            <span>Your account is protected with secure authentication.</span>
          </div>
        </div>

        <p className="login-copyright">
          © 2026 FloodLens. Smart monitoring for safer communities.
        </p>
      </section>
    </div>
  );
}

export default Login;