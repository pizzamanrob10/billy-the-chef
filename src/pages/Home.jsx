
import { Link, useNavigate } from "react-router-dom";
import "../App.css";

export default function Home() {

  const navigate = useNavigate();

  return (
    <div className="site-shell" id="top">

      {/* UPDATE ANNOUNCEMENT */}

      <div className="update-banner">
        <h2>🎉 UPDATE 2.1 IS HERE!</h2>
        <p>🎡 Try our brand-new Recipe Wheel!</p>
        <p>🚀 Update 3.0 is coming this weekend!</p>
      </div>

      {/* WEBSITE HEADER */}

      <header className="site-header">

        <Link to="/" className="brand">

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
            🎉 UPDATE 2.1 IS HERE! 🎡 SPIN THE
            RECIPE WHEEL! 🍕 START COOKING TODAY!
          </span>

          <span
            className="banner-text"
            aria-hidden="true"
          >
            🎉 UPDATE 2.1 IS HERE! 🎡 SPIN THE
            RECIPE WHEEL! 🍕 START COOKING TODAY!
          </span>

        </div>

      </div>

      {/* MAIN HOMEPAGE */}

      <main className="signup-page">

        <div className="signup-decor decor-one">🥕</div>
        <div className="signup-decor decor-two">🍓</div>
        <div className="signup-decor decor-three">🥦</div>

        <section className="signup-card">

          <div className="signup-chef-icon">
            👨‍🍳
          </div>

          <h1>Welcome to Billy's Kitchen!</h1>

          <p className="signup-subtitle">
            Your delicious cooking adventure starts
            here! Learn, cook and have fun with Billy!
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

        {/* ABOUT */}

        <section
          className="signup-about"
          id="about"
        >

          <h2>🍕 What's Cooking?</h2>

          <p>
            Discover delicious recipes, learn kitchen
            skills, earn achievements and have fun
            with Billy the Chef!
          </p>

        </section>

        {/* UPDATE 2.1 */}

        <section
          className="release-card release-live"
          style={{
            background: "linear-gradient(135deg, #eee0ff, #ffe1f1)",
            borderRadius: "25px",
            padding: "30px",
            margin: "25px auto",
            width: "min(750px, 100%)",
            boxSizing: "border-box",
            textAlign: "center",
            color: "#57309b"
          }}
        >

          <span
            style={{
              display: "inline-block",
              background: "#7938e8",
              color: "white",
              padding: "10px 20px",
              borderRadius: "30px",
              fontWeight: "bold"
            }}
          >
            ✨ AVAILABLE NOW
          </span>

          <h2>🎉 Update 2.1 — Surprise Update!</h2>

          <p>Released December 8, 2026</p>

          <div style={{ fontSize: "100px" }}>
            🎡
          </div>

          <h2>Billy's Recipe Wheel</h2>

          <p>
            Can't decide what to cook? Spin our
            brand-new Recipe Wheel and discover
            a delicious surprise!
          </p>

          <Link
            to="/recipe-wheel"
            style={{
              display: "inline-block",
              background: "#7938e8",
              color: "white",
              padding: "17px 30px",
              borderRadius: "15px",
              textDecoration: "none",
              fontWeight: "bold",
              marginTop: "15px"
            }}
          >
            🎡 SPIN THE WHEEL!
          </Link>

        </section>

        {/* UPDATE 2.0 FEATURES */}

        <section
          className="release-card release-live"
          style={{
            background: "#e4f8dc",
            borderRadius: "25px",
            padding: "30px",
            margin: "25px auto",
            width: "min(750px, 100%)",
            boxSizing: "border-box",
            textAlign: "center"
          }}
        >

          <h2>⭐ Explore Update 2.0</h2>

          <p>Enjoy these existing cooking features!</p>

          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fit, minmax(min(150px, 100%), 1fr))",
              gap: "15px"
            }}
          >

            {[
              {
                emoji: "🥕",
                name: "Ingredient Finder",
                path: "/ingredient-finder"
              },
              {
                emoji: "⏱️",
                name: "Cooking Timer",
                path: "/cooking-timer"
              },
              {
                emoji: "❤️",
                name: "Favorite Recipes",
                path: "/favorites"
              },
              {
                emoji: "🤖",
                name: "Ask Billy 2.0",
                path: "/ask-billy"
              }
            ].map(feature => (

              <Link
                key={feature.path}
                to={feature.path}
                style={{
                  background: "white",
                  borderRadius: "18px",
                  padding: "20px",
                  color: "#49316b",
                  textDecoration: "none",
                  fontWeight: "bold"
                }}
              >

                <div style={{ fontSize: "45px" }}>
                  {feature.emoji}
                </div>

                {feature.name}

              </Link>

            ))}

          </div>

        </section>

        {/* UPDATE 3.0 COMING SOON */}

        <section
          className="release-card release-upcoming"
          style={{
            background: "linear-gradient(135deg, #eee0ff, #dceaff)",
            borderRadius: "25px",
            padding: "30px",
            margin: "25px auto",
            width: "min(750px, 100%)",
            boxSizing: "border-box",
            textAlign: "center",
            color: "#57309b"
          }}
        >

          <span
            style={{
              display: "inline-block",
              background: "#7938e8",
              color: "white",
              padding: "10px 20px",
              borderRadius: "30px",
              fontWeight: "bold"
            }}
          >
            🚀 COMING SOON
          </span>

          <h2>Update 3.0</h2>

          <p>
            Our next big update brings six exciting
            new features!
          </p>

          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fit, minmax(min(160px, 100%), 1fr))",
              gap: "15px",
              marginTop: "25px"
            }}
          >

            {[
              ["🎬", "Cooking Videos"],
              ["🎮", "Cooking Quiz"],
              ["📅", "Meal Planner"],
              ["🛒", "Shopping List"],
              ["⭐", "Recipe of the Day"],
              ["🌙", "Dark Mode"]
            ].map(([emoji, name]) => (

              <div
                key={name}
                style={{
                  background: "white",
                  borderRadius: "18px",
                  padding: "20px"
                }}
              >

                <div style={{ fontSize: "45px" }}>
                  {emoji}
                </div>

                <strong>{name}</strong>

                <p
                  style={{
                    color: "#7938e8",
                    fontSize: "13px"
                  }}
                >
                  Coming Soon
                </p>

              </div>

            ))}

          </div>

          <div
            style={{
              background: "#7938e8",
              color: "white",
              borderRadius: "20px",
              padding: "25px",
              marginTop: "25px"
            }}
          >

            <h2 style={{ color: "#ffe68a" }}>
              📅 Coming This Weekend!
            </h2>

            <h3 style={{ color: "white" }}>
              December 12–13, 2026
            </h3>

            <p style={{ color: "white" }}>
              Get ready for more cooking adventures!
            </p>

          </div>

        </section>

        {/* CHRISTMAS UPDATE */}

        <section
          style={{
            background: "linear-gradient(135deg, #d7f5e4, #fff0dc)",
            borderRadius: "25px",
            padding: "30px",
            margin: "25px auto",
            width: "min(750px, 100%)",
            boxSizing: "border-box",
            textAlign: "center",
            color: "#166534"
          }}
        >

          <div style={{ fontSize: "65px" }}>
            🎄 🎁 🎅
          </div>

          <h2>Update 4.0 — Christmas Update</h2>

          <p>Festive recipes, decorations and surprises!</p>

          <strong>
            Planned for December 19–20, 2026
          </strong>

        </section>

      </main>

      {/* FOOTER */}

      <footer className="site-footer">
        © 2026 Billy the Chef • Version 2.1 •
        Made for curious cooks!
      </footer>

    </div>
  );
}
