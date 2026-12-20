
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Login.css";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();

    setMessage("");
    setLoading(true);

    try {
      const response = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ email, password })
      });

      const result = await response.json();

      if (!response.ok) {
        setMessage(result.message || "Login failed. Please check your details.");
        return;
      }

      // Store authentication details
      localStorage.setItem("warmconnectToken", result.token);
      localStorage.setItem("warmconnectUser", JSON.stringify(result.data));
      window.dispatchEvent(new Event("warmconnectAuthChanged"));
      setMessage("Login successful!");

      navigate("/dashboard");

    } catch (error) {
      setMessage("Unable to connect to the server. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="login-page">

      <div className="login-image">
        <div className="login-image-content">
          <h1>A Little Warmth<br />Can Change a Life.</h1>
          <p>
            Together, let's make winter warmer
            for every community.
          </p>
        </div>
      </div>

      <div className="login-form-section">

        <div className="login-card">

          <p className="login-tag">WELCOME BACK</p>

          <h2>Login to WarmConnect</h2>

          <p className="login-subtitle">
            Continue your journey of spreading warmth.
          </p>

          <form onSubmit={handleSubmit}>

            <label>Email Address</label>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <label>Password</label>
            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            {message && <p>{message}</p>}

            <button type="submit" disabled={loading}>
              {loading ? "Logging in..." : "Login"}
            </button>

          </form>

          <p className="login-register">
            Don't have an account?
            <Link to="/register"> Register</Link>
          </p>

        </div>

      </div>

    </div>
  );
}

export default Login;