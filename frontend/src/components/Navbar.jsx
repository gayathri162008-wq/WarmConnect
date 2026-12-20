import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("warmconnectUser")) || null;
    } catch {
      return null;
    }
  });

  const navigate = useNavigate();

  useEffect(() => {
    const updateUser = () => {
      try {
        setUser(JSON.parse(localStorage.getItem("warmconnectUser")) || null);
      } catch {
        setUser(null);
      }
    };

    window.addEventListener("warmconnectAuthChanged", updateUser);

    return () => {
      window.removeEventListener("warmconnectAuthChanged", updateUser);
    };
  }, []);

  function handleLogout() {
    localStorage.removeItem("warmconnectToken");
    localStorage.removeItem("warmconnectUser");

    setUser(null);
    navigate("/login");
  }

  const role = user?.role
    ? user.role.toUpperCase()
    : "";

  return (
    <nav className="navbar">

      <h2 className="logo">WarmConnect</h2>

      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/donate">Donate</Link>
        <Link to="/find-help">Find Help</Link>
        <Link to="/dashboard">Dashboard</Link>
        <Link to="/ngo-portal">NGO Portal</Link>
        <Link to="/about">About</Link>
      </div>

      <div className="nav-buttons">

        {user ? (
          <>
            <span className="role-badge">
              {role}
            </span>

            <button
              className="logout-btn"
              onClick={handleLogout}
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login" className="login-btn">
              Login
            </Link>

            <Link to="/register" className="register-btn">
              Register
            </Link>
          </>
        )}

      </div>

    </nav>
  );
}

export default Navbar;