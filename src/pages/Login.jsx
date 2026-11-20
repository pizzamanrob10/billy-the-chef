
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../App.css";

export default function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  function handleLogin(event) {
    event.preventDefault();
    setError("");

    if (!email.trim() || !password) {
      setError("Please enter your email and password!");
      return;
    }

    // Demo login only.
    // This does not verify a real account or password.
    localStorage.setItem("billyChefEmail", email);

    navigate("/dashboard");
  }

  return (
    <div className="login-page">

      {/* TOP MENU */}
      <nav className="login-menu">
        <Link to="/" className="login-menu-logo">
          👨‍🍳 Billy the Chef
        </Link>

        <Link to="/" className="login-menu-home">
          ← Back to Home 🏠
        </Link>
      </nav>

      {/* LOGIN CARD */}
      <div className="login-card">

        <h1>Welcome Back!</h1>

        <p>Log in to enter Billy's kitchen.</p>

        <form onSubmit={handleLogin}>

          <div>
            <label htmlFor="chef-email">
              📧 Email Address
            </label>

            <input
              id="chef-email"
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(event) =>
                setEmail(event.target.value)
              }
              autoComplete="email"
              required
            />
          </div>

          <div>
            <label htmlFor="chef-password">
              🔒 Password
            </label>

            <input
              id="chef-password"
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(event) =>
                setPassword(event.target.value)
              }
              autoComplete="current-password"
              required
            />
          </div>

          {error && (
            <p
              role="alert"
              style={{
                color: "#c62828",
                fontWeight: "bold",
                margin: 0,
              }}
            >
              {error}
            </p>
          )}

          <button type="submit">
            Log In →
          </button>

        </form>

        {/* CREATE ACCOUNT */}
        <div
          style={{
            marginTop: "30px",
            textAlign: "center",
          }}
        >
          <p style={{ marginBottom: "12px" }}>
            Don't have an account yet?
          </p>

          <button
            type="button"
            onClick={() => navigate("/")}
            style={{
              padding: "14px 28px",
              background: "#fff0d9",
              color: "#e76b1b",
              border: "2px solid #ffbc72",
              borderRadius: "14px",
              fontWeight: "bold",
              fontSize: "17px",
              cursor: "pointer",
            }}
          >
            Create Account ✨
          </button>
        </div>

      </div>
    </div>
  );
}
