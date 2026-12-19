
import { useState } from "react";
import { Link } from "react-router-dom";
import "./Register.css";

function Register() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    role: "",
  });

  function handleChange(e) {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    alert("Registration will be connected to the backend soon!");

    setFormData({
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
      role: "",
    });
  }

  return (
    <div className="register-page">

      <div className="register-image">
        <div className="register-image-content">
          <h1>Together, We Can<br />Spread Warmth.</h1>
          <p>
            Be a part of a community that believes
            everyone deserves warmth and care.
          </p>
        </div>
      </div>

      <div className="register-form-section">

        <div className="register-card">

          <p className="register-tag">JOIN OUR COMMUNITY</p>

          <h2>Create Your Account</h2>

          <p className="register-subtitle">
            Start making a difference with WarmConnect.
          </p>

          <form onSubmit={handleSubmit}>

            <label>Full Name</label>
            <input
              type="text"
              name="name"
              placeholder="Enter your full name"
              value={formData.name}
              onChange={handleChange}
              required
            />

            <label>Email Address</label>
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
              required
            />

            <label>Password</label>
            <input
              type="password"
              name="password"
              placeholder="Create a password"
              value={formData.password}
              onChange={handleChange}
              minLength="6"
              required
            />

            <label>Confirm Password</label>
            <input
              type="password"
              name="confirmPassword"
              placeholder="Confirm your password"
              value={formData.confirmPassword}
              onChange={handleChange}
              minLength="6"
              required
            />

            <label>Account Type</label>
            <select
              name="role"
              value={formData.role}
              onChange={handleChange}
              required
            >
              <option value="">Select account type</option>
              <option value="Donor">Donor</option>
              <option value="NGO">NGO</option>
              <option value="Volunteer">Volunteer</option>
            </select>

            <button type="submit">
              Create Account
            </button>

          </form>

          <p className="register-login">
            Already have an account?
            <Link to="/login"> Login</Link>
          </p>

        </div>

      </div>

    </div>
  );
}

export default Register;
