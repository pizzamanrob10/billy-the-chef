
import { Link } from "react-router-dom";
import "../App.css";

const features = [
  {
    emoji: "🎓",
    title: "Cooking School",
    description: "Learn new cooking skills step by step!",
    path: "/cooking-school",
    button: "🎓 Start Learning",
    color: "#dcecff"
  },
  {
    emoji: "🍕",
    title: "Recipe Finder",
    description: "Discover delicious recipes with Billy!",
    path: "/recipes",
    button: "🍕 Find Recipes",
    color: "#fff0cd"
  },
  {
    emoji: "🥕",
    title: "Ingredient Finder",
    description: "Find recipes using ingredients you have!",
    path: "/ingredient-finder",
    button: "🥕 Find Ingredients",
    color: "#e4f8dc"
  },
  {
    emoji: "⏱️",
    title: "Cooking Timer",
    description: "Keep track of your cooking time!",
    path: "/cooking-timer",
    button: "⏱️ Start Timer",
    color: "#ffe5c5"
  },
  {
    emoji: "❤️",
    title: "Favorite Recipes",
    description: "Save all your favorite recipes!",
    path: "/favorites",
    button: "❤️ My Favorites",
    color: "#ffe0ed"
  },
  {
    emoji: "🏆",
    title: "Cooking Achievements",
    description: "Earn badges and celebrate your progress!",
    path: "/achievements",
    button: "🏆 View Achievements",
    color: "#fff1b8"
  },
  {
    emoji: "🤖",
    title: "Ask Billy 2.0",
    description: "Ask cooking questions and find recipes!",
    path: "/ask-billy",
    button: "🤖 Chat with Billy",
    color: "#dceaff"
  },
  {
    emoji: "🎡",
    title: "Recipe Wheel",
    description: "Spin the wheel to discover a delicious recipe!",
    path: "/recipe-wheel",
    button: "🎡 Spin the Wheel",
    color: "#eee0ff",
    isNew: true
  }
];

export default function Dashboard() {
  return (
    <div className="dashboard-page">

      {/* HEADER */}

      <header className="dashboard-header">

        <Link to="/" className="dashboard-brand">
          👨‍🍳 Billy the Chef
        </Link>

        <Link to="/" className="dashboard-home">
          🏠 Home
        </Link>

      </header>

      {/* UPDATE BANNER */}

      <div
        style={{
          background: "linear-gradient(135deg, #7938e8, #bc258d)",
          color: "white",
          padding: "20px",
          textAlign: "center"
        }}
      >
        <h2 style={{ color: "white", margin: "0 0 10px" }}>
          🎉 UPDATE 2.1 IS HERE!
        </h2>

        <p style={{ color: "white", margin: 0 }}>
          Try our brand-new Recipe Wheel!
        </p>
      </div>

      {/* MAIN DASHBOARD */}

      <main className="dashboard-main">

        <section className="dashboard-welcome">

          <h1>Welcome to Billy's Kitchen! 🍳</h1>

          <p>
            Ready for a delicious adventure?
            Choose what you'd like to do today!
          </p>

        </section>

        {/* FEATURE CARDS */}

        <section className="dashboard-grid">

          {features.map(feature => (

            <div
              key={feature.path}
              className="dashboard-card"
              style={{
                background: feature.color,
                position: "relative"
              }}
            >

              {feature.isNew && (

                <span
                  style={{
                    background: "#7938e8",
                    color: "white",
                    padding: "7px 12px",
                    borderRadius: "20px",
                    fontSize: "12px",
                    fontWeight: "bold",
                    display: "inline-block",
                    marginBottom: "10px"
                  }}
                >
                  ✨ NEW IN 2.1
                </span>

              )}

              <div className="dashboard-emoji">
                {feature.emoji}
              </div>

              <h2>{feature.title}</h2>

              <p>{feature.description}</p>

              <Link
                to={feature.path}
                className="school-start-link"
              >
                {feature.button}
              </Link>

            </div>

          ))}

        </section>

        {/* UPCOMING UPDATE */}

        <section
          style={{
            background: "#eee0ff",
            borderRadius: "25px",
            padding: "30px",
            marginTop: "35px",
            textAlign: "center",
            color: "#57309b"
          }}
        >

          <h2>🚀 Update 3.0 Coming Soon!</h2>

          <p>
            Six exciting new features are coming
            December 12–13, 2026!
          </p>

          <p>Stay tuned, chefs!</p>

        </section>

      </main>

      {/* FOOTER */}

      <footer
        style={{
          background: "white",
          padding: "20px",
          textAlign: "center",
          color: "#7138c7"
        }}
      >
        © 2026 Billy the Chef • Version 2.1
      </footer>

    </div>
  );
}
