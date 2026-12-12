import { useState } from "react";
import { AlertTriangle, MapPin, Clock, Search } from "lucide-react";
import "./FloodAlerts.css";

function FloodAlerts() {
  const [search, setSearch] = useState("");

  const alerts = [
    { title: "High Flood Risk", location: "Ravi River, Lahore", level: "High", time: "15 minutes ago" },
    { title: "Rising Water Level", location: "Chenab River, Punjab", level: "Medium", time: "42 minutes ago" },
    { title: "Heavy Rainfall", location: "Islamabad, Pakistan", level: "Low", time: "1 hour ago" },
    { title: "River Overflow Warning", location: "Multan, Punjab", level: "High", time: "2 hours ago" },
  ];

  const filteredAlerts = alerts.filter((alert) =>
    `${alert.title} ${alert.location} ${alert.level}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="flood-alerts-page">
      <div className="alerts-heading">
        <div>
          <h1>Flood Alerts</h1>
          <p>Monitor and review reported flood warnings.</p>
        </div>
        <span className="alert-count">
          <AlertTriangle size={17} /> {filteredAlerts.length} Alerts
        </span>
      </div>

      <div className="alerts-search">
        <Search size={19} />
        <input
          type="text"
          placeholder="Search alerts by name, location or risk..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="alerts-list">
        {filteredAlerts.length > 0 ? (
          filteredAlerts.map((alert, index) => (
            <div className="flood-alert-card" key={index}>
              <div className={`alert-icon ${alert.level.toLowerCase()}`}>
                <AlertTriangle size={22} />
              </div>

              <div className="alert-information">
                <h3>{alert.title}</h3>
                <p><MapPin size={15} /> {alert.location}</p>
                <small><Clock size={14} /> {alert.time}</small>
              </div>

              <span className={`alert-level ${alert.level.toLowerCase()}`}>
                {alert.level} Risk
              </span>
            </div>
          ))
        ) : (
          <div className="no-alerts">
            <p>No matching flood alerts found.</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default FloodAlerts;