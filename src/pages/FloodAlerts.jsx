import { useState } from "react";
import { Link } from "react-router-dom";
import {
  AlertTriangle,
  Activity,
  Clock,
  MapPin,
  Search,
  Siren,
  ShieldAlert,
  Radio,
  ArrowUpRight,
  Users,
  Info,
  X,
  CheckCircle2,
} from "lucide-react";

import "./FloodAlerts.css";

// Illustrative demo alerts
const alerts = [
  {
    id: "FL-001",
    title: "High Flood Risk",
    description:
      "Elevated water levels reported near the Ravi River. Residents should remain alert.",
    location: "Ravi River, Lahore",
    level: "High",
    time: "15 minutes ago",
  },
  {
    id: "FL-002",
    title: "Rising Water Level",
    description:
      "Water levels are increasing. Continue monitoring the situation.",
    location: "Chenab River, Punjab",
    level: "Medium",
    time: "42 minutes ago",
  },
  {
    id: "FL-003",
    title: "Heavy Rainfall",
    description:
      "Rainfall has been reported in the region. Monitor local weather updates.",
    location: "Islamabad, Pakistan",
    level: "Low",
    time: "1 hour ago",
  },
  {
    id: "FL-004",
    title: "River Overflow Warning",
    description:
      "Potential overflow conditions reported. Residents should exercise caution.",
    location: "Multan, Punjab",
    level: "High",
    time: "2 hours ago",
  },
];

function FloodAlerts() {
  const [search, setSearch] = useState("");
  const [activeFilter, setActiveFilter] = useState("All");

  const stats = [
    {
      label: "TOTAL ALERTS",
      value: alerts.length,
      detail: "All reported incidents",
      icon: Activity,
      className: "total-stat",
    },
    {
      label: "CRITICAL ALERTS",
      value: alerts.filter((a) => a.level === "Critical").length,
      detail: "Immediate attention",
      icon: ShieldAlert,
      className: "critical-stat",
    },
    {
      label: "HIGH RISK",
      value: alerts.filter((a) => a.level === "High").length,
      detail: "Require monitoring",
      icon: AlertTriangle,
      className: "high-stat",
    },
    {
      label: "MODERATE RISK",
      value: alerts.filter((a) => a.level === "Medium").length,
      detail: "Continue observation",
      icon: Radio,
      className: "moderate-stat",
    },
  ];

  const filters = ["All", "Critical", "High", "Medium", "Low"];

  const filteredAlerts = alerts.filter((alert) => {
    const matchesFilter =
      activeFilter === "All" || alert.level === activeFilter;

    const searchText =
      `${alert.title} ${alert.location} ${alert.level} ${alert.description}`.toLowerCase();

    return matchesFilter && searchText.includes(search.toLowerCase());
  });

  return (
    <div className="flood-alerts-page">
      {/* Emergency hero */}

      <section className="alerts-hero">
        <div className="alerts-hero-content">
          <div className="alerts-live-label">
            <span className="live-indicator"></span>
            FLOOD RESPONSE / ALERT CENTER
          </div>

          <h1>Flood Alert Command Center</h1>

          <p>
            Stay aware of reported flood conditions, review regional risks,
            and monitor incidents that may require attention.
          </p>

          <div className="alerts-hero-meta">
            <span>
              <Radio size={15} />
              Monitoring interface
            </span>

            <span>
              <Clock size={15} />
              Updated demonstration data
            </span>
          </div>
        </div>

        <div className="alerts-hero-visual">
          <div className="hero-orbit orbit-one"></div>
          <div className="hero-orbit orbit-two"></div>

          <div className="hero-siren">
            <Siren size={39} />
          </div>

          <span className="hero-visual-label">RISK MONITORING</span>
        </div>
      </section>

      {/* Alert statistics */}

      <section className="alert-stats">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              className={`alert-stat-card ${stat.className}`}
              key={stat.label}
            >
              <div className="alert-stat-icon">
                <Icon size={22} />
              </div>

              <div>
                <span>{stat.label}</span>
                <h2>{stat.value.toString().padStart(2, "0")}</h2>
                <small>{stat.detail}</small>
              </div>
            </div>
          );
        })}
      </section>

      {/* Main alert layout */}

      <div className="alerts-main-layout">
        <section className="alert-feed-panel">
          <div className="alert-feed-heading">
            <div>
              <span className="alerts-section-label">
                INCIDENT MANAGEMENT
              </span>

              <h2>Reported Flood Alerts</h2>

              <p>Review and filter reported regional incidents.</p>
            </div>

            <span className="feed-count">
              {filteredAlerts.length} RESULTS
            </span>
          </div>

          {/* Search */}

          <div className="alert-toolbar">
            <div className="alert-search-box">
              <Search size={18} />

              <input
                type="text"
                placeholder="Search by alert, location or risk level..."
                value={search}
                onChange={(event) => setSearch(event.target.value)}
              />

              {search && (
                <button
                  type="button"
                  aria-label="Clear search"
                  onClick={() => setSearch("")}
                >
                  <X size={17} />
                </button>
              )}
            </div>
          </div>

          {/* Severity filters */}

          <div className="alert-filter-row">
            <span>FILTER BY RISK</span>

            <div className="alert-filter-buttons">
              {filters.map((filter) => (
                <button
                  type="button"
                  key={filter}
                  className={`priority-filter ${
                    activeFilter === filter
                      ? `active ${filter.toLowerCase()}`
                      : ""
                  }`}
                  onClick={() => setActiveFilter(filter)}
                >
                  {filter}
                </button>
              ))}
            </div>
          </div>

          {/* Alert feed */}

          <div className="alert-feed-list">
            {filteredAlerts.length > 0 ? (
              filteredAlerts.map((alert) => (
                <article
                  className={`incident-card ${alert.level.toLowerCase()}`}
                  key={alert.id}
                >
                  <div className="incident-severity-line"></div>

                  <div className="incident-card-content">
                    <div className="incident-card-top">
                      <div className="incident-icon">
                        <AlertTriangle size={19} />
                      </div>

                      <span className="incident-reference">
                        {alert.id}
                      </span>

                      <span
                        className={`incident-priority ${alert.level.toLowerCase()}`}
                      >
                        {alert.level.toUpperCase()} RISK
                      </span>
                    </div>

                    <h3>{alert.title}</h3>

                    <p className="incident-description">
                      {alert.description}
                    </p>

                    <div className="incident-details">
                      <span>
                        <MapPin size={14} />
                        {alert.location}
                      </span>

                      <span>
                        <Clock size={14} />
                        {alert.time}
                      </span>
                    </div>
                  </div>

                  <div className="incident-action">
                    <ArrowUpRight size={17} />
                  </div>
                </article>
              ))
            ) : (
              <div className="empty-alert-state">
                <CheckCircle2 size={36} />

                <h3>No matching alerts</h3>

                <p>
                  No incidents match your current search or selected filter.
                </p>

                <button
                  type="button"
                  onClick={() => {
                    setSearch("");
                    setActiveFilter("All");
                  }}
                >
                  Clear Filters
                </button>
              </div>
            )}
          </div>
        </section>

        {/* Response information */}

        <aside className="response-sidebar">
          <section className="response-panel">
            <div className="response-panel-heading">
              <div className="response-icon">
                <ShieldAlert size={21} />
              </div>

              <span>SAFETY INFORMATION</span>
            </div>

            <h3>Flood Response Guide</h3>

            <p>
              Follow basic safety precautions when flood risks are reported
              in your area.
            </p>

            <div className="response-divider"></div>

            <div className="response-guideline">
              <span className="guideline-number">01</span>

              <div>
                <strong>Stay Informed</strong>
                <p>Follow official weather and emergency announcements.</p>
              </div>
            </div>

            <div className="response-guideline">
              <span className="guideline-number">02</span>

              <div>
                <strong>Avoid Floodwater</strong>
                <p>Keep away from flooded roads and fast-moving water.</p>
              </div>
            </div>

            <div className="response-guideline">
              <span className="guideline-number">03</span>

              <div>
                <strong>Follow Instructions</strong>
                <p>Follow guidance from local emergency authorities.</p>
              </div>
            </div>
          </section>

          <section className="response-contact-card">
            <div className="contact-icon">
              <Users size={22} />
            </div>

            <span>COMMUNITY NETWORK</span>

            <h3>Report a Flood Incident</h3>

            <p>
              Help improve community awareness by submitting a flood
              observation through the reporting section.
            </p>

            <Link to="/community" className="report-incident-link">
              Submit a Report
              <ArrowUpRight size={17} />
            </Link>
          </section>

          <div className="alerts-disclaimer">
            <Info size={17} />

            <p>
              These are illustrative demonstration alerts, not verified
              real-time emergency warnings. Always follow official
              emergency announcements.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}

export default FloodAlerts;