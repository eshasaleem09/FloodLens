import {
  Map,
  MapPin,
  AlertTriangle,
  Droplets,
  Activity,
} from "lucide-react";

import "./LiveMonitoring.css";

function LiveMonitoring() {
  return (
    <div className="monitoring-page">
      <div className="monitoring-header">
        <div>
          <h1>Live Flood Monitoring</h1>
          <p>Monitor water levels and flood conditions across regions.</p>
        </div>
        <span className="live-status">
          <span></span> Live Monitoring
        </span>
      </div>

      <div className="monitoring-stats">
        <div className="monitor-card">
          <MapPin />
          <p>Monitored Locations</p>
          <h2>24</h2>
        </div>

        <div className="monitor-card">
          <Droplets />
          <p>Water Level</p>
          <h2>68%</h2>
        </div>

        <div className="monitor-card">
          <AlertTriangle />
          <p>High Risk Areas</p>
          <h2>08</h2>
        </div>

        <div className="monitor-card">
          <Activity />
          <p>Monitoring Status</p>
          <h2>Active</h2>
        </div>
      </div>

      <div className="monitor-map">
        <Map size={45} />
        <h2>Flood Monitoring Map</h2>
        <p>Geographic monitoring and location tracking will appear here.</p>
      </div>
    </div>
  );
}

export default LiveMonitoring;