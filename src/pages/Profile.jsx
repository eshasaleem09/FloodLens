import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { User, Mail, Shield, Bell, Lock, Save } from "lucide-react";
import { updateProfile } from "../features/auth/authSlice";
import "./Profile.css";

function Profile() {
  const dispatch = useDispatch();
  const user = useSelector((state) => state.auth.user);

  const [name, setName] = useState(user?.fullName || "");
  const [email, setEmail] = useState(user?.email || "");
  const [notifications, setNotifications] = useState(true);
  const [message, setMessage] = useState("");

  const handleSave = (e) => {
    e.preventDefault();

    if (!name.trim() || !email.trim()) {
      setMessage("Please fill in all fields.");
      return;
    }

    dispatch(
  updateProfile({
    ...user,
    fullName: name,
    email
  })
);
    setMessage("Profile updated successfully!");
  };

  return (
    <div className="profile-page">
      <div className="profile-heading">
        <h1>Profile & Settings</h1>
        <p>Manage your personal information and preferences.</p>
      </div>

      <div className="profile-layout">
        <div className="profile-card">
          <div className="profile-avatar">
            {name ? name.charAt(0).toUpperCase() : "U"}
          </div>
          <h2>{name || "User"}</h2>
          <p>{user?.role || "Community Member"}</p>
          <span className="profile-active">Active Account</span>
        </div>

        <form className="profile-form" onSubmit={handleSave}>
          <h2>Personal Information</h2>

          <label>Full Name</label>
          <div className="profile-input">
            <User size={18} />
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your full name"
            />
          </div>

          <label>Email Address</label>
          <div className="profile-input">
            <Mail size={18} />
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
            />
          </div>

          <label>Account Role</label>
          <div className="profile-input disabled-input">
            <Shield size={18} />
            <input value={user?.role || "Community Member"} disabled />
          </div>

          <button className="profile-save" type="submit">
            <Save size={17} />
            Save Changes
          </button>

          {message && <p className="profile-message">{message}</p>}
        </form>

        <div className="profile-preferences">
          <h2>Preferences</h2>

          <div className="preference-row">
            <div>
              <Bell size={19} />
              <div>
                <strong>Notifications</strong>
                <p>Receive flood alerts and updates.</p>
              </div>
            </div>

            <label className="toggle-switch">
              <input
                type="checkbox"
                checked={notifications}
                onChange={() => setNotifications(!notifications)}
              />
              <span></span>
            </label>
          </div>

          <div className="preference-row">
            <div>
              <Lock size={19} />
              <div>
                <strong>Account Security</strong>
                <p>Your account information is stored locally.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Profile;