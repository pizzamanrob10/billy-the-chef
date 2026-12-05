
import { useState } from "react";
import { Link } from "react-router-dom";
import { recipes } from "../data/recipes";
import { useFavorites } from "../favorites";

import "../App.css";
import "../Favorites.css";

const categories = [
  "All Recipes",
  "Breakfast",
  "Lunch",
  "Dinner",
  "Desserts",
  "Snacks",
  "Drinks"
];

const cuisineEmojis = {
  American: "🍔",
  Mexican: "🌮",
  Italian: "🍝",
  French: "🥐",
  British: "🫖",
  "Tex-Mex": "🌯",
  Chinese: "🥡",
  "Middle Eastern": "🥙",
  International: "🌎",
  Japanese: "🍱",
  Greek: "🥙",
  Indian: "🍛",
  Other: "🍽️"
};

export default function RecipeFinder() {

  const [category, setCategory] = useState("All Recipes");
  const [cuisine, setCuisine] = useState("All Cuisines");
  const [search, setSearch] = useState("");

  const {
    favorites,
    isFavorite,
    toggleFavorite
  } = useFavorites();

  // Filter recipes by meal category.
  const categoryRecipes = recipes.filter(recipe => {
    return (
      category === "All Recipes" ||
      recipe.category === category
    );
  });

  // Find available cuisines.
  const cuisines = [
    "All Cuisines",
    ...new Set(
      categoryRecipes.map(
        recipe => recipe.cuisine || "Other"
      )
    )
  ];

  // Filter by cuisine and search.
  const filteredRecipes = categoryRecipes.filter(recipe => {

    const matchesCuisine =
      cuisine === "All Cuisines" ||
      (recipe.cuisine || "Other") === cuisine;

    const searchText = [
      recipe.name,
      recipe.category,
      recipe.cuisine,
      ...(recipe.ingredients || [])
    ]
      .join(" ")
      .toLowerCase();

    const matchesSearch = searchText.includes(
      search.toLowerCase().trim()
    );

    return matchesCuisine && matchesSearch;
  });

  // Group recipes by cuisine.
  const groupedRecipes = {};

  filteredRecipes.forEach(recipe => {

    const group = recipe.cuisine || "Other";

    if (!groupedRecipes[group]) {
      groupedRecipes[group] = [];
    }

    groupedRecipes[group].push(recipe);
  });

  // Change meal category.
  function chooseCategory(newCategory) {
    setCategory(newCategory);
    setCuisine("All Cuisines");
  }

  return (
    <div className="rf-page">

      {/* PAGE HEADER */}
      <header className="rf-header">

        <div className="rf-topbar">

          <Link to="/" className="rf-logo">
            👨‍🍳 Billy the Chef
          </Link>

          <Link
            to="/dashboard"
            className="rf-back"
          >
            ← Dashboard
          </Link>

        </div>

        <div className="rf-heading">

          <h1>🍽️ Recipe Finder</h1>

          <p>
            Explore delicious meals from around the world!
          </p>

        </div>

      </header>

      <main className="rf-main">

        {/* QUICK FEATURE BUTTONS */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "12px",
            marginBottom: "20px"
          }}
        >

          <Link
            to="/favorites"
            className="favorites-link"
          >
            ❤️ My Favorites ({favorites.length})
          </Link>

          <Link
            to="/ingredient-finder"
            style={{
              background: "#27964e",
              color: "white",
              padding: "14px 20px",
              borderRadius: "13px",
              textDecoration: "none",
              fontWeight: "bold"
            }}
          >
            🥕 Ingredient Finder
          </Link>

          <Link
            to="/cooking-timer"
            style={{
              background: "#e87519",
              color: "white",
              padding: "14px 20px",
              borderRadius: "13px",
              textDecoration: "none",
              fontWeight: "bold"
            }}
          >
            ⏱️ Cooking Timer
          </Link>

        </div>

        {/* CATEGORY FILTERS */}
        <section className="rf-filter-panel">

          <h2>🍳 What are we cooking?</h2>

          <nav
            className="rf-categories"
            aria-label="Recipe meal categories"
          >

            {categories.map(item => (

              <button
                key={item}
                type="button"
                className={
                  category === item
                    ? "rf-category active"
                    : "rf-category"
                }
                aria-pressed={category === item}
                onClick={() => chooseCategory(item)}
              >
                {item}
              </button>

            ))}

          </nav>

          {/* SEARCH BAR */}
          <div className="rf-search-box">

            <span>🔎</span>

            <input
              type="search"
              placeholder="Search recipes or ingredients..."
              value={search}
              onChange={event =>
                setSearch(event.target.value)
              }
              aria-label="Search recipes"
            />

          </div>

          {/* CUISINE FILTERS */}
          <h3>🌎 Choose a cuisine</h3>

          <nav
            className="rf-cuisines"
            aria-label="Recipe cuisines"
          >

            {cuisines.map(item => (

              <button
                key={item}
                type="button"
                className={
                  cuisine === item
                    ? "rf-cuisine active"
                    : "rf-cuisine"
                }
                aria-pressed={cuisine === item}
                onClick={() => setCuisine(item)}
              >

                {item === "All Cuisines"
                  ? "🌎 "
                  : `${cuisineEmojis[item] || "🍽️"} `}

                {item}

              </button>

            ))}

          </nav>

        </section>

        {/* RESULTS HEADING */}
        <div className="rf-results-heading">

          <h2>
            {category === "All Recipes"
              ? "📚 All Recipes"
              : `🍽️ ${category}`}
          </h2>

          <p>
            {filteredRecipes.length} delicious{" "}

            {filteredRecipes.length === 1
              ? "recipe"
              : "recipes"}
          </p>

        </div>

        {/* NO RESULTS */}
        {filteredRecipes.length === 0 && (

          <div className="rf-empty">

            <h2>🔍 No recipes found!</h2>

            <p>
              Try another category, cuisine, or search.
            </p>

            <button
              type="button"
              onClick={() => {
                setCategory("All Recipes");
                setCuisine("All Cuisines");
                setSearch("");
              }}
            >
              Show All Recipes
            </button>

          </div>

        )}

        {/* CUISINE SECTIONS */}
        {Object.entries(groupedRecipes)
          .sort(([a], [b]) => a.localeCompare(b))
          .map(([groupName, groupRecipes]) => (

            <section
              className="rf-cuisine-section"
              key={groupName}
            >

              <h2 className="rf-section-title">

                {cuisineEmojis[groupName] || "🍽️"}{" "}

                {groupName} Recipes

              </h2>

              <div className="rf-grid">

                {groupRecipes.map(recipe => (

                  <article
                    className="rf-card"
                    key={recipe.id}
                  >

                    {/* RECIPE IMAGE */}
                    <img
                      src={recipe.image}
                      alt={recipe.name}
                      loading="lazy"
                    />

                    <div className="rf-card-content">

                      {/* RECIPE CATEGORY */}
                      <span className="rf-card-type">

                        {recipe.category} •{" "}

                        {recipe.cuisine}

                      </span>

                      {/* RECIPE NAME */}
                      <h3>
                        {recipe.emoji} {recipe.name}
                      </h3>

                      {/* RECIPE DETAILS */}
                      <div className="rf-card-details">

                        <span>
                          ⏱️ {recipe.time}
                        </span>

                        <span>
                          ⭐ {recipe.difficulty}
                        </span>

                      </div>

                      {/* COOK THIS BUTTON */}
                      <Link
                        to={`/recipes/${recipe.id}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rf-cook-button"
                      >
                        👨‍🍳 Cook This!
                      </Link>

                      {/* FAVORITE BUTTON */}
                      <button
                        type="button"
                        aria-pressed={
                          isFavorite(recipe.id)
                        }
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
                          : "🤍 Save Favorite"}

                      </button>

                    </div>

                  </article>

                ))}

              </div>

            </section>

          ))}

        {/* SAFETY REMINDER */}
        <p
          style={{
            textAlign: "center",
            marginTop: "30px",
            padding: "20px",
            lineHeight: "1.6"
          }}
        >
          🛡️ Remember to wash your hands,
          check for food allergies, and ask a grown-up
          for help in the kitchen!
        </p>

      </main>

    </div>
  );
}
