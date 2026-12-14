
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { recipes } from "../data/recipes";
import { useFavorites } from "../favorites";
import "../RecipeOfTheDay.css";

function getDailyRecipe(date) {
  if (recipes.length === 0) return null;

  const dayNumber = Math.floor(
    Date.UTC(
      date.getFullYear(),
      date.getMonth(),
      date.getDate()
    ) / 86400000
  );

  const index =
    ((dayNumber % recipes.length) +
      recipes.length) % recipes.length;

  return recipes[index];
}

export default function RecipeOfTheDay() {

  const [now, setNow] = useState(() => new Date());

  const {
    isFavorite,
    toggleFavorite
  } = useFavorites();

  useEffect(() => {
    const timer = setInterval(() => {
      setNow(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const recipe = getDailyRecipe(now);

  const tomorrow = new Date(now);

  tomorrow.setDate(tomorrow.getDate() + 1);
  tomorrow.setHours(0, 0, 0, 0);

  const remaining = Math.max(
    0,
    Math.floor((tomorrow - now) / 1000)
  );

  const hours = String(
    Math.floor(remaining / 3600)
  ).padStart(2, "0");

  const minutes = String(
    Math.floor((remaining % 3600) / 60)
  ).padStart(2, "0");

  const seconds = String(
    remaining % 60
  ).padStart(2, "0");

  const date = now.toLocaleDateString(
    "en-US",
    {
      weekday: "long",
      month: "long",
      day: "numeric",
      year: "numeric"
    }
  );

  return (
    <div className="daily-page">

      {/* HEADER */}
      <header className="daily-header">

        <Link to="/" className="daily-brand">
          👨‍🍳 Billy the Chef
        </Link>

        <Link to="/dashboard">
          🏠 Dashboard
        </Link>

      </header>

      <main className="daily-main">

        {/* WELCOME */}
        <section className="daily-welcome">

          <span className="daily-new">
            🚀 NEW IN UPDATE 3.0
          </span>

          <h1>⭐ Recipe of the Day</h1>

          <p>
            Discover a delicious recipe every day!
          </p>

          <div className="daily-date">
            📅 {date}
          </div>

        </section>

        {recipe ? (

          <article
            className="daily-card"
            key={recipe.id}
          >

            {/* RECIPE IMAGE */}
            <img
              className="daily-image"
              src={recipe.image}
              alt={recipe.name}
              onError={event => {
                event.currentTarget.style.display =
                  "none";
              }}
            />

            <div className="daily-content">

              <span className="daily-special">
                ⭐ TODAY'S SPECIAL
              </span>

              <h2>
                {recipe.emoji} {recipe.name}
              </h2>

              {/* RECIPE INFORMATION */}
              <div className="daily-details">

                <span>
                  ⏱️ {recipe.time}
                </span>

                <span>
                  ⭐ {recipe.difficulty}
                </span>

                <span>
                  🍽️ {recipe.category}
                </span>

                <span>
                  🌎 {recipe.cuisine}
                </span>

              </div>

              {/* INGREDIENTS */}
              <section className="daily-ingredients">

                <h3>🥕 What You'll Need</h3>

                <ul>

                  {(recipe.ingredients || []).map(
                    (ingredient, index) => (
                      <li key={index}>
                        {ingredient}
                      </li>
                    )
                  )}

                </ul>

              </section>

              {/* RECIPE BUTTONS */}
              <Link
                to={`/recipes/${recipe.id}`}
                className="daily-cook"
              >
                👨‍🍳 Cook Today's Recipe!
              </Link>

              <button
                type="button"
                aria-pressed={isFavorite(recipe.id)}
                className={
                  isFavorite(recipe.id)
                    ? "favorite-toggle saved"
                    : "favorite-toggle"
                }
                onClick={() =>
                  toggleFavorite(recipe.id)
                }
              >

                {isFavorite(recipe.id)
                  ? "❤️ Saved to Favorites"
                  : "🤍 Save to Favorites"}

              </button>

              <Link
                to="/recipes"
                className="daily-browse"
              >
                🍕 Explore More Recipes
              </Link>

            </div>

          </article>

        ) : (

          <p>No recipes available yet.</p>

        )}

        {/* COUNTDOWN */}
        <section className="daily-countdown">

          <h2>🎉 Next Recipe Arrives In</h2>

          <div className="daily-clock">

            <div>
              <strong>{hours}</strong>
              <span>Hours</span>
            </div>

            <div>
              <strong>{minutes}</strong>
              <span>Minutes</span>
            </div>

            <div>
              <strong>{seconds}</strong>
              <span>Seconds</span>
            </div>

          </div>

          <p>
            Come back tomorrow for another
            delicious cooking adventure!
          </p>

        </section>

        {/* SAFETY REMINDER */}
        <section className="daily-safety">

          <h3>🛡️ Billy's Safety Reminder</h3>

          <p>
            Always check ingredients for allergies
            and ask a grown-up for help in the kitchen.
          </p>

        </section>

      </main>

    </div>
  );
}
