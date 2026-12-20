
import React, { useEffect, useState, useCallback } from "react";import { useNavigate } from "react-router-dom";

function MyReports() {
  const navigate = useNavigate();

  const [reports, setReports] = useState([]);
  const [message, setMessage] = useState("");

  const token = localStorage.getItem("token");

  const fetchReports = useCallback(async () => {
  try {
    const response = await fetch(
      "http://localhost:5000/api/reports/myreports",
      {
        headers: {
          "Authorization": `Bearer ${token}`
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
            "Authorization": `Bearer ${token}`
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

  const handleEdit = async (report) => {
    const newArea = window.prompt("Enter updated area:", report.area);

    if (newArea === null || !newArea.trim()) {
      return;
    }

    const newLandmark = window.prompt(
      "Enter updated landmark:",
      report.landmark
    );

    if (newLandmark === null || !newLandmark.trim()) {
      return;
    }

    const newDescription = window.prompt(
      "Enter updated description:",
      report.description
    );

    if (newDescription === null || newDescription.trim().length < 10) {
      alert("Description must contain at least 10 characters.");
      return;
    }

    const newWasteType = window.prompt(
      "Enter waste type (Household, Plastic, Construction, Other):",
      report.wasteType
    );

    if (
      newWasteType === null ||
      !["Household", "Plastic", "Construction", "Other"].includes(newWasteType)
    ) {
      alert("Please enter a valid waste type.");
      return;
    }

    try {
      const response = await fetch(
        `http://localhost:5000/api/reports/${report._id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`
          },
          body: JSON.stringify({
            area: newArea,
            landmark: newLandmark,
            description: newDescription,
            wasteType: newWasteType
          })
        }
      );

      const data = await response.json();

      if (response.ok) {
        setMessage("Report updated successfully!");
        fetchReports();
      } else {
        setMessage(data.message || "Update failed");
      }
    } catch (error) {
      setMessage("Server connection failed");
    }
  };

  return (
    <div>
      <h2>My Waste Reports</h2>

      <p>{message}</p>

      {reports.length === 0 ? (
        <p>No reports found.</p>
      ) : (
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
      )}
    </div>
  );
}

export default MyReports;
