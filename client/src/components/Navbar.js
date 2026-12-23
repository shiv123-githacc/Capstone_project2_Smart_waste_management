
import React from "react";
import { Link, useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user") || "null");

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    navigate("/login");
    window.location.reload();
  };

  return (
    <nav className="atelier-navbar">

      <div className="brand-section">
        <div className="brand-icon">W</div>

        <div className="brand-text">
          <h2>Smart Waste Management</h2>
        </div>
      </div>

      <div className="navbar-right">

        {!user ? (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
          </>
        ) : (
          <>
            {user.role === "User" && (
              <>
                <Link to="/report">Report Garbage</Link>
                <Link to="/myreports">My Reports</Link>
              </>
            )}

            {user.role === "Admin" && (
              <Link to="/admin">Admin Dashboard</Link>
            )}

            <button
              className="logout-button"
              onClick={handleLogout}
            >
              Logout
            </button>
          </>
        )}

      </div>

    </nav>
  );
}

export default Navbar;
