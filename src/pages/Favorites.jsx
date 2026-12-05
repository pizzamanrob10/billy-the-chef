
import { Link } from "react-router-dom";
import { recipes } from "../data/recipes";
import { useFavorites } from "../favorites";
import "../Favorites.css";

export default function Favorites() {
  const {
    favorites,
    toggleFavorite
  } = useFavorites();

  const savedRecipes = recipes.filter(recipe =>
    favorites.includes(recipe.id)
  );

  return (
    <div className="favorites-page">

      <header className="favorites-header">
        <h2>👨‍🍳 Billy the Chef</h2>

        <Link to="/dashboard">
          🏠 Dashboard
        </Link>
      </header>

      <main className="favorites-main">

        <h1>❤️ My Favorite Recipes</h1>

        <p>
          Keep all your favorite delicious meals
          in one place!
        </p>

        <div className="favorites-count">
          ❤️ {savedRecipes.length} saved recipes
        </div>

        {savedRecipes.length === 0 && (
          <section className="favorites-empty">

            <div className="favorites-big-heart">
              💗
            </div>

            <h2>No favorites yet!</h2>

            <p>
              Explore Recipe Finder and save
              the recipes you love.
            </p>

            <Link
              to="/recipes"
              className="favorites-link"
            >
              🍕 Explore Recipes
            </Link>

          </section>
        )}

        <div className="favorites-grid">

          {savedRecipes.map(recipe => (
            <article
              key={recipe.id}
              className="favorites-card"
            >

              <img
                src={recipe.image}
                alt={recipe.name}
                loading="lazy"
                onError={event => {
                  event.currentTarget.style.display =
                    "none";
                }}
              />

              <div className="favorites-content">

                <h2>
                  {recipe.emoji} {recipe.name}
                </h2>

                <p>
                  {recipe.category} • {recipe.cuisine}
                </p>

                <p>⏱️ {recipe.time}</p>

                <Link
                  to={`/recipes/${recipe.id}`}
                  className="favorites-link"
                >
                  👨‍🍳 Cook This!
                </Link>

                <button
                  className="favorite-toggle saved"
                  onClick={() =>
                    toggleFavorite(recipe.id)
                  }
                >
                  💔 Remove Favorite
                </button>

              </div>
            </article>
          ))}

        </div>

        <p className="favorites-note">
          Your favorites are saved in this browser.
          No account needed!
        </p>

      </main>
    </div>
  );
}
