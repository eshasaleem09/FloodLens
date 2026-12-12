import { useState } from "react";
import { Link } from "react-router-dom";
import { Mail, ArrowLeft, ShieldCheck, Lock } from "lucide-react";
import "./ForgotPassword.css";

function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("");
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setMessage("");
    setSuccess(false);

    if (newPassword.length < 8) {
      setMessage("Password must contain at least 8 characters.");
      return;
    }

    if (newPassword !== confirmPassword) {
      setMessage("Passwords do not match.");
      return;
    }

    // Get registered users
    const registeredUsers =
      JSON.parse(localStorage.getItem("floodlens_users")) || [];

    // Find account using email
    const userIndex = registeredUsers.findIndex(
      (user) => user.email.toLowerCase() === email.trim().toLowerCase()
    );

    if (userIndex === -1) {
      setMessage("No account found with this email address.");
      return;
    }

    // Update password
    registeredUsers[userIndex].password = newPassword;

    // Save updated users
    localStorage.setItem(
      "floodlens_users",
      JSON.stringify(registeredUsers)
    );

    setSuccess(true);
    setMessage("Password reset successfully! You can now sign in.");

    setEmail("");
    setNewPassword("");
    setConfirmPassword("");
  };

  return (
    <div className="forgot-page">
      <div className="forgot-card">
        <div className="forgot-icon">
          <ShieldCheck size={30} />
        </div>

        <h1>Forgot Password?</h1>

        <p>
          Enter your registered email address and choose a new password.
        </p>

        <form onSubmit={handleSubmit}>
          <label>Email Address</label>

          <div className="forgot-input">
            <Mail size={18} />
            <input
              type="email"
              placeholder="Enter your registered email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <label>New Password</label>

          <div className="forgot-input">
            <Lock size={18} />
            <input
              type="password"
              placeholder="Minimum 8 characters"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              minLength={8}
              required
            />
          </div>

          <label>Confirm New Password</label>

          <div className="forgot-input">
            <Lock size={18} />
            <input
              type="password"
              placeholder="Confirm new password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
            />
          </div>

          <button type="submit">Reset Password</button>
        </form>

        {message && (
          <div className="forgot-message">
            {message}
          </div>
        )}

        {success && (
          <Link to="/login" className="forgot-back">
            Go to Login
          </Link>
        )}

        {!success && (
          <Link to="/login" className="forgot-back">
            <ArrowLeft size={16} />
            Back to Login
          </Link>
        )}
      </div>
    </div>
  );
}

export default ForgotPassword;