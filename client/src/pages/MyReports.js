
import React, { useEffect, useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";

function MyReports() {
  const navigate = useNavigate();

  const [reports, setReports] = useState([]);
  const [message, setMessage] = useState("");
  const [editingReport, setEditingReport] = useState(null);

  const token = localStorage.getItem("token");

  const fetchReports = useCallback(async () => {
    try {
      const response = await fetch(
        "http://localhost:5000/api/reports/myreports",
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      const data = await response.json();

      if (response.ok) {
        setReports(data);
      } else {
        setMessage(data.message || "Failed to fetch reports");
      }
    } catch (error) {
      setMessage("Server connection failed");
    }
  }, [token]);

  useEffect(() => {
    if (!token) {
      navigate("/login");
    } else {
      fetchReports();
    }
  }, [token, navigate, fetchReports]);

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this report?")) {
      return;
    }

    try {
      const response = await fetch(
        `http://localhost:5000/api/reports/${id}`,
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
      } else {
        setMessage(data.message || "Delete failed");
      }
    } catch (error) {
      setMessage("Server connection failed");
    }
  };

  const handleEdit = (report) => {
    setEditingReport({
      _id: report._id,
      area: report.area,
      landmark: report.landmark,
      description: report.description,
      wasteType: report.wasteType
    });

    setMessage("");
  };

  const handleChange = (e) => {
    setEditingReport({
      ...editingReport,
      [e.target.name]: e.target.value
    });
  };

  const handleUpdate = async (e) => {
    e.preventDefault();

    if (editingReport.description.trim().length < 10) {
      setMessage("Description must contain at least 10 characters.");
      return;
    }

    try {
      const response = await fetch(
        `http://localhost:5000/api/reports/${editingReport._id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify({
            area: editingReport.area,
            landmark: editingReport.landmark,
            description: editingReport.description,
            wasteType: editingReport.wasteType
          })
        }
      );

      const data = await response.json();

      if (response.ok) {
        setMessage("Report updated successfully!");
        setEditingReport(null);
        fetchReports();
      } else {
        setMessage(data.message || "Update failed");
      }
    } catch (error) {
      setMessage("Server connection failed");
    }
  };

  return (
    <div className="dashboard-page">
      <div className="dashboard-container">

        <h2 className="section-heading">My Waste Reports</h2>

        {message && <p className="dashboard-message">{message}</p>}

        {editingReport && (
          <div className="atelier-form-wrapper">
            <form
              className="atelier-session-form"
              onSubmit={handleUpdate}
            >
              <h3>Edit Waste Report</h3>

              <div className="form-grid">

                <div className="form-field">
                  <label>Area</label>
                  <input
                    type="text"
                    name="area"
                    value={editingReport.area}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-field">
                  <label>Landmark</label>
                  <input
                    type="text"
                    name="landmark"
                    value={editingReport.landmark}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-field">
                  <label>Description</label>
                  <textarea
                    name="description"
                    value={editingReport.description}
                    onChange={handleChange}
                    minLength="10"
                    required
                  />
                </div>

                <div className="form-field">
                  <label>Waste Type</label>
                  <select
                    name="wasteType"
                    value={editingReport.wasteType}
                    onChange={handleChange}
                    required
                  >
                    <option value="Household">Household</option>
                    <option value="Plastic">Plastic</option>
                    <option value="Construction">Construction</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

              </div>

              <button type="submit" className="atelier-submit">
                Save Changes
              </button>

              <button
                type="button"
                onClick={() => setEditingReport(null)}
              >
                Cancel
              </button>

            </form>
          </div>
        )}

        {reports.length === 0 ? (
          <p className="empty-state">No reports found.</p>
        ) : (
          <div style={{ overflowX: "auto" }}>
            <table border="1" cellPadding="10">
              <thead>
                <tr>
                  <th>Area</th>
                  <th>Landmark</th>
                  <th>Description</th>
                  <th>Waste Type</th>
                  <th>Status</th>
                  <th>Date</th>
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
                    <td>{report.status}</td>
                    <td>
                      {new Date(report.date).toLocaleDateString()}
                    </td>
                    <td>
                      {report.status === "Reported" ? (
                        <>
                          <button onClick={() => handleEdit(report)}>
                            Edit
                          </button>

                          {" "}

                          <button onClick={() => handleDelete(report._id)}>
                            Delete
                          </button>
                        </>
                      ) : (
                        "No actions available"
                      )}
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

export default MyReports;
