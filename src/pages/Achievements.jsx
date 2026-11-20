
import { useState } from "react";
import { Link } from "react-router-dom";
import "../App.css";

const BADGES = [
  {
    id: "first-steps",
    emoji: "👨‍🍳",
    name: "First Steps",
    description: "Complete your first Cooking School lesson."
  },
  {
    id: "safety-star",
    emoji: "🧼",
    name: "Safety Star",
    description: "Complete the Kitchen Safety lesson."
  },
  {
    id: "measuring-pro",
    emoji: "🥄",
    name: "Measuring Pro",
    description: "Complete the Measuring lesson."
  },
  {
    id: "pizza-chef",
    emoji: "🍕",
    name: "Pizza Chef",
    description: "Finish the Mini Pizza recipe."
  },
  {
    id: "taco-master",
    emoji: "🌮",
    name: "Taco Master",
    description: "Finish the Bean Tacos recipe."
  },
  {
    id: "super-chef",
    emoji: "🏆",
    name: "Super Chef",
    description: "Complete all four Cooking School lessons."
  }
];

function getEarnedBadges() {
  try {
    return JSON.parse(
      localStorage.getItem("billy-achievements") || "[]"
    );
  } catch {
    return [];
  }
}

export default function Achievements() {
  const [earned, setEarned] = useState(getEarnedBadges);

  const earnedCount = BADGES.filter((badge) =>
    earned.includes(badge.id)
  ).length;

  return (
    <div className="achievements-page">
      <header className="school-header">
        <Link to="/" className="school-logo">
          👨‍🍳 Billy the Chef
        </Link>

        <Link to="/dashboard" className="school-back">
          ← Dashboard
        </Link>
      </header>

      <main className="achievements-main">
        <section className="achievements-hero">
          <div className="achievements-big-emoji">🏆</div>
          <h1>Billy's Trophy Room</h1>
          <p>Every great chef starts somewhere!</p>
        </section>

        <section className="achievements-progress">
          <h2>🌟 Your Badge Collection</h2>

          <p>
            {earnedCount} out of {BADGES.length} badges earned
          </p>

          <div className="achievements-track">
            <div
              className="achievements-fill"
              style={{
                width: `${(earnedCount / BADGES.length) * 100}%`
              }}
            />
          </div>
        </section>

        <section className="achievements-grid">
          {BADGES.map((badge) => {
            const unlocked = earned.includes(badge.id);

            return (
              <article
                key={badge.id}
                className={`achievement-card ${
                  unlocked ? "unlocked" : "locked"
                }`}
              >
                <div className="achievement-emoji">
                  {badge.emoji}
                </div>

                <h2>{badge.name}</h2>
                <p>{badge.description}</p>

                <span className="achievement-status">
                  {unlocked ? "✅ Earned!" : "🔒 Locked"}
                </span>
              </article>
            );
          })}
        </section>

        <div className="achievements-footer">
          <Link to="/cooking-school" className="school-start-link">
            🎓 Keep Learning
          </Link>

          <Link to="/recipes" className="school-start-link">
            🍕 Cook a Recipe
          </Link>
        </div>
      </main>
    </div>
  );
}
