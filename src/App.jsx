import { useDispatch, useSelector } from "react-redux";
import { useEffect, useState } from "react";
import api from "./services/api";
import { useNavigate, NavLink, useLocation } from "react-router-dom";

import {
  LogOut,
  LayoutDashboard,
  Map,
  AlertTriangle,
  CloudRain,
  Users,
  FileText,
  Bell,
  Search,
  Droplets,
  ArrowUpRight,
  MapPin,
  Menu,
  X,
  Settings,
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
import "./FloodLensTheme.css";

function App() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  const user = useSelector((state) => state.auth.user);

  const [reportCount, setReportCount] = useState(0);
  const [reportsLoading, setReportsLoading] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const fetchReportCount = async () => {
      try {
        const response = await api.get("/reports");

        setReportCount(
          response.data.count ?? response.data.reports?.length ?? 0
        );
      } catch (error) {
        console.error("Dashboard report count error:", error);
      } finally {
        setReportsLoading(false);
      }
    };

    fetchReportCount();
  }, []);

  const userName = user?.fullName || "User";
  const userRole = user?.role || "Community Member";
  const isAdmin = userRole === "Administrator";

  const userInitials = userName
    .split(" ")
    .map((name) => name[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const currentHour = new Date().getHours();

  const greeting =
    currentHour < 12
      ? "Good morning!"
      : currentHour < 17
      ? "Good afternoon!"
      : "Good evening!";

  const navigationLinks = [
    {
      name: "Dashboard",
      path: "/",
      icon: LayoutDashboard,
      end: true,
    },
    {
      name: "Monitoring",
      path: "/monitoring",
      icon: Map,
    },
    {
      name: "Alerts",
      path: "/alerts",
      icon: AlertTriangle,
    },
    {
      name: "Weather",
      path: "/weather",
      icon: CloudRain,
    },
    {
      name: "Community",
      path: "/community",
      icon: Users,
    },
    {
      name: "Reports",
      path: "/reports",
      icon: FileText,
    },
  ];

  if (isAdmin) {
    navigationLinks.push({
      name: "User Management",
      path: "/users",
      icon: Settings,
    });
  }

  const pageTitles = {
    "/": "Dashboard Overview",
    "/monitoring": "Live Monitoring",
    "/alerts": "Flood Alerts",
    "/weather": "Weather Updates",
    "/community": "Community Reports",
    "/reports": "Reports & History",
    "/profile": "Profile & Settings",
    "/users": "User Management",
  };

  const pageTitle =
    pageTitles[location.pathname] || "FloodLens";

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
      {/* TOP NAVIGATION */}

      <header className="topbar">
        <div className="topbar-main">
          {/* BRAND */}

          <button
            className="brand"
            onClick={() => navigate("/")}
          >
            <span className="brand-icon">
              <Droplets size={25} />
            </span>

            <span className="brand-text">
              <strong>FloodLens</strong>
              <small>FLOOD RESPONSE SYSTEM</small>
            </span>
          </button>

          {/* DESKTOP NAVIGATION */}

          <nav className="nav-links">
            {navigationLinks.map((item) => {
              const Icon = item.icon;

              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  end={item.end}
                  className={({ isActive }) =>
                    isActive ? "nav-link active" : "nav-link"
                  }
                >
                  <Icon size={17} />
                  <span>{item.name}</span>
                </NavLink>
              );
            })}
          </nav>

          {/* RIGHT ACTIONS */}

          <div className="top-actions">
            <button
              className="icon-btn"
              onClick={() => navigate("/alerts")}
              aria-label="Search flood alerts"
              title="Search alerts"
            >
              <Search size={19} />
            </button>

            <button
              className="icon-btn notification"
              onClick={() => navigate("/alerts")}
              aria-label="View notifications"
              title="Notifications"
            >
              <Bell size={19} />
              <i></i>
            </button>

            <button
              className="top-profile"
              onClick={() => navigate("/profile")}
              title="Open profile"
            >
              <span className="avatar">
                {userInitials}
              </span>

              <span className="top-profile-info">
                <strong>{userName}</strong>
                <small>{userRole}</small>
              </span>
            </button>

            <button
              className="logout-icon"
              onClick={handleLogout}
              title="Logout"
              aria-label="Logout"
            >
              <LogOut size={19} />
            </button>

            {/* MOBILE MENU BUTTON */}

            <button
              className="mobile-menu-btn"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle navigation"
            >
              {mobileMenuOpen ? (
                <X size={23} />
              ) : (
                <Menu size={23} />
              )}
            </button>
          </div>
        </div>

        {/* MOBILE NAVIGATION */}

        <nav
          className={`mobile-nav ${
            mobileMenuOpen ? "mobile-nav-open" : ""
          }`}
        >
          {navigationLinks.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.end}
                onClick={() => setMobileMenuOpen(false)}
                className={({ isActive }) =>
                  isActive ? "mobile-nav-link active" : "mobile-nav-link"
                }
              >
                <Icon size={18} />
                <span>{item.name}</span>
              </NavLink>
            );
          })}

          <NavLink
            to="/profile"
            onClick={() => setMobileMenuOpen(false)}
            className={({ isActive }) =>
              isActive ? "mobile-nav-link active" : "mobile-nav-link"
            }
          >
            <Settings size={18} />
            <span>Profile & Settings</span>
          </NavLink>

          <button
            className="mobile-logout"
            onClick={() => {
              setMobileMenuOpen(false);
              handleLogout();
            }}
          >
            <LogOut size={18} />
            Logout
          </button>
        </nav>
      </header>

      {/* MAIN CONTENT */}

      <main className="main">
               {/* PAGE INTRODUCTION */}

        <div className="page-topline">
          <div>
            <span className="page-breadcrumb">
              FLOOD RESPONSE / {pageTitle.toUpperCase()}
            </span>
          </div>

          <div className="system-status">
            <span className="status-dot"></span>
            System Operational
          </div>
        </div>

        {/* PAGE CONTENT */}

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
          ) : location.pathname === "/users" && isAdmin ? (
            <UsersManagement />
          ) : (
            /* DASHBOARD */

            <>
              {/* DASHBOARD HERO */}

              <section className="dashboard-hero">
                <div className="hero-content">
                  <span className="hero-eyebrow">
                    FLOOD MONITORING COMMAND CENTER
                  </span>

                  <h1>
                    {greeting} {userName.split(" ")[0]}
                  </h1>

                  <p>
                    Stay informed. Monitor flood conditions.
                    Keep your community safe.
                  </p>

                  <button
                    className="hero-button"
                    onClick={() => navigate("/monitoring")}
                  >
                    Open Live Monitoring
                    <ArrowUpRight size={17} />
                  </button>
                </div>

                <div className="hero-visual">
                  <div className="hero-water-icon">
                    <Droplets size={65} />
                  </div>

                  <div className="hero-date">
                    <span>Today</span>

                    <strong>
                      {new Date().toLocaleDateString("en-PK", {
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                      })}
                    </strong>
                  </div>
                </div>
              </section>

              {/* STATISTICS */}

              <div className="dashboard-section-heading">
                <div>
                  <span>LIVE OVERVIEW</span>
                  <h3>Situation at a glance</h3>
                </div>
              </div>

              <div className="stats-grid">
                <div
                  className="stat-card clickable-card"
                  onClick={() => navigate("/alerts")}
                >
                  <div className="stat-card-top">
                    <span className="stat-icon alert-stat">
                      <AlertTriangle size={22} />
                    </span>

                    <span className="stat-label">ALERTS</span>
                  </div>

                  <h2>08</h2>
                  <p>Active Flood Alerts</p>
                </div>

                <div
                  className="stat-card clickable-card"
                  onClick={() => navigate("/monitoring")}
                >
                  <div className="stat-card-top">
                    <span className="stat-icon location-stat">
                      <MapPin size={22} />
                    </span>

                    <span className="stat-label">MONITORING</span>
                  </div>

                  <h2>24</h2>
                  <p>Monitored Locations</p>
                </div>

                <div
                  className="stat-card clickable-card"
                  onClick={() => navigate("/weather")}
                >
                  <div className="stat-card-top">
                    <span className="stat-icon weather-stat">
                      <CloudRain size={22} />
                    </span>

                    <span className="stat-label">RAINFALL</span>
                  </div>

                  <h2>
                    42 <small>mm</small>
                  </h2>

                  <p>Rainfall Today</p>
                </div>

                <div
                  className="stat-card clickable-card"
                  onClick={() => navigate("/community")}
                >
                  <div className="stat-card-top">
                    <span className="stat-icon community-stat">
                      <Users size={22} />
                    </span>

                    <span className="stat-label">COMMUNITY</span>
                  </div>

                  <h2>
                    {reportsLoading ? "..." : reportCount}
                  </h2>

                  <p>Community Reports</p>
                </div>
              </div>

              {/* MAIN DASHBOARD GRID */}

              <div className="content-grid">
                {/* MAP PANEL */}

                <section className="panel map-panel">
                  <div className="panel-heading">
                    <div>
                      <span className="panel-eyebrow">
                        GEOGRAPHIC OVERVIEW
                      </span>

                      <h3>Flood Monitoring Map</h3>

                      <p>
                        Overview of monitored flood-prone areas.
                      </p>
                    </div>

                    <button
                      className="view-btn"
                      onClick={() => navigate("/monitoring")}
                    >
                      Explore Map
                      <ArrowUpRight size={16} />
                    </button>
                  </div>

                  <div className="map-placeholder">
                    <div className="map-message">
                      <Map size={38} />

                      <h3>Monitoring Area</h3>

                      <p>
                        Interactive geographic monitoring will appear here.
                      </p>
                    </div>

                    <span className="map-marker marker-one"></span>
                    <span className="map-marker marker-two"></span>
                    <span className="map-marker marker-three"></span>
                  </div>
                </section>

                {/* RECENT ALERTS */}

                <section className="panel alerts-panel">
                  <div className="panel-heading">
                    <div>
                      <span className="panel-eyebrow">
                        RECENT ACTIVITY
                      </span>

                      <h3>Latest Flood Alerts</h3>

                      <p>Recent reported incidents.</p>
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

                    <span className="risk high-text">
                      High
                    </span>
                  </div>

                  <div className="alert-item">
                    <span className="alert-dot medium"></span>

                    <div>
                      <strong>Rising Water Level</strong>
                      <p>Chenab River, Punjab</p>
                      <small>42 minutes ago</small>
                    </div>

                    <span className="risk medium-text">
                      Medium
                    </span>
                  </div>

                  <div className="alert-item">
                    <span className="alert-dot low"></span>

                    <div>
                      <strong>Heavy Rainfall</strong>
                      <p>Islamabad, Pakistan</p>
                      <small>1 hour ago</small>
                    </div>

                    <span className="risk low-text">
                      Low
                    </span>
                  </div>

                  <button
                    className="all-alerts-button"
                    onClick={() => navigate("/alerts")}
                  >
                    Open Alert Center
                    <ArrowUpRight size={16} />
                  </button>
                </section>
              </div>
            </>
          )}
        </section>

        {/* FOOTER */}

        <footer className="app-footer">
          <span>FloodLens © 2026</span>
          <span>Smart Flood Monitoring & Community Safety</span>
        </footer>
      </main>
    </div>
  );
}

export default App;