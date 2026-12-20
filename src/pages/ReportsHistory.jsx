import { useState, useEffect, useCallback } from "react";

import {
  FileText,
  Download,
  Search,
  MapPin,
  CalendarDays,
  AlertTriangle,
  Pencil,
  Trash2,
  X,
  Save,
} from "lucide-react";

import { useSelector } from "react-redux";

import api from "../services/api";
import "./ReportsHistory.css";

function ReportsHistory() {
  const user = useSelector((state) => state.auth.user);

  const isAdminOrResponder = [
    "Administrator",
    "Emergency Responder",
  ].includes(user?.role);

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const [editingReport, setEditingReport] = useState(null);
  const [saving, setSaving] = useState(false);

  const fetchReports = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/reports");

      setReports(response.data.reports || []);
    } catch (error) {
      setError(
        error.response?.data?.message ||
        "Unable to load reports."
      );
    } finally {
      setLoading(false);
    }
  }, []);

 useEffect(() => {
  // Start the asynchronous API request when the page loads.
  // eslint-disable-next-line react-hooks/set-state-in-effect
  fetchReports();
}, [fetchReports]);

  const formatDate = (date) => {
    if (!date) return "N/A";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
      return "N/A";
    }

    return parsedDate.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "2-digit",
    });
  };

  const filteredReports = reports.filter((report) => {
    const matchesSearch =
      `${report.title} ${report.location} ${report.severity}`
        .toLowerCase()
        .includes(search.toLowerCase());

    const matchesFilter =
      filter === "All" || report.status === filter;

    return matchesSearch && matchesFilter;
  });

  const totalReports = reports.length;

  const criticalReports = reports.filter(
    (report) => report.severity === "Critical"
  ).length;

  const resolvedReports = reports.filter(
    (report) => report.status === "Resolved"
  ).length;

  // Open edit form
  const handleEdit = (report) => {
    setEditingReport({
      id: report.id,
      title: report.title,
      location: report.location,
      description: report.description,
      severity: report.severity,
    });

    setError("");
    setMessage("");
  };

  // Save edited report
  const handleUpdate = async (e) => {
    e.preventDefault();

    try {
      setSaving(true);
      setError("");
      setMessage("");

      const response = await api.patch(
        `/reports/${editingReport.id}`,
        {
          title: editingReport.title.trim(),
          location: editingReport.location.trim(),
          description: editingReport.description.trim(),
          severity: editingReport.severity,
        }
      );

      setMessage(
        response.data.message || "Report updated successfully."
      );

      setEditingReport(null);

      await fetchReports();
    } catch (error) {
      setError(
        error.response?.data?.message ||
        "Unable to update report."
      );
    } finally {
      setSaving(false);
    }
  };

  // Change report status
  const handleStatusChange = async (reportId, status) => {
    try {
      setError("");
      setMessage("");

      const response = await api.patch(
        `/reports/${reportId}`,
        { status }
      );

      setMessage(
        response.data.message || "Report status updated."
      );

      await fetchReports();
    } catch (error) {
      setError(
        error.response?.data?.message ||
        "Unable to update report status."
      );
    }
  };

  // Delete report
  const handleDelete = async (report) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${report.title}"?`
    );

    if (!confirmed) return;

    try {
      setError("");
      setMessage("");

      const response = await api.delete(
        `/reports/${report.id}`
      );

      setMessage(
        response.data.message || "Report deleted successfully."
      );

      await fetchReports();
    } catch (error) {
      setError(
        error.response?.data?.message ||
        "Unable to delete report."
      );
    }
  };

  // Export filtered reports to CSV
  const downloadReport = () => {
    if (filteredReports.length === 0) return;

    const escapeCSV = (value) =>
      `"${String(value ?? "").replace(/"/g, '""')}"`;

    const csv = [
      ["Title", "Location", "Date", "Severity", "Status"],
      ...filteredReports.map((report) => [
        report.title,
        report.location,
        formatDate(report.createdAt),
        report.severity,
        report.status,
      ]),
    ]
      .map((row) => row.map(escapeCSV).join(","))
      .join("\n");

    const blob = new Blob(["\uFEFF" + csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "flood-reports.csv";

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    URL.revokeObjectURL(url);
  };

  return (
    <div className="history-page">

      <div className="history-heading">
        <div>
          <h1>Reports & History</h1>
          <p>
            Review previous flood incidents and monitoring reports.
          </p>
        </div>

        <button
          className="history-download"
          onClick={downloadReport}
          disabled={filteredReports.length === 0}
        >
          <Download size={17} />
          Export CSV
        </button>
      </div>

      {error && (
        <p style={{ color: "#c0392b", marginBottom: "12px" }}>
          {error}
        </p>
      )}

      {message && (
        <p style={{ color: "#287a50", marginBottom: "12px" }}>
          {message}
        </p>
      )}

      <div className="history-stats">

        <div className="history-stat">
          <FileText size={22} />
          <div>
            <strong>{totalReports}</strong>
            <span>Total Reports</span>
          </div>
        </div>

        <div className="history-stat">
          <AlertTriangle size={22} />
          <div>
            <strong>{criticalReports}</strong>
            <span>Critical Incidents</span>
          </div>
        </div>

        <div className="history-stat">
          <CalendarDays size={22} />
          <div>
            <strong>{resolvedReports}</strong>
            <span>Resolved Cases</span>
          </div>
        </div>

      </div>

      {/* Edit Report Form */}
      {editingReport && (
        <form
          onSubmit={handleUpdate}
          style={{
            background: "#fff",
            padding: "22px",
            borderRadius: "12px",
            marginBottom: "24px",
            border: "1px solid #e8e5df",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: "18px",
            }}
          >
            <h2>Edit Report</h2>

            <button
              type="button"
              onClick={() => setEditingReport(null)}
              style={{
                border: "none",
                background: "transparent",
                cursor: "pointer",
              }}
            >
              <X size={20} />
            </button>
          </div>

          <div style={{ display: "grid", gap: "12px" }}>

            <input
              type="text"
              placeholder="Report title"
              value={editingReport.title}
              onChange={(e) =>
                setEditingReport({
                  ...editingReport,
                  title: e.target.value,
                })
              }
              required
            />

            <input
              type="text"
              placeholder="Location"
              value={editingReport.location}
              onChange={(e) =>
                setEditingReport({
                  ...editingReport,
                  location: e.target.value,
                })
              }
              required
            />

            <textarea
              placeholder="Description"
              value={editingReport.description || ""}
              onChange={(e) =>
                setEditingReport({
                  ...editingReport,
                  description: e.target.value,
                })
              }
              required
            />

            <select
              value={editingReport.severity}
              onChange={(e) =>
                setEditingReport({
                  ...editingReport,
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
              className="history-download"
              disabled={saving}
            >
              <Save size={17} />
              {saving ? "Saving..." : "Save Changes"}
            </button>

          </div>
        </form>
      )}

      <div className="history-toolbar">
        <h2>Incident History</h2>

        <div className="history-controls">

          <div className="history-search">
            <Search size={17} />

            <input
              type="text"
              placeholder="Search reports..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          >
            <option>All</option>
            <option>Verified</option>
            <option>Resolved</option>
            <option>Under Review</option>
          </select>

        </div>
      </div>

      <div className="history-table-wrapper">
        <table className="history-table">

          <thead>
            <tr>
              <th>Incident</th>
              <th>Location</th>
              <th>Date</th>
              <th>Severity</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {loading ? (
              <tr>
                <td colSpan="6" className="history-empty">
                  Loading reports...
                </td>
              </tr>
            ) : error && reports.length === 0 ? (
              <tr>
                <td colSpan="6" className="history-empty">
                  {error}
                </td>
              </tr>
            ) : filteredReports.length > 0 ? (

              filteredReports.map((report) => (
                <tr key={report.id}>

                  <td>{report.title}</td>

                  <td>
                    <MapPin size={14} />
                    {report.location}
                  </td>

                  <td>{formatDate(report.createdAt)}</td>

                  <td>
                    <span
                      className={`history-severity ${report.severity.toLowerCase()}`}
                    >
                      {report.severity}
                    </span>
                  </td>

                  <td>
                    {isAdminOrResponder ? (
                      <select
                        value={report.status}
                        onChange={(e) =>
                          handleStatusChange(
                            report.id,
                            e.target.value
                          )
                        }
                      >
                        <option>Under Review</option>
                        <option>Verified</option>
                        <option>Resolved</option>
                      </select>
                    ) : (
                      <span
                        className={`history-status ${report.status
                          .toLowerCase()
                          .replace(" ", "-")}`}
                      >
                        {report.status}
                      </span>
                    )}
                  </td>

                  <td>
                    <div
                      style={{
                        display: "flex",
                        gap: "10px",
                        alignItems: "center",
                      }}
                    >
                      <button
                        type="button"
                        title="Edit report"
                        onClick={() => handleEdit(report)}
                        style={{
                          border: "none",
                          background: "transparent",
                          cursor: "pointer",
                        }}
                      >
                        <Pencil size={17} />
                      </button>

                      <button
                        type="button"
                        title="Delete report"
                        onClick={() => handleDelete(report)}
                        style={{
                          border: "none",
                          background: "transparent",
                          cursor: "pointer",
                          color: "#c0392b",
                        }}
                      >
                        <Trash2 size={17} />
                      </button>
                    </div>
                  </td>

                </tr>
              ))

            ) : (
              <tr>
                <td colSpan="6" className="history-empty">
                  No reports found.
                </td>
              </tr>
            )}
          </tbody>

        </table>
      </div>

      <p className="history-note">
        Reports and statistics are retrieved directly from the FloodLens database.
      </p>

    </div>
  );
}

export default ReportsHistory;