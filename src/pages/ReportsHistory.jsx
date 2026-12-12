import { useState } from "react";
import {
  FileText,
  Download,
  Search,
  MapPin,
  CalendarDays,
  AlertTriangle
} from "lucide-react";
import "./ReportsHistory.css";

function ReportsHistory() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const reports = [
    {
      id: 1,
      title: "River Water Level Warning",
      location: "Ravi River, Lahore",
      date: "December 08, 2026",
      severity: "Critical",
      status: "Verified"
    },
    {
      id: 2,
      title: "Heavy Rainfall and Waterlogging",
      location: "Johar Town, Lahore",
      date: "December 07, 2026",
      severity: "High",
      status: "Resolved"
    },
    {
      id: 3,
      title: "Drainage System Overflow",
      location: "Gulberg, Lahore",
      date: "December 05, 2026",
      severity: "Medium",
      status: "Under Review"
    },
    {
      id: 4,
      title: "Street Flooding Report",
      location: "Model Town, Lahore",
      date: "December 02, 2026",
      severity: "High",
      status: "Verified"
    }
  ];

  const filteredReports = reports.filter((report) => {
    const matchesSearch =
      `${report.title} ${report.location}`
        .toLowerCase()
        .includes(search.toLowerCase());

    const matchesFilter =
      filter === "All" || report.status === filter;

    return matchesSearch && matchesFilter;
  });

  const downloadReport = () => {
    const csv = [
      ["Title", "Location", "Date", "Severity", "Status"],
      ...filteredReports.map((report) => [
        report.title,
        report.location,
        report.date,
        report.severity,
        report.status
      ])
    ]
      .map((row) => row.map((value) => `"${value}"`).join(","))
      .join("\n");

    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "flood-reports.csv";
    link.click();

    URL.revokeObjectURL(url);
  };

  return (
    <div className="history-page">
      <div className="history-heading">
        <div>
          <h1>Reports & History</h1>
          <p>Review previous flood incidents and monitoring reports.</p>
        </div>

        <button className="history-download" onClick={downloadReport}>
          <Download size={17} />
          Export CSV
        </button>
      </div>

      <div className="history-stats">
        <div className="history-stat">
          <FileText size={22} />
          <div><strong>156</strong><span>Total Reports</span></div>
        </div>

        <div className="history-stat">
          <AlertTriangle size={22} />
          <div><strong>24</strong><span>Critical Incidents</span></div>
        </div>

        <div className="history-stat">
          <CalendarDays size={22} />
          <div><strong>89</strong><span>Resolved Cases</span></div>
        </div>
      </div>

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

          <select value={filter} onChange={(e) => setFilter(e.target.value)}>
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
            </tr>
          </thead>

          <tbody>
            {filteredReports.length > 0 ? (
              filteredReports.map((report) => (
                <tr key={report.id}>
                  <td>{report.title}</td>
                  <td><MapPin size={14} /> {report.location}</td>
                  <td>{report.date}</td>
                  <td>
                    <span className={`history-severity ${report.severity.toLowerCase()}`}>
                      {report.severity}
                    </span>
                  </td>
                  <td>
                    <span className={`history-status ${report.status.toLowerCase().replace(" ", "-")}`}>
                      {report.status}
                    </span>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" className="history-empty">
                  No reports found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <p className="history-note">
        Demonstration data only. These records are not connected to a live database.
      </p>
    </div>
  );
}

export default ReportsHistory;