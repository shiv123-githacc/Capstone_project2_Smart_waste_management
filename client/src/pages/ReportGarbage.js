
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function ReportGarbage() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    area: "",
    landmark: "",
    description: "",
    wasteType: "Household"
  });

  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const token = localStorage.getItem("token");

    if (!token) {
      navigate("/login");
      return;
    }

    try {
      const response = await fetch(
        "http://localhost:5000/api/reports",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify(formData)
        }
      );

      const data = await response.json();

      if (response.ok) {
        setMessage("Waste report submitted successfully!");

        setFormData({
          area: "",
          landmark: "",
          description: "",
          wasteType: "Household"
        });
      } else {
        setMessage(data.message || "Report submission failed");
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
            <p className="section-eyebrow">COMMUNITY CLEANLINESS</p>
            <h2>Report Garbage</h2>
            <p>Help keep your surroundings clean by reporting waste.</p>
          </div>
        </div>

        <div className="atelier-form-wrapper">
          <form
            className="atelier-session-form"
            onSubmit={handleSubmit}
          >

            <h3 className="section-heading">Waste Report Details</h3>

            <div className="form-grid">

              <div className="form-field">
                <label>Area</label>
                <input
                  type="text"
                  name="area"
                  placeholder="Enter area"
                  value={formData.area}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-field">
                <label>Landmark</label>
                <input
                  type="text"
                  name="landmark"
                  placeholder="Enter landmark"
                  value={formData.landmark}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-field">
                <label>Description</label>
                <textarea
                  name="description"
                  placeholder="Describe the waste problem (minimum 10 characters)"
                  value={formData.description}
                  onChange={handleChange}
                  minLength="10"
                  required
                />
              </div>

              <div className="form-field">
                <label>Waste Type</label>
                <select
                  name="wasteType"
                  value={formData.wasteType}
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
              Submit Report
            </button>

            {message && (
              <p className="dashboard-message">{message}</p>
            )}

          </form>
        </div>

      </div>
    </div>
  );
}

export default ReportGarbage;
