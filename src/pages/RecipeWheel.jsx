
import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { recipes } from "../data/recipes";
import "../RecipeWheel.css";

const colors = [
  "#ec4899",
  "#2563eb",
  "#15803d",
  "#b45309",
  "#7c3aed",
  "#dc2626",
  "#0e7490",
  "#be185d"
];

function getRandomRecipes() {
  const shuffled = [...recipes];

  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] =
      [shuffled[j], shuffled[i]];
  }

  return shuffled.slice(0, 8);
}

export default function RecipeWheel() {

  const [wheelRecipes, setWheelRecipes] =
    useState(getRandomRecipes);

  const [rotation, setRotation] = useState(0);
  const [spinning, setSpinning] = useState(false);
  const [winner, setWinner] = useState(null);
  const [animated, setAnimated] = useState(false);

  const timerRef = useRef(null);

  useEffect(() => {
    return () => clearTimeout(timerRef.current);
  }, []);

  const segmentAngle =
    360 / Math.max(wheelRecipes.length, 1);

  const wheelBackground = `conic-gradient(${
    wheelRecipes.map((recipe, index) =>
      `${colors[index]} ${
        index * segmentAngle
      }deg ${
        (index + 1) * segmentAngle
      }deg`
    ).join(", ")
  })`;

  function spinWheel() {

    if (spinning || wheelRecipes.length === 0) {
      return;
    }

    setSpinning(true);
    setWinner(null);
    setAnimated(true);

    const winningIndex = Math.floor(
      Math.random() * wheelRecipes.length
    );

    const chosenRecipe = wheelRecipes[winningIndex];

    const targetAngle =
      (360 - (winningIndex + 0.5) * segmentAngle) % 360;

    const currentAngle = rotation % 360;

    const extraRotation =
      (targetAngle - currentAngle + 360) % 360;

    setRotation(
      previous => previous + 1800 + extraRotation
    );

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    timerRef.current = setTimeout(() => {

      setWinner(chosenRecipe);
      setSpinning(false);

    }, reducedMotion ? 50 : 4000);
  }

  function shuffleRecipes() {

    if (spinning) return;

    setAnimated(false);
    setRotation(0);
    setWinner(null);
    setWheelRecipes(getRandomRecipes());
  }

  return (
    <div className="rw-page">

      <header className="rw-header">

        <Link to="/" className="rw-brand">
          👨‍🍳 Billy the Chef
        </Link>

        <Link to="/dashboard">
          🏠 Dashboard
        </Link>

      </header>

      <main className="rw-main">

        <section className="rw-welcome">

          <span className="rw-new">
            ✨ NEW IN UPDATE 2.1
          </span>

          <h1>🎡 Billy's Recipe Wheel</h1>

          <p>
            Not sure what to cook today?
            Spin the wheel and discover a delicious recipe!
          </p>

        </section>

        {wheelRecipes.length === 0 ? (

          <p>No recipes are available yet.</p>

        ) : (

          <section className="rw-game-card">

            <div className="rw-wheel-container">

              <div className="rw-pointer" />

              <div
                className="rw-wheel"
                style={{
                  background: wheelBackground,
                  transform: `rotate(${rotation}deg)`,
                  transition: animated
                    ? undefined
                    : "none"
                }}
              >

                {wheelRecipes.map((recipe, index) => {

                  const angle =
                    (index + 0.5) *
                    segmentAngle *
                    Math.PI / 180;

                  return (
                    <span
                      key={recipe.id}
                      className="rw-wheel-number"
                      style={{
                        left: `${
                          50 + Math.sin(angle) * 34
                        }%`,
                        top: `${
                          50 - Math.cos(angle) * 34
                        }%`
                      }}
                    >
                      {index + 1}
                    </span>
                  );
                })}

                <div className="rw-wheel-center">
                  👨‍🍳
                </div>

              </div>

            </div>

            <div className="rw-actions">

              <button
                className="rw-spin"
                onClick={spinWheel}
                disabled={spinning}
              >
                {spinning
                  ? "🎡 Spinning..."
                  : "🎡 SPIN THE WHEEL!"}
              </button>

              <button
                className="rw-shuffle"
                onClick={shuffleRecipes}
                disabled={spinning}
              >
                🔀 Shuffle Recipes
              </button>

            </div>

            <p className="rw-status" role="status">
              {spinning
                ? "Billy is choosing your recipe..."
                : winner
                  ? `Your recipe is ${winner.name}!`
                  : "Ready to spin?"}
            </p>

            <h2>🍽️ Recipes on the Wheel</h2>

            <div className="rw-recipe-list">

              {wheelRecipes.map((recipe, index) => (

                <div
                  className="rw-recipe-item"
                  key={recipe.id}
                >
                  <span
                    className="rw-number"
                    style={{
                      background: colors[index]
                    }}
                  >
                    {index + 1}
                  </span>

                  <span>
                    {recipe.emoji} {recipe.name}
                  </span>

                </div>

              ))}

            </div>

          </section>

        )}

        {winner && (

          <section className="rw-winner">

            <h2>🎉 Congratulations, Chef!</h2>

            <p>The wheel has chosen...</p>

            <img
              src={winner.image}
              alt={winner.name}
            />

            <h2>
              {winner.emoji} {winner.name}
            </h2>

            <p>
              ⏱️ {winner.time} | ⭐ {winner.difficulty}
            </p>

            <Link
              className="rw-view-recipe"
              to={`/recipes/${winner.id}`}
            >
              📖 View Full Recipe
            </Link>

            <button
              className="rw-shuffle"
              onClick={spinWheel}
              disabled={spinning}
            >
              🔄 Spin Again
            </button>

          </section>

        )}

        <section className="rw-safety">

          <h2>🛡️ Billy's Safety Reminder</h2>

          <p>
            Check ingredients for allergies and always
            ask a grown-up for help in the kitchen.
            You can spin again if a recipe isn't suitable.
          </p>

        </section>

      </main>

      <footer className="rw-footer">
        © 2026 Billy the Chef • Update 2.1
      </footer>

    </div>
  );
}
