
import React, { useEffect, useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";

function AdminDashboard() {
  const navigate = useNavigate();

  const [reports, setReports] = useState([]);
  const [stats, setStats] = useState({
    reported: 0,
    inProgress: 0,
    collected: 0,
    total: 0
  });

  const [filter, setFilter] = useState("");
  const [message, setMessage] = useState("");

  const token = localStorage.getItem("token");

  const fetchReports = useCallback(async () => {
    try {
      let url = "http://localhost:5000/api/reports/admin/all";

      if (filter) {
        url += `?status=${encodeURIComponent(filter)}`;
      }

      const response = await fetch(url, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      const data = await response.json();

      if (response.ok) {
        setReports(data);
      } else {
        setMessage(data.message || "Failed to fetch reports");
      }
    } catch (error) {
      setMessage("Server connection failed");
    }
  }, [filter, token]);

  const fetchStats = useCallback(async () => {
    try {
      const response = await fetch(
        "http://localhost:5000/api/reports/admin/stats",
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      const data = await response.json();

      if (response.ok) {
        setStats(data);
      } else {
        setMessage(data.message || "Failed to fetch statistics");
      }
    } catch (error) {
      setMessage("Server connection failed");
    }
  }, [token]);

  useEffect(() => {
    if (!token) {
      navigate("/login");
      return;
    }

    const user = JSON.parse(localStorage.getItem("user") || "{}");

    if (user.role !== "Admin") {
      navigate("/report");
      return;
    }

    fetchReports();
    fetchStats();
  }, [token, navigate, fetchReports, fetchStats]);

  const updateStatus = async (id, status) => {
    try {
      const response = await fetch(
        `http://localhost:5000/api/reports/${id}/status`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify({ status })
        }
      );

      const data = await response.json();

      if (response.ok) {
        setMessage("Report status updated successfully!");
        fetchReports();
        fetchStats();
      } else {
        setMessage(data.message || "Status update failed");
      }
    } catch (error) {
      setMessage("Server connection failed");
    }
  };

  const deleteReport = async (id) => {
    if (!window.confirm("Are you sure you want to delete this report?")) {
      return;
    }

    try {
      const response = await fetch(
        `http://localhost:5000/api/reports/admin/${id}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      const data = await response.json();

      if (response.ok) {
        setMessage("Report deleted successfully!");
        fetchReports();
        fetchStats();
      } else {
        setMessage(data.message || "Delete failed");
      }
    } catch (error) {
      setMessage("Server connection failed");
    }
  };

  return (
    <div className="dashboard-page">
      <div className="dashboard-container">

        <div className="welcome-section">
          <div>
            <p className="section-eyebrow">MANAGEMENT PANEL</p>
            <h2>Admin Dashboard</h2>
            <p>Monitor and manage all waste collection reports.</p>
          </div>
        </div>

        {message && (
          <p className="dashboard-message">{message}</p>
        )}

        <div className="section-heading">
          <h3>Report Statistics</h3>
        </div>

        <div className="stats-grid">

          <div className="stat-card">
            <p>Total Reports</p>
            <h2>{stats.total}</h2>
          </div>

          <div className="stat-card pending-card">
            <p>Reported</p>
            <h2>{stats.reported}</h2>
          </div>

          <div className="stat-card minutes-card">
            <p>In Progress</p>
            <h2>{stats.inProgress}</h2>
          </div>

          <div className="stat-card completed-card">
            <p>Collected</p>
            <h2>{stats.collected}</h2>
          </div>

        </div>

        <div className="section-heading">
          <h3>All Waste Reports</h3>
        </div>

        <div className="form-field">
          <label>Filter by Status</label>

          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          >
            <option value="">All Reports</option>
            <option value="Reported">Reported</option>
            <option value="In Progress">In Progress</option>
            <option value="Collected">Collected</option>
          </select>
        </div>

        <br />

        {reports.length === 0 ? (
          <div className="empty-state">
            <p>No reports found.</p>
          </div>
        ) : (
          <div style={{ overflowX: "auto" }}>
            <table border="1" cellPadding="10">
              <thead>
                <tr>
                  <th>Area</th>
                  <th>Landmark</th>
                  <th>Description</th>
                  <th>Waste Type</th>
                  <th>User</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {reports.map((report) => (
                  <tr key={report._id}>
                    <td>{report.area}</td>
                    <td>{report.landmark}</td>
                    <td>{report.description}</td>
                    <td>{report.wasteType}</td>
                    <td>
                      {report.reportedBy?.name || "Unknown"}
                    </td>
                    <td>{report.status}</td>

                    <td>
                      {report.status === "Reported" && (
                        <button
                          onClick={() =>
                            updateStatus(report._id, "In Progress")
                          }
                        >
                          Start Progress
                        </button>
                      )}

                      {report.status === "In Progress" && (
                        <button
                          onClick={() =>
                            updateStatus(report._id, "Collected")
                          }
                        >
                          Mark Collected
                        </button>
                      )}

                      {" "}

                      <button
                        onClick={() => deleteReport(report._id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

      </div>
    </div>
  );
}

export default AdminDashboard;
