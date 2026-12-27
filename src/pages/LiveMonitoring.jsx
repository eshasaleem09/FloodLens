import {
  Map,
  MapPin,
  AlertTriangle,
  Droplets,
  Activity,
  Radio,
  Waves,
  Gauge,
  Navigation,
} from "lucide-react";

import "./LiveMonitoring.css";

function LiveMonitoring() {
  const locations = [
    {
      name: "Ravi River",
      area: "Lahore, Punjab",
      level: "68%",
      status: "High Risk",
      type: "high",
    },
    {
      name: "Chenab River",
      area: "Punjab",
      level: "52%",
      status: "Moderate",
      type: "medium",
    },
    {
      name: "Indus River",
      area: "Sindh",
      level: "34%",
      status: "Normal",
      type: "normal",
    },
  ];

  return (
    <div className="monitoring-page">
      <div className="monitoring-header">
        <div>
          <div className="monitoring-eyebrow">
            <Radio size={14} />
            MONITORING CENTER / OVERVIEW
          </div>

          <h1>Live Flood Monitoring</h1>

          <p>
            Monitor water conditions and identify potential flood risks.
          </p>
        </div>

        <div className="monitoring-live-badge">
          <span className="live-pulse"></span>
          DEMO MONITORING VIEW
        </div>
      </div>

      <div className="monitoring-stats">
        <div className="monitor-card">
          <div className="monitor-card-top">
            <span>MONITORED LOCATIONS</span>
            <MapPin />
          </div>
          <h2>24</h2>
          <small>Across monitored regions</small>
        </div>

        <div className="monitor-card">
          <div className="monitor-card-top">
            <span>WATER LEVEL</span>
            <Droplets />
          </div>
          <h2>68%</h2>
          <small>Illustrative reading</small>
        </div>

        <div className="monitor-card">
          <div className="monitor-card-top">
            <span>HIGH RISK AREAS</span>
            <AlertTriangle />
          </div>
          <h2 className="monitor-danger">08</h2>
          <small>Require attention</small>
        </div>

        <div className="monitor-card">
          <div className="monitor-card-top">
            <span>SYSTEM STATUS</span>
            <Activity />
          </div>
          <h2 className="monitor-active">Active</h2>
          <small>Application monitoring interface</small>
        </div>
      </div>

      <div className="monitoring-workspace">
        <section className="monitor-map-panel">
          <div className="monitor-panel-heading">
            <div>
              <span className="monitor-section-label">GEOGRAPHIC VIEW</span>
              <h2>Flood Risk Map</h2>
              <p>Illustrative monitoring locations</p>
            </div>

            <button className="map-control">
              <Navigation size={15} />
              Map View
            </button>
          </div>

          <div className="monitor-map">
            <div className="map-grid"></div>
            <div className="map-river river-one"></div>
            <div className="map-river river-two"></div>

            <div className="map-location location-one">
              <span></span>
              <div>LAHORE</div>
            </div>

            <div className="map-location location-two">
              <span></span>
              <div>CHENAB</div>
            </div>

            <div className="map-location location-three">
              <span></span>
              <div>INDUS</div>
            </div>

            <div className="map-center-message">
              <Map size={25} />
              <span>GEOGRAPHIC MONITORING VIEW</span>
            </div>

            <div className="map-legend">
              <span><i className="legend-high"></i> High Risk</span>
              <span><i className="legend-medium"></i> Moderate</span>
              <span><i className="legend-normal"></i> Normal</span>
            </div>
          </div>

          <div className="map-footer">
            <span><Radio size={14} /> Monitoring interface preview</span>
            <span>Map data is illustrative</span>
          </div>
        </section>

        <section className="location-panel">
          <div className="monitor-panel-heading">
            <div>
              <span className="monitor-section-label">LOCATION STATUS</span>
              <h2>Monitored Areas</h2>
              <p>Regional water-level overview</p>
            </div>

            <span className="location-total">03</span>
          </div>

          <div className="location-list">
            {locations.map((location) => (
              <div className="location-item" key={location.name}>
                <div className="location-item-top">
                  <div className="location-icon">
                    <Waves size={18} />
                  </div>

                  <span className={`location-status ${location.type}`}>
                    {location.status}
                  </span>
                </div>

                <h3>{location.name}</h3>
                <p>{location.area}</p>

                <div className="water-level-heading">
                  <span>Water Level</span>
                  <strong>{location.level}</strong>
                </div>

                <div className="water-level-track">
                  <div
                    className={`water-level-fill ${location.type}`}
                    style={{ width: location.level }}
                  ></div>
                </div>
              </div>
            ))}
          </div>

          <div className="location-panel-footer">
            <Gauge size={17} />
            <span>Sample monitoring readings</span>
          </div>
        </section>
      </div>
    </div>
  );
}

export default LiveMonitoring;