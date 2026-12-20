import { useState, useEffect, useCallback } from "react";

import {
  Users,
  MapPin,
  Clock,
  Search,
  AlertTriangle,
  CheckCircle,
  Plus,
} from "lucide-react";

import api from "../services/api";
import "./CommunityReports.css";

function CommunityReports() {
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);

  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const [formData, setFormData] = useState({
    title: "",
    location: "",
    description: "",
    severity: "Medium",
  });

  const [currentTime] = useState(() => Date.now());

  // Fetch reports from PostgreSQL
  const fetchReports = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/reports");

      setReports(response.data.reports || []);
    } catch (error) {
      setError(
        error.response?.data?.message ||
          "Unable to load community reports."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  // Load reports when the page opens
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchReports();
  }, [fetchReports]);

  // Format report date
  const formatTime = (date) => {
    if (!date) return "Recently";

    const difference = currentTime - new Date(date).getTime();

    if (Number.isNaN(difference)) return "Recently";

    const minutes = Math.floor(difference / 60000);

    if (minutes < 1) return "Just now";
    if (minutes < 60) return `${minutes} minutes ago`;

    const hours = Math.floor(minutes / 60);

    if (hours < 24) return `${hours} hours ago`;

    const days = Math.floor(hours / 24);

    return `${days} days ago`;
  };

  // Search reports
  const filteredReports = reports.filter((report) =>
    `${report.title} ${report.location} ${report.severity} ${report.status}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  // Submit new report to backend
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setSubmitting(true);
      setError("");
      setMessage("");

      const response = await api.post("/reports", {
        title: formData.title.trim(),
        location: formData.location.trim(),
        description: formData.description.trim(),
        severity: formData.severity,
      });

      setReports((previous) => [
        response.data.report,
        ...previous,
      ]);

      setFormData({
        title: "",
        location: "",
        description: "",
        severity: "Medium",
      });

      setShowForm(false);

      setMessage(
        response.data.message || "Report submitted successfully!"
      );
    } catch (error) {
      setError(
        error.response?.data?.message ||
          "Unable to submit report. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const totalReports = reports.length;

  const underReview = reports.filter(
    (report) => report.status === "Under Review"
  ).length;

  const verifiedReports = reports.filter(
    (report) => report.status === "Verified"
  ).length;

  return (
    <div className="community-page">
      {/* Page Heading */}
      <div className="community-heading">
        <div>
          <h1>Community Reports</h1>
          <p>
            Flood reports and updates submitted by local communities.
          </p>
        </div>

        <button
          className="report-button"
          onClick={() => {
            setShowForm(!showForm);
            setMessage("");
            setError("");
          }}
        >
          <Plus size={18} />
          Submit Report
        </button>
      </div>

      {/* Notifications */}
      {error && (
        <p className="community-error">{error}</p>
      )}

      {message && (
        <p className="community-message">{message}</p>
      )}

      {/* Summary Cards */}
      <div className="community-summary">
        <div className="community-summary-card">
          <Users size={22} />
          <div>
            <strong>{totalReports}</strong>
            <span>Total Reports</span>
          </div>
        </div>

        <div className="community-summary-card">
          <AlertTriangle size={22} />
          <div>
            <strong>{underReview}</strong>
            <span>Under Review</span>
          </div>
        </div>

        <div className="community-summary-card">
          <CheckCircle size={22} />
          <div>
            <strong>{verifiedReports}</strong>
            <span>Verified Reports</span>
          </div>
        </div>
      </div>

      {/* Submit Report Form */}
      {showForm && (
        <form
          className="community-submit-form"
          onSubmit={handleSubmit}
        >
          <h2>Submit a Flood Report</h2>

          <input
            type="text"
            placeholder="Report title"
            value={formData.title}
            onChange={(e) =>
              setFormData({
                ...formData,
                title: e.target.value,
              })
            }
            required
          />

          <input
            type="text"
            placeholder="Location"
            value={formData.location}
            onChange={(e) =>
              setFormData({
                ...formData,
                location: e.target.value,
              })
            }
            required
          />

          <textarea
            placeholder="Describe the flood situation..."
            value={formData.description}
            onChange={(e) =>
              setFormData({
                ...formData,
                description: e.target.value,
              })
            }
            required
          />

          <select
            value={formData.severity}
            onChange={(e) =>
              setFormData({
                ...formData,
                severity: e.target.value,
              })
            }
          >
            <option>Low</option>
            <option>Medium</option>
            <option>High</option>
            <option>Critical</option>
          </select>

          <button
            type="submit"
            className="report-button"
            disabled={submitting}
          >
            {submitting ? "Submitting..." : "Submit Report"}
          </button>
        </form>
      )}

      {/* Reports Heading */}
      <div className="community-list-header">
        <h2>Recent Community Reports</h2>

        <div className="community-search">
          <Search size={18} />

          <input
            type="text"
            placeholder="Search reports or locations..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      {/* Reports List */}
      <div className="community-reports-list">
        {loading ? (
          <p className="community-empty">
            Loading community reports...
          </p>
        ) : filteredReports.length > 0 ? (
          filteredReports.map((report) => (
            <div
              className="community-report-card"
              key={report.id}
            >
              <div className="report-card-main">
                <div>
                  <span
                    className={`severity-badge ${report.severity.toLowerCase()}`}
                  >
                    {report.severity}
                  </span>

                  <h3>{report.title}</h3>

                  <p>{report.description}</p>

                  <div className="report-meta">
                    <span>
                      <MapPin size={15} />
                      {report.location}
                    </span>

                    <span>
                      <Clock size={15} />
                      {formatTime(report.createdAt)}
                    </span>
                  </div>
                </div>

                <span
                  className={`status-badge ${report.status
                    .toLowerCase()
                    .replace(" ", "-")}`}
                >
                  {report.status}
                </span>
              </div>
            </div>
          ))
        ) : (
          <p className="community-empty">
            {search
              ? "No matching reports found."
              : "No community reports available yet."}
          </p>
        )}
      </div>

      <p className="community-note">
        Reports are retrieved directly from the FloodLens database.
      </p>
    </div>
  );
}

export default CommunityReports;