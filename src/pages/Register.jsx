import { useState } from "react";
import {
  Droplets,
  User,
  Mail,
  Lock,
  Eye,
  EyeOff,
} from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import "./Register.css";

function Register() {
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const [form, setForm] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
    role: "Community Member",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (form.password.length < 8) {
      alert("Password must contain at least 8 characters.");
      return;
    }

    if (form.password !== form.confirmPassword) {
      alert("Passwords do not match.");
      return;
    }

    // Get previously registered users
    const existingUsers =
      JSON.parse(localStorage.getItem("floodlens_users")) || [];

    // Check whether email is already registered
    const userExists = existingUsers.some(
      (user) => user.email.toLowerCase() === form.email.toLowerCase()
    );

    if (userExists) {
      alert("This email is already registered. Please sign in.");
      return;
    }

    // Create new user
    const newUser = {
      fullName: form.fullName,
      email: form.email,
      password: form.password,
      role: form.role,
    };

    // Save user in localStorage
    existingUsers.push(newUser);
    localStorage.setItem("floodlens_users", JSON.stringify(existingUsers));

    alert("Account created successfully! Please sign in.");
    navigate("/login");
  };

  return (
    <div className="register-page">
      <div className="register-brand">
        <div className="register-logo">
          <Droplets size={29} />
        </div>
        <h1>FloodLens</h1>
        <p>SMART FLOOD MONITORING</p>
      </div>

      <div className="register-card">
        <h2>Create an account</h2>
        <p className="register-subtitle">
          Join FloodLens to stay informed and help protect communities.
        </p>

        <form onSubmit={handleSubmit}>
          <label>Full Name</label>
          <div className="register-input">
            <User size={18} />
            <input
              type="text"
              name="fullName"
              placeholder="Enter your full name"
              value={form.fullName}
              onChange={handleChange}
              required
            />
          </div>

          <label>Email Address</label>
          <div className="register-input">
            <Mail size={18} />
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              value={form.email}
              onChange={handleChange}
              required
            />
          </div>

          <label>Account Type</label>
          <select
            name="role"
            value={form.role}
            onChange={handleChange}
            className="register-select"
          >
            <option>Community Member</option>
            <option>Emergency Responder</option>
            <option>Administrator</option>
          </select>

          <label>Password</label>
          <div className="register-input">
            <Lock size={18} />
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              placeholder="Minimum 8 characters"
              value={form.password}
              onChange={handleChange}
              minLength={8}
              required
            />
            <button
              type="button"
              className="register-toggle"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>

          <label>Confirm Password</label>
          <div className="register-input">
            <Lock size={18} />
            <input
              type="password"
              name="confirmPassword"
              placeholder="Confirm your password"
              value={form.confirmPassword}
              onChange={handleChange}
              required
            />
          </div>

          <button type="submit" className="register-submit">
            Create Account
          </button>
        </form>

        <p className="register-footer">
          Already have an account? <Link to="/login">Sign in</Link>
        </p>
      </div>

      <p className="register-copyright">
        © 2026 FloodLens. Smart monitoring for safer communities.
      </p>
    </div>
  );
}

export default Register;