import { useState } from "react";
import {
  Users,
  MapPin,
  Clock,
  Search,
  AlertTriangle,
  CheckCircle,
  Plus
} from "lucide-react";
import "./CommunityReports.css";

function CommunityReports() {
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);

const [formData, setFormData] = useState({
  title: "",
  location: "",
  description: "",
  severity: "Medium"
});

  const [reports, setReports] = useState([
    {
      id: 1,
      title: "Waterlogging on main road",
      location: "Johar Town, Lahore",
      description: "Heavy rain has caused water accumulation on the main road.",
      status: "Under Review",
      time: "20 minutes ago",
      severity: "High"
    },
    {
      id: 2,
      title: "River water level rising",
      location: "Ravi River, Lahore",
      description: "Residents have noticed a rise in the river water level.",
      status: "Verified",
      time: "1 hour ago",
      severity: "Critical"
    },
    {
      id: 3,
      title: "Blocked drainage system",
      location: "Gulberg, Lahore",
      description: "Drainage blockage is causing water to collect in streets.",
      status: "Resolved",
      time: "3 hours ago",
      severity: "Medium"
    },
    {
      id: 4,
      title: "Street flooding reported",
      location: "Model Town, Lahore",
      description: "Several streets are affected after continuous rainfall.",
      status: "Under Review",
      time: "5 hours ago",
      severity: "High"
    }
  ]);

  const filteredReports = reports.filter((report) =>
    `${report.title} ${report.location} ${report.severity}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );
  const handleSubmit = (e) => {
  e.preventDefault();

  const newReport = {
    id: Date.now(),
    ...formData,
    status: "Under Review",
    time: "Just now"
  };

  setReports((previous) => [newReport, ...previous]);

  setFormData({
    title: "",
    location: "",
    description: "",
    severity: "Medium"
  });

  setShowForm(false);
};

  return (
    <div className="community-page">
      <div className="community-heading">
        <div>
          <h1>Community Reports</h1>
          <p>Flood reports and updates submitted by local communities.</p>
        </div>

        <button
  className="report-button"
  onClick={() => setShowForm(!showForm)}
>
          <Plus size={18} />
          Submit Report
        </button>
      </div>

      <div className="community-summary">
        <div className="community-summary-card">
          <Users size={22} />
          <div>
            <strong>128</strong>
            <span>Total Reports</span>
          </div>
        </div>

        <div className="community-summary-card">
          <AlertTriangle size={22} />
          <div>
            <strong>12</strong>
            <span>Under Review</span>
          </div>
        </div>

        <div className="community-summary-card">
          <CheckCircle size={22} />
          <div>
            <strong>96</strong>
            <span>Verified Reports</span>
          </div>
        </div>
      </div>
{showForm && (
  <form className="community-submit-form" onSubmit={handleSubmit}>
    <h2>Submit a Flood Report</h2>

    <input
      type="text"
      placeholder="Report title"
      value={formData.title}
      onChange={(e) =>
        setFormData({ ...formData, title: e.target.value })
      }
      required
    />

    <input
      type="text"
      placeholder="Location"
      value={formData.location}
      onChange={(e) =>
        setFormData({ ...formData, location: e.target.value })
      }
      required
    />

    <textarea
      placeholder="Describe the flood situation..."
      value={formData.description}
      onChange={(e) =>
        setFormData({ ...formData, description: e.target.value })
      }
      required
    />

    <select
      value={formData.severity}
      onChange={(e) =>
        setFormData({ ...formData, severity: e.target.value })
      }
    >
      <option>Low</option>
      <option>Medium</option>
      <option>High</option>
      <option>Critical</option>
    </select>

    <button type="submit" className="report-button">
      Submit Report
    </button>
  </form>
)}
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

      <div className="community-reports-list">
        {filteredReports.length > 0 ? (
          filteredReports.map((report) => (
            <div className="community-report-card" key={report.id}>
              <div className="report-card-main">
                <div>
                  <span className={`severity-badge ${report.severity.toLowerCase()}`}>
                    {report.severity}
                  </span>
                  <h3>{report.title}</h3>
                  <p>{report.description}</p>

                  <div className="report-meta">
                    <span><MapPin size={15} /> {report.location}</span>
                    <span><Clock size={15} /> {report.time}</span>
                  </div>
                </div>

                <span className={`status-badge ${report.status.toLowerCase().replace(" ", "-")}`}>
                  {report.status}
                </span>
              </div>
            </div>
          ))
        ) : (
          <p className="community-empty">No reports found.</p>
        )}
      </div>

      <p className="community-note">
        Sample community reports are displayed for demonstration purposes.
      </p>
    </div>
  );
}

export default CommunityReports;