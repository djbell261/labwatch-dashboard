import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [lastUpdated, setLastUpdated] = useState(null);

  async function fetchDashboardData() {
    try {
      setLoading(true);
      setError("");

      const response = await fetch("https://www.githubstatus.com/api/v2/summary.json");

      if (!response.ok) {
        throw new Error("Failed to fetch dashboard data");
      }

      const data = await response.json();
      setDashboardData(data);
      setLastUpdated(new Date().toLocaleTimeString());
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchDashboardData();
  }, []);

  function getStatusColor(status) {
    if (status === "operational" || status === "none") return "green";
    if (status === "degraded_performance") return "orange";
    if (status === "partial_outage") return "orange";
    if (status === "major_outage") return "red";
    return "gray";
  }

  function formatStatus(status) {
    return status.replaceAll("_", " ").toUpperCase();
  }

  return (
    <div className="app">
      <header className="header">
  <div>
    <h1>LabWatch Dashboard</h1>
    <p>System monitoring prototype</p>
  </div>

  <div className="header-actions">
    <button onClick={fetchDashboardData}>Refresh Data</button>
    <p className="last-updated">
      Last updated: {lastUpdated || "Not yet updated"}
    </p>
  </div>
</header>

      <section className="status-overview">
        <h2>Overall Status</h2>

        {loading ? (
          <div className="status-card">
            <p>Loading dashboard data...</p>
          </div>
        ) : error ? (
          <div className="status-card">
            <p>{error}</p>
          </div>
        ) : (
          <div className="status-card">
            <h3>System Status</h3>
            <p
              style={{
                color: getStatusColor(dashboardData.status.indicator),
                fontSize: "1.2rem",
                fontWeight: "bold",
              }}
            >
              {dashboardData.status.description}
            </p>
          </div>
        )}
      </section>

      <section className="services-section">
        <h2>Monitored Services</h2>

        <div className="services-grid">
          {dashboardData &&
            dashboardData.components
              .filter((component) => !component.name.toLowerCase().includes("visit"))
              .map((component) => (
                <div className="service-card" key={component.id}>
                  <h3>{component.name}</h3>
                  <p
                    style={{
                      color: getStatusColor(component.status),
                      fontWeight: "bold",
                    }}
                  >
                    {formatStatus(component.status)}
                  </p>
                </div>
              ))}
        </div>
      </section>

      <section className="incidents-section">
        <h2>Active Incidents</h2>

        <div className="info-card">
          {dashboardData && dashboardData.incidents.length > 0 ? (
            dashboardData.incidents.map((incident) => (
              <div key={incident.id} style={{ marginBottom: "1rem" }}>
                <h3>{incident.name}</h3>
                <p
                  style={{
                    color: getStatusColor(incident.status),
                    fontWeight: "bold",
                  }}
                >
                  {formatStatus(incident.status)}
                </p>
              </div>
            ))
          ) : (
            <p>No active incidents right now.</p>
          )}
        </div>
      </section>

      <section className="maintenance-section">
        <h2>Scheduled Maintenance</h2>

        <div className="info-card">
          {dashboardData && dashboardData.scheduled_maintenances.length > 0 ? (
            dashboardData.scheduled_maintenances.map((maintenance) => (
              <div key={maintenance.id} style={{ marginBottom: "1rem" }}>
                <h3>{maintenance.name}</h3>
                <p
                  style={{
                    color: getStatusColor(maintenance.status),
                    fontWeight: "bold",
                  }}
                >
                  {formatStatus(maintenance.status)}
                </p>
              </div>
            ))
          ) : (
            <p>No scheduled maintenance.</p>
          )}
        </div>
      </section>
    </div>
  );
}

export default App;