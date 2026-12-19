
import { useState } from "react";
import { Link } from "react-router-dom";
import "./Login.css";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    alert("Login authentication will be connected with the backend soon!");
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

            <button type="submit">
              Login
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
