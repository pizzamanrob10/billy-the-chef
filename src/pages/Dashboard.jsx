
import { Link } from "react-router-dom";
import "../App.css";

const features = [
  {
    emoji: "🎓",
    title: "Cooking School",
    description: "Learn new cooking skills!",
    path: "/cooking-school",
    button: "🎓 Start Learning",
    color: "#dcecff"
  },
  {
    emoji: "🍕",
    title: "Recipe Finder",
    description: "Discover delicious recipes!",
    path: "/recipes",
    button: "🍕 Find Recipes",
    color: "#fff0cd"
  },
  {
    emoji: "🥕",
    title: "Ingredient Finder",
    description: "Find recipes using your ingredients!",
    path: "/ingredient-finder",
    button: "🥕 Find Ingredients",
    color: "#e4f8dc"
  },
  {
    emoji: "⏱️",
    title: "Cooking Timer",
    description: "Keep track of cooking time!",
    path: "/cooking-timer",
    button: "⏱️ Start Timer",
    color: "#ffe5c5"
  },
  {
    emoji: "❤️",
    title: "Favorite Recipes",
    description: "Save your favorite recipes!",
    path: "/favorites",
    button: "❤️ My Favorites",
    color: "#ffe0ed"
  },
  {
    emoji: "🏆",
    title: "Cooking Achievements",
    description: "Earn badges and achievements!",
    path: "/achievements",
    button: "🏆 View Achievements",
    color: "#fff1b8"
  },
  {
    emoji: "🤖",
    title: "Ask Billy 2.0",
    description: "Ask Billy cooking questions!",
    path: "/ask-billy",
    button: "🤖 Chat with Billy",
    color: "#dceaff"
  },
  {
    emoji: "🎡",
    title: "Recipe Wheel",
    description: "Spin to discover a random recipe!",
    path: "/recipe-wheel",
    button: "🎡 Spin the Wheel",
    color: "#eee0ff"
  },
  {
    emoji: "🥄",
    title: "Cooking Unit Converter",
    description: "Convert cooking measurements instantly!",
    path: "/unit-converter",
    button: "🥄 Convert Units",
    color: "#d7f5e4",
    isNew: true
  },
  {
    emoji: "🎮",
    title: "Cooking Quiz",
    description: "Test your cooking knowledge!",
    path: "/cooking-quiz",
    button: "🎮 Play Quiz",
    color: "#dcecff",
    isNew: true
  },
  {
    emoji: "📅",
    title: "Meal Planner",
    description: "Plan your meals for the week!",
    path: "/meal-planner",
    button: "📅 Plan My Meals",
    color: "#d7f5e4",
    isNew: true
  },
  {
    emoji: "🛒",
    title: "Shopping List",
    description: "Create your own shopping list!",
    path: "/shopping-list",
    button: "🛒 Start Shopping",
    color: "#fff0cd",
    isNew: true
  },
  {
    emoji: "⭐",
    title: "Recipe of the Day",
    description: "Discover a new recipe every day!",
    path: "/recipe-of-the-day",
    button: "⭐ Today's Recipe",
    color: "#ffe8a3",
    isNew: true
  },
  {
    emoji: "📖",
    title: "My Recipe Book",
    description: "Create and save your own delicious recipes!",
    path: "/recipe-book",
    button: "📖 Open My Recipe Book",
    color: "#eee0ff",
    isNew: true
  }
];

export default function Dashboard() {
  return (
    <div className="dashboard-page">

      <header className="dashboard-header">

        <Link to="/" className="dashboard-brand">
          👨‍🍳 Billy the Chef
        </Link>

        <Link to="/" className="dashboard-home">
          🏠 Home
        </Link>

      </header>

      <div className="update-banner">
        <h2>🎉 UPDATE 3.0 IS LIVE!</h2>
        <p>Try our brand-new My Recipe Book!</p>
        <p>🎄 Christmas Update 4.0 is coming soon!</p>
      </div>

      <main className="dashboard-main">

        <section className="dashboard-welcome">

          <h1>Welcome to Billy's Kitchen! 🍳</h1>

          <p>
            Choose from {features.length} exciting
            cooking features!
          </p>

          <p>🌙 Try our new Dark Mode button!</p>

        </section>

        <section className="dashboard-grid">

          {features.map(feature => (

            <div
              key={feature.path}
              className="dashboard-card"
              style={{ background: feature.color }}
            >

              {feature.isNew && (
                <span style={{
                  display: "inline-block",
                  background: "#7938e8",
                  color: "white",
                  padding: "7px 12px",
                  borderRadius: "20px",
                  fontSize: "12px",
                  fontWeight: "bold",
                  marginBottom: "10px"
                }}>
                  ✨ NEW IN 3.0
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

        <section
          className="release-card"
          style={{
            background: "#d7f5e4",
            border: "3px solid #dc2626",
            borderRadius: "25px",
            padding: "30px",
            marginTop: "35px",
            textAlign: "center",
            color: "#166534"
          }}
        >

          <div style={{ fontSize: "65px" }}>
            🎄 🎅 🎁
          </div>

          <h2>Christmas Update 4.0</h2>

          <p>Coming December 19–20, 2026!</p>

          <p>
            Christmas recipes, cooking games,
            festive decorations and more!
          </p>

        </section>

      </main>

      <footer className="site-footer">
        © 2026 Billy the Chef • Version 3.0
      </footer>

    </div>
  );
}
