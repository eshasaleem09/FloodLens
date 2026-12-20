
import { useDispatch, useSelector } from "react-redux";
import { useEffect, useState } from "react";
import api from "./services/api";
import { useNavigate, Link, NavLink, useLocation } from "react-router-dom";
import {
  LogOut,
  LayoutDashboard,
  Map,
  MapPin,
  AlertTriangle,
  CloudRain,
  Users,
  FileText,
  Settings,
  Bell,
  Search,
  Droplets,
  ArrowUpRight,
} from "lucide-react";

import { logout } from "./features/auth/authSlice";

import LiveMonitoring from "./pages/LiveMonitoring";
import FloodAlerts from "./pages/FloodAlerts";
import WeatherUpdates from "./pages/WeatherUpdates";
import CommunityReports from "./pages/CommunityReports";
import ReportsHistory from "./pages/ReportsHistory";
import Profile from "./pages/Profile";
import UsersManagement from "./pages/UsersManagement";
import "./App.css";

function App() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  const user = useSelector((state) => state.auth.user);
  const [reportCount, setReportCount] = useState(0);
const [reportsLoading, setReportsLoading] = useState(true);

useEffect(() => {
  const fetchReportCount = async () => {
    try {
      const response = await api.get("/reports");
      setReportCount(response.data.count ?? response.data.reports?.length ?? 0);
    } catch (error) {
      console.error("Dashboard report count error:", error);
    } finally {
      setReportsLoading(false);
    }
  };

  fetchReportCount();
}, []);

  const userName = user?.fullName || "User";
  const currentHour = new Date().getHours();

const greeting =
  currentHour < 12
    ? "Good morning!"
    : currentHour < 17
    ? "Good afternoon!"
    : "Good evening!";
  const userRole = user?.role || "Community Member";
const isAdmin = userRole === "Administrator";
  const userInitials = userName
    .split(" ")
    .map((name) => name[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const canViewReports = true;

  const handleLogout = () => {
  const confirmLogout = window.confirm(
    "Are you sure you want to log out?"
  );

  if (confirmLogout) {
    dispatch(logout());
    navigate("/login");
  }
};

  return (
    <div className="app">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="logo">
          <div className="logo-icon">
            <Droplets size={25} />
          </div>

          <div>
            <h2>FloodLens</h2>
            <span>SMART FLOOD MONITORING</span>
          </div>
        </div>

        <p className="nav-label">MAIN MENU</p>

        <nav>
  <NavLink to="/" end>
    <LayoutDashboard size={19} /> Dashboard
  </NavLink>

  <NavLink to="/monitoring">
    <Map size={19} /> Live Monitoring
  </NavLink>

  <NavLink to="/alerts">
    <AlertTriangle size={19} /> Flood Alerts
  </NavLink>

  <NavLink to="/weather">
    <CloudRain size={19} /> Weather Updates
  </NavLink>

  <NavLink to="/community">
    <Users size={19} /> Community Reports
  </NavLink>

  {canViewReports && (
    <NavLink to="/reports">
      <FileText size={19} /> Reports & History
    </NavLink>
  )}
  {isAdmin && (
  <NavLink to="/users">
    <Users size={19} /> User Management
  </NavLink>
)}
</nav>

        <div className="sidebar-bottom">
          <NavLink to="/profile">
  <Settings size={19} />
  Profile & Settings
</NavLink>

          <div className="profile">
            <button
  className="avatar"
  onClick={() => navigate("/profile")}
  aria-label="Open profile settings"
  title="Profile & Settings"
>
  {userInitials}
</button>

            <div>
              <strong>{userName}</strong>
              <span>{userRole}</span>
            </div>
          </div>

          <button
            className="logout-button"
            onClick={handleLogout}
          >
            <LogOut size={18} />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="main">
        {/* Topbar */}
        <header className="topbar">
          <div className="welcome">
            <h2>
  {location.pathname === "/monitoring"
    ? "Live Monitoring"
    : location.pathname === "/alerts"
    ? "Flood Alerts"
    : location.pathname === "/weather"
    ? "Weather Updates"
    : location.pathname === "/community"
    ? "Community Reports"
    : location.pathname === "/reports"
    ? "Reports & History"
    : location.pathname === "/profile"
? "Profile & Settings"
: location.pathname === "/users"
? "User Management"
: "Dashboard Overview"}
</h2>s

            <p>
              Monitor flood conditions and community safety.
            </p>
          </div>

          <div className="top-actions">
            <button
  className="icon-btn"
  onClick={() => navigate("/alerts")}
  aria-label="Search flood alerts"
  title="Search flood alerts"
>
  <Search size={19} />
</button>
            <button
  className="icon-btn notification"
  onClick={() => navigate("/alerts")}
  aria-label="View flood notifications"
  title="View flood alerts"
>
  <Bell size={19} />
  <i></i>
</button>

            <button
  className="avatar"
  onClick={() => navigate("/profile")}
  aria-label="Open profile settings"
  title="Profile & Settings"
>
  {userInitials}
</button>
          </div>
        </header>

        {/* Page Content */}
        <section className="page-content">
          {location.pathname === "/monitoring" ? (
            <LiveMonitoring />
          ) : location.pathname === "/alerts" ? (
            <FloodAlerts />
          ) : location.pathname === "/weather" ? (
            <WeatherUpdates />
          ) : location.pathname === "/community" ? (
            <CommunityReports />
          ) : location.pathname === "/reports" ? (
            <ReportsHistory />
          ) : location.pathname === "/profile" ? (
  <Profile />
) : location.pathname === "/users" ? (
  <UsersManagement />
) : (
            <>
              {/* Dashboard Heading */}
              <div className="heading-row">
                <div>
                  <h1>
  {greeting} {userName.split(" ")[0]}
</h1>
                  <p>
                    Here is what's happening across your monitored areas.
                  </p>
                </div>

                <button className="date-btn">
  {new Date().toLocaleDateString("en-PK", {
    day: "numeric",
    month: "long",
    year: "numeric",
  })}
</button>
              </div>

              {/* Dashboard Statistics */}
              <div className="stats-grid">
                <div
                  className="stat-card clickable-card"
                  onClick={() => navigate("/alerts")}
                >
                  <div className="stat-icon">
                    <AlertTriangle size={22} />
                  </div>

                  <div>
                    <p>Active Flood Alerts</p>
                    <h2>08</h2>
                  </div>
                </div>

                <div
                  className="stat-card clickable-card"
                  onClick={() => navigate("/monitoring")}
                >
                  <div className="stat-icon">
                    <MapPin size={22} />
                  </div>

                  <div>
                    <p>Monitored Locations</p>
                    <h2>24</h2>
                  </div>
                </div>

                <div
                  className="stat-card clickable-card"
                  onClick={() => navigate("/weather")}
                >
                  <div className="stat-icon">
                    <CloudRain size={22} />
                  </div>

                  <div>
                    <p>Rainfall Today</p>
                    <h2>42 mm</h2>
                  </div>
                </div>

                <div
                  className="stat-card clickable-card"
                  onClick={() => navigate("/community")}
                >
                  <div className="stat-icon">
                    <Users size={22} />
                  </div>

                  <div>
                    <p>Community Reports</p>
<h2>{reportsLoading ? "..." : reportCount}</h2>
                  </div>
                </div>
              </div>

              {/* Dashboard Panels */}
              <div className="content-grid">
                {/* Flood Monitoring Map */}
                <section className="panel map-panel">
                  <div className="panel-heading">
                    <div>
                      <h3>Flood Monitoring Map</h3>
                      <p>
                        Overview of monitored flood-prone areas
                      </p>
                    </div>

                    <button
                      className="view-btn"
                      onClick={() => navigate("/monitoring")}
                    >
                      View Map <ArrowUpRight size={15} />
                    </button>
                  </div>

                  <div className="map-placeholder">
                    <div className="map-message">
                      <Map size={35} />

                      <h3>Live Monitoring Map</h3>

                      <p>
                        Interactive geographic monitoring will appear here.
                      </p>
                    </div>

                    <span className="map-marker marker-one"></span>
                    <span className="map-marker marker-two"></span>
                    <span className="map-marker marker-three"></span>
                  </div>
                </section>

                {/* Recent Flood Alerts */}
                <section className="panel alerts-panel">
                  <div className="panel-heading">
                    <div>
                      <h3>Recent Flood Alerts</h3>
                      <p>Latest reported incidents</p>
                    </div>

                    <button
                      className="text-btn"
                      onClick={() => navigate("/alerts")}
                    >
                      View all
                    </button>
                  </div>

                  <div
  className="alert-item clickable-alert"
  onClick={() => navigate("/alerts")}
>
                    <span className="alert-dot high"></span>

                    <div>
                      <strong>High Flood Risk</strong>
                      <p>Ravi River, Lahore</p>
                      <small>15 minutes ago</small>
                    </div>

                    <span className="risk high-text">High</span>
                  </div>

                  <div className="alert-item">
                    <span className="alert-dot medium"></span>

                    <div>
                      <strong>Rising Water Level</strong>
                      <p>Chenab River, Punjab</p>
                      <small>42 minutes ago</small>
                    </div>

                    <span className="risk medium-text">Medium</span>
                  </div>

                  <div className="alert-item">
                    <span className="alert-dot low"></span>

                    <div>
                      <strong>Heavy Rainfall</strong>
                      <p>Islamabad, Pakistan</p>
                      <small>1 hour ago</small>
                    </div>

                    <span className="risk low-text">Low</span>
                  </div>
                </section>
              </div>
            </>
          )}
        </section>
      </main>
    </div>
  );
}

export default App;