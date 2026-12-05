
import { Link, useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="site-shell" id="top">

      {/* UPDATE ANNOUNCEMENT */}
      <div className="update-banner">

        <h2>🎉 UPDATE 2.0 IS LIVE!</h2>

        <p>
          🚀 Update 3.0 is coming next weekend!
        </p>

      </div>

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

          <Link
            to="/"
            className="nav-button home-button"
          >
            🏠 Home
          </Link>

          <a
            href="#about"
            className="nav-button about-button"
            onClick={event => {
              event.preventDefault();

              document.getElementById("about")
                ?.scrollIntoView({
                  behavior: "smooth"
                });
            }}
          >
            📖 About
          </a>

          <Link
            to="/dashboard"
            className="nav-button login-nav-button"
          >
            🍳 Dashboard
          </Link>

        </nav>

      </header>

      {/* MOVING BANNER */}
      <div className="moving-banner">

        <div className="moving-banner-track">

          <span className="banner-text">
            🍳 READY TO COOK? START TODAY! 👨‍🍳
            LEARN TO COOK WITH BILLY! 🍕
          </span>

          <span
            className="banner-text"
            aria-hidden="true"
          >
            🍳 READY TO COOK? START TODAY! 👨‍🍳
            LEARN TO COOK WITH BILLY! 🍕
          </span>

        </div>

      </div>

      {/* MAIN PAGE */}
      <main className="signup-page">

        <div className="signup-decor decor-one">
          🥕
        </div>

        <div className="signup-decor decor-two">
          🍓
        </div>

        <div className="signup-decor decor-three">
          🥦
        </div>

        {/* WELCOME CARD */}
        <section className="signup-card">

          <div className="signup-chef-icon">
            👨‍🍳
          </div>

          <h1>Welcome to Billy's Kitchen!</h1>

          <p className="signup-subtitle">
            Your delicious cooking adventure starts here!
            Learn, cook, and have fun with Billy!
          </p>

          <div
            style={{
              fontSize: "45px",
              margin: "25px 0"
            }}
          >
            🍕 🥞 🍪 🧁
          </div>

          <div className="signup-form">

            <button
              type="button"
              className="signup-submit"
              onClick={() => navigate("/dashboard")}
            >
              🚀 Start Cooking!
            </button>

          </div>

          <p className="signup-note">
            ✨ No account needed. Just start cooking!
          </p>

          <p className="signup-note">
            🛡️ Always ask a grown-up for help
            in the kitchen.
          </p>

        </section>

        {/* ABOUT SECTION */}
        <section className="signup-about" id="about">

          <h2>🍕 What's cooking?</h2>

          <p>
            Discover 66 delicious recipes, learn kitchen
            skills, and earn cooking achievements
            with Billy!
          </p>

        </section>

        {/* UPDATE 2.0 FEATURES */}
        <section className="release-card release-live">

          <span className="release-label live-label">
            ✅ AVAILABLE NOW
          </span>

          <h2>🎉 What's New in Update 2.0?</h2>

          <p>
            Four exciting new features are here!
          </p>

          <div className="release-grid">

            <Link
              to="/ingredient-finder"
              className="release-feature"
            >
              <span>🥕</span>
              <strong>Ingredient Finder</strong>
            </Link>

            <Link
              to="/cooking-timer"
              className="release-feature"
            >
              <span>⏱️</span>
              <strong>Cooking Timer</strong>
            </Link>

            <Link
              to="/favorites"
              className="release-feature"
            >
              <span>❤️</span>
              <strong>Favorite Recipes</strong>
            </Link>

            <Link
              to="/ask-billy"
              className="release-feature"
            >
              <span>🤖</span>
              <strong>Ask Billy 2.0</strong>
            </Link>

          </div>

        </section>

        {/* UPDATE 3.0 COMING SOON */}
        <section className="release-card release-upcoming">

          <span className="release-label upcoming-label">
            🚀 COMING SOON
          </span>

          <h2>Update 3.0</h2>

          <p className="release-description">
            Get ready for our next exciting update!
          </p>

          <div className="release-grid">

            <div className="release-feature">
              <span>🎬</span>
              <strong>Cooking Videos</strong>
            </div>

            <div className="release-feature">
              <span>🎮</span>
              <strong>Cooking Quiz</strong>
            </div>

            <div className="release-feature">
              <span>📅</span>
              <strong>Meal Planner</strong>
            </div>

            <div className="release-feature">
              <span>🛒</span>
              <strong>Shopping List</strong>
            </div>

            <div className="release-feature">
              <span>⭐</span>
              <strong>Recipe of the Day</strong>
            </div>

            <div className="release-feature">
              <span>🌙</span>
              <strong>Dark Mode</strong>
            </div>

          </div>

          <div className="release-date">

            <h3>📅 Coming Next Weekend!</h3>

            <p>December 12–13, 2026</p>

            <p>Stay tuned, chefs! 😊</p>

          </div>

        </section>

      </main>

      {/* FOOTER */}
      <footer className="site-footer">

        © 2026 Billy the Chef • Version 2.0
        • Made for curious cooks!

      </footer>

    </div>
  );
}
