
import { useState } from "react";
import { Link } from "react-router-dom";

export default function Home() {
  const [message, setMessage] = useState("");

  function handleSignup(event) {
    event.preventDefault();

    setMessage(
      "Looking delicious! 👨‍🍳 Real account creation is coming soon."
    );
  }

  return (
    <div className="site-shell" id="top">

      {/* HEADER */}
      <header className="site-header">

        <Link
          to="/"
          className="brand"
          aria-label="Billy the Chef homepage"
        >
          <div className="brand-logo">
            <span className="logo-icon">👨‍🍳</span>

            <div className="logo-text">
              <span className="logo-billy">Billy</span>
              <span className="logo-chef">THE CHEF</span>
            </div>
          </div>
        </Link>

        <nav className="header-links">
          <Link to="/" className="nav-button home-button">
            🏠 Home
          </Link>

          <a href="#about" className="nav-button about-button">
            📖 About
          </a>

          <Link
            to="/login"
            className="nav-button login-nav-button"
          >
            🔐 Log In
          </Link>
        </nav>

      </header>

      {/* MOVING BANNER */}
      <div className="moving-banner">
        <div className="moving-banner-track">

          <span className="banner-text">
            🍳 WANT TO COOK? SIGN UP TODAY! 👨‍🍳
            LEARN TO COOK WITH BILLY! 🍕
          </span>

          <span className="banner-text" aria-hidden="true">
            🍳 WANT TO COOK? SIGN UP TODAY! 👨‍🍳
            LEARN TO COOK WITH BILLY! 🍕
          </span>

        </div>
      </div>

      {/* SIGN-UP SECTION */}
      <main className="signup-page">

        <div className="signup-decor decor-one">🥕</div>
        <div className="signup-decor decor-two">🍓</div>
        <div className="signup-decor decor-three">🥦</div>

        <section className="signup-card">

          <div className="signup-chef-icon">👨‍🍳</div>

          <h1>Join Billy's Kitchen!</h1>

          <p className="signup-subtitle">
            Your cooking adventure starts here.
            Create your chef profile!
          </p>

          <form
            className="signup-form"
            onSubmit={handleSignup}
          >

            <label htmlFor="chef-name">
              🧑‍🍳 Your Chef Name
            </label>

            <input
              id="chef-name"
              type="text"
              placeholder="e.g. SuperChef123"
              autoComplete="username"
              required
            />

            <label htmlFor="parent-email">
              ✉️ Parent or Guardian Email
            </label>

            <input
              id="parent-email"
              type="email"
              placeholder="parent@example.com"
              autoComplete="email"
              required
            />

            <label htmlFor="chef-password">
              🔒 Create a Password
            </label>

            <input
              id="chef-password"
              type="password"
              placeholder="Create your password"
              autoComplete="new-password"
              minLength={8}
              required
            />

            <button
              type="submit"
              className="signup-submit"
            >
              🚀 Start Cooking!
            </button>

          </form>

          {message && (
            <p className="signup-message" role="status">
              {message}
            </p>
          )}

          <p className="signup-login">
            Already a chef?{" "}
            <Link to="/login">Log in here!</Link>
          </p>

          <p className="signup-note">
            🛡️ A parent or guardian will need to
            help set up your account.
          </p>

        </section>

        <section className="signup-about" id="about">
          <h2>🍕 What's cooking?</h2>
          <p>
            Discover fun recipes, learn kitchen skills,
            and earn cooking achievements with Billy!
          </p>
        </section>

      </main>

      <footer className="site-footer">
        © 2026 Billy the Chef • Made for curious cooks!
      </footer>

    </div>
  );
}

