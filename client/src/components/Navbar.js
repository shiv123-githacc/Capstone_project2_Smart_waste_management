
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
    <nav>
      <h2>Smart Waste Management</h2>

      {!user ? (
        <>
          <Link to="/login">Login</Link>{" | "}
          <Link to="/register">Register</Link>
        </>
      ) : (
        <>
          {user.role === "User" && (
            <>
              <Link to="/report">Report Garbage</Link>{" | "}
              <Link to="/myreports">My Reports</Link>
            </>
          )}

          {user.role === "Admin" && (
            <Link to="/admin">Admin Dashboard</Link>
          )}

          {" | "}

          <button onClick={handleLogout}>Logout</button>
        </>
      )}
    </nav>
  );
}

export default Navbar;
