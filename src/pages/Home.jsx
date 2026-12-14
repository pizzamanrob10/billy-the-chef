
import { useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../App.css";

const updates = [
  {
    version: "4.0",
    title: "🎄 Christmas Update",
    date: "December 19–20, 2026",
    status: "Coming Soon",
    features: [
      "20 new Christmas recipes",
      "Christmas website theme",
      "Falling snow animation",
      "Cooking games",
      "Read Aloud",
      "Christmas achievements",
      "Christmas countdown"
    ]
  },
  {
    version: "3.0",
    title: "🚀 Big Feature Update",
    date: "December 12–13, 2026",
    status: "Current Version",
    features: [
      "My Recipe Book",
      "Create and edit personal recipes",
      "Cooking Quiz",
      "Weekly Meal Planner",
      "Shopping List",
      "Recipe of the Day",
      "Dark Mode",
      "Cooking Unit Converter",
      "Update Log"
    ]
  },
  {
    version: "2.1",
    title: "🎡 Surprise Update",
    date: "December 8, 2026",
    status: "Released",
    features: [
      "Recipe Wheel",
      "Automatic update notifications",
      "Refresh website button",
      "Permanent notification dismissal"
    ]
  },
  {
    version: "2.0",
    title: "⭐ Cooking Tools Update",
    status: "Previous Version",
    features: [
      "Ingredient Finder",
      "Cooking Timer",
      "Favorite Recipes",
      "Ask Billy 2.0"
    ]
  },
  {
    version: "1.0",
    title: "👨‍🍳 Original Launch",
    date: "December 2026",
    status: "Original Version",
    features: [
      "Official launch of Billy the Chef",
      "Original homepage and dashboard",
      "Cooking School",
      "Recipe Finder",
      "Cooking Achievements",
      "Original Ask Billy chatbot",
      "Colorful website design"
    ]
  }
];

const newFeatures = [
  ["📖", "My Recipe Book", "/recipe-book"],
  ["🎮", "Cooking Quiz", "/cooking-quiz"],
  ["📅", "Meal Planner", "/meal-planner"],
  ["🛒", "Shopping List", "/shopping-list"],
  ["⭐", "Recipe of the Day", "/recipe-of-the-day"],
  ["🥄", "Cooking Unit Converter", "/unit-converter"],
  ["🌙", "Dark Mode", null]
];

const christmasFeatures = [
  ["🍪", "20 Christmas Recipes"],
  ["❄️", "Christmas Theme"],
  ["🎮", "Cooking Games"],
  ["🔊", "Read Aloud"],
  ["🏆", "Christmas Achievements"],
  ["🎅", "Christmas Countdown"]
];

const buttonStyle = {
  display: "inline-block",
  background: "#7938e8",
  color: "white",
  padding: "16px 22px",
  border: "none",
  borderRadius: "15px",
  fontWeight: "bold",
  fontSize: "17px",
  cursor: "pointer",
  textDecoration: "none"
};

// UPDATE LOG

function UpdateLog() {
  const dialogRef = useRef(null);

  return (
    <>

      <button
        type="button"
        style={{
          ...buttonStyle,
          width: "100%",
          marginTop: "15px"
        }}
        onClick={() => dialogRef.current?.showModal()}
      >
        📋 Update Log
      </button>

      <dialog
        ref={dialogRef}
        className="update-log-dialog"
        aria-labelledby="update-log-title"
        style={{
          position: "fixed",
          inset: 0,
          margin: "auto",
          width: "min(650px, calc(100% - 30px))",
          maxHeight: "85vh",
          boxSizing: "border-box",
          overflowY: "auto",
          background: "white",
          color: "#49316b",
          border: "3px solid #7938e8",
          borderRadius: "25px",
          padding: "25px",
          textAlign: "center"
        }}
      >

        <button
          type="button"
          aria-label="Close Update Log"
          onClick={() => dialogRef.current?.close()}
          style={{
            position: "absolute",
            top: "10px",
            right: "15px",
            background: "transparent",
            color: "#64748b",
            border: "none",
            fontSize: "32px",
            cursor: "pointer"
          }}
        >
          ×
        </button>

        <div style={{ fontSize: "50px" }}>📋</div>

        <h1 id="update-log-title">
          Billy the Chef Update Log
        </h1>

        <p>Explore the history of Billy the Chef!</p>

        {updates.map(update => (

          <section
            key={update.version}
            className="update-log-entry"
            style={{
              background: "#f4edff",
              border: "2px solid #ddcaff",
              borderRadius: "20px",
              padding: "22px",
              margin: "20px 0",
              textAlign: "left"
            }}
          >

            <span style={{
              display: "inline-block",
              background:
                update.status === "Coming Soon"
                  ? "#dc2626"
                  : "#16865d",
              color: "white",
              padding: "8px 15px",
              borderRadius: "20px",
              fontWeight: "bold",
              fontSize: "13px"
            }}>
              {update.status}
            </span>

            <h2>Version {update.version}</h2>
            <h3>{update.title}</h3>

            {update.date && (
              <p>📅 {update.date}</p>
            )}

            <ul>
              {update.features.map(feature => (
                <li
                  key={feature}
                  style={{
                    margin: "10px 0",
                    lineHeight: "1.5"
                  }}
                >
                  {feature}
                </li>
              ))}
            </ul>

          </section>

        ))}

        <button
          type="button"
          style={{ ...buttonStyle, width: "100%" }}
          onClick={() => dialogRef.current?.close()}
        >
          Close Update Log
        </button>

        <p style={{ fontSize: "13px" }}>
          Future updates and dates may change.
        </p>

      </dialog>

      <style>{`
        .update-log-dialog::backdrop {
          background: #00000090;
          backdrop-filter: blur(5px);
        }

        html[data-billy-theme="dark"]
        .update-log-dialog {
          background: #111827 !important;
          color: white !important;
        }

        html[data-billy-theme="dark"]
        .update-log-entry {
          background: #1e293b !important;
          color: white !important;
          border-color: #475569 !important;
        }
      `}</style>

    </>
  );
}

// MAIN HOMEPAGE

export default function Home() {
  const navigate = useNavigate();

  const sectionStyle = {
    borderRadius: "25px",
    padding: "30px",
    margin: "25px auto",
    width: "min(850px, 100%)",
    boxSizing: "border-box",
    textAlign: "center"
  };

  const gridStyle = {
    display: "grid",
    gridTemplateColumns:
      "repeat(auto-fit, minmax(min(180px, 100%), 1fr))",
    gap: "15px",
    marginTop: "25px"
  };

  const cardStyle = {
    display: "block",
    background: "white",
    borderRadius: "18px",
    padding: "22px",
    color: "#49316b",
    textDecoration: "none"
  };

  const bannerText =
    "🎉 UPDATE 3.0 IS LIVE! " +
    "📖 MY RECIPE BOOK! " +
    "🎮 COOKING QUIZ! " +
    "📅 MEAL PLANNER! " +
    "🎄 CHRISTMAS UPDATE COMING SOON!";

  return (
    <div className="site-shell" id="top">

      <div className="update-banner">
        <h2>🎉 UPDATE 3.0 IS LIVE!</h2>
        <p>Create your own recipes with My Recipe Book!</p>
        <p>🎄 Christmas Update 4.0 is coming soon!</p>
      </div>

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

      <div className="moving-banner">

        <div className="moving-banner-track">

          <span className="banner-text">
            {bannerText}
          </span>

          <span
            className="banner-text"
            aria-hidden="true"
          >
            {bannerText}
          </span>

        </div>

      </div>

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

          <div style={{
            fontSize: "45px",
            margin: "25px 0"
          }}>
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

            <UpdateLog />

          </div>

          <p className="signup-note">
            ✨ No account needed. Just start cooking!
          </p>

          <p className="signup-note">
            🛡️ Always ask a grown-up for help
            in the kitchen.
          </p>

        </section>

        <section
          className="signup-about"
          id="about"
        >

          <h2>🍕 What's Cooking?</h2>

          <p>
            Discover delicious recipes, learn cooking
            skills, create your own recipes, play quizzes
            and earn achievements with Billy!
          </p>

        </section>

        {/* MY RECIPE BOOK */}

        <section
          className="release-card"
          style={{
            ...sectionStyle,
            background: "#eee0ff",
            color: "#57309b"
          }}
        >

          <div style={{ fontSize: "70px" }}>📖</div>

          <h2>Introducing My Recipe Book!</h2>

          <p>
            Become a creative chef by writing,
            saving and printing your own recipes!
          </p>

          <p>
            Your recipes are saved on your browser.
            No account required!
          </p>

          <Link
            to="/recipe-book"
            style={buttonStyle}
          >
            📖 Open My Recipe Book
          </Link>

        </section>

        {/* UPDATE 3.0 */}

        <section
          className="release-card"
          style={{
            ...sectionStyle,
            background:
              "linear-gradient(135deg, #d7f5e4, #dcecff)",
            color: "#245747"
          }}
        >

          <span style={{
            background: "#16865d",
            color: "white",
            padding: "10px 20px",
            borderRadius: "30px",
            fontWeight: "bold",
            display: "inline-block"
          }}>
            ✅ AVAILABLE NOW
          </span>

          <h2>🎉 What's New in Update 3.0?</h2>

          <p>
            Explore seven new cooking features
            and our brand-new Update Log!
          </p>

          <div style={gridStyle}>

            {newFeatures.map(([emoji, name, path]) => {

              const content = (
                <>
                  <div style={{ fontSize: "50px" }}>
                    {emoji}
                  </div>

                  <h3>{name}</h3>

                  <p>
                    {path
                      ? "Explore Now"
                      : "Use the Dark Mode button!"}
                  </p>
                </>
              );

              return path ? (
                <Link
                  key={name}
                  to={path}
                  className="release-feature"
                  style={cardStyle}
                >
                  {content}
                </Link>
              ) : (
                <div
                  key={name}
                  className="release-feature"
                  style={cardStyle}
                >
                  {content}
                </div>
              );
            })}

          </div>

        </section>

        {/* RECIPE WHEEL */}

        <section
          className="release-card"
          style={{
            ...sectionStyle,
            background: "#eee0ff",
            color: "#57309b"
          }}
        >

          <div style={{ fontSize: "65px" }}>🎡</div>

          <h2>Billy's Recipe Wheel</h2>

          <p>
            Can't decide what to cook?
            Spin the wheel for a delicious surprise!
          </p>

          <Link
            to="/recipe-wheel"
            style={buttonStyle}
          >
            🎡 Spin the Wheel!
          </Link>

        </section>

        {/* CHRISTMAS UPDATE */}

        <section
          className="release-card"
          style={{
            ...sectionStyle,
            background:
              "linear-gradient(135deg, #d7f5e4, #ffe4e4)",
            color: "#166534",
            border: "3px solid #dc2626"
          }}
        >

          <span style={{
            background: "#dc2626",
            color: "white",
            padding: "10px 20px",
            borderRadius: "30px",
            display: "inline-block",
            fontWeight: "bold"
          }}>
            🎁 COMING SOON
          </span>

          <div style={{
            fontSize: "65px",
            marginTop: "20px"
          }}>
            🎄 🎅 🎁
          </div>

          <h2>Christmas Update 4.0</h2>

          <h3>
            Christmas is coming to Billy's Kitchen!
          </h3>

          <p>
            Celebrate the holidays with festive recipes,
            games and exciting surprises!
          </p>

          <div style={gridStyle}>

            {christmasFeatures.map(([emoji, name]) => (

              <div
                key={name}
                className="release-feature"
                style={cardStyle}
              >

                <div style={{ fontSize: "45px" }}>
                  {emoji}
                </div>

                <h3>{name}</h3>

                <p style={{
                  color: "#dc2626",
                  fontWeight: "bold",
                  fontSize: "13px"
                }}>
                  COMING SOON
                </p>

              </div>

            ))}

          </div>

          <div style={{
            background: "#166534",
            color: "white",
            borderRadius: "20px",
            padding: "25px",
            marginTop: "25px"
          }}>

            <h2 style={{ color: "#ffe68a" }}>
              📅 Coming Next Weekend!
            </h2>

            <h2 style={{ color: "white" }}>
              December 19–20, 2026
            </h2>

            <p style={{ color: "white" }}>
              Get ready for a delicious Christmas!
            </p>

          </div>

        </section>

      </main>

      <footer className="site-footer">
        © 2026 Billy the Chef • Version 3.0 •
        Made for curious cooks!
      </footer>

    </div>
  );
}
