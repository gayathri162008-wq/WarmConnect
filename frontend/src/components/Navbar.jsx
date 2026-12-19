
import { Link } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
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
        {/* <Link to="/ngo-portal">NGO Portal</Link> */}
        <Link to="/login" className="login-btn">
          Login
        </Link>


        <Link to="/register" className="register-btn">
          Register
        </Link>
      </div>

    </nav>
  );
}

export default Navbar;
