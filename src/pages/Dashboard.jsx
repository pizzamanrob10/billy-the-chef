
import { Link } from "react-router-dom";
import "../App.css";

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

      <main className="dashboard-main">
        <section className="dashboard-welcome">
          <h1>Welcome to Billy's Kitchen! 🍳</h1>
          <p>
            Ready for a delicious adventure?
            Choose what you'd like to do today!
          </p>
        </section>

        <section className="dashboard-grid">

<div className="dashboard-card school-card">
  <div className="dashboard-emoji">🎓</div>

  <h2>Cooking School</h2>

  <p>
    Learn new cooking skills step by step!
  </p>

  <Link
    to="/cooking-school"
    className="school-start-link"
  >
    🎓 Start Learning
  </Link>
</div>

<div className="dashboard-card recipes-card">
  <div className="dashboard-emoji">🍕</div>

  <h2>Recipe Finder</h2>

  <p>
    Discover delicious recipes and learn to cook
    step by step with Billy!
  </p>

  <Link
    to="/recipes"
    className="school-start-link"
  >
    🍕 Find Recipes
  </Link>
</div>


          <div className="dashboard-card achievements-card">
            <div className="dashboard-emoji">🏆</div>
            <h2>Cooking Achievements</h2>
            <p>
              Earn badges and celebrate your progress!
            </p>
         <Link to="/achievements" className="school-start-link">
  🏆 View Achievements
</Link>
          </div>

          <div className="dashboard-card chat-card">
            <div className="dashboard-emoji">🤖</div>
            <h2>Ask Billy</h2>
            <p>
              Ask Billy your cooking questions!
            </p>
       <Link to="/ask-billy" className="school-start-link">
  🤖 Chat with Billy
</Link>
          </div>

        </section>
      </main>

    </div>
  );
}
