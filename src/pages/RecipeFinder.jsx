
import { useState } from "react";
import { Link } from "react-router-dom";
import { recipes } from "../data/recipes";
import "../App.css";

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
  Other: "🍽️",
    Japanese: "🍱",
  Greek: "🥙",
  Indian: "🍛",
};


export default function RecipeFinder() {
  const [category, setCategory] = useState("All Recipes");
  const [cuisine, setCuisine] = useState("All Cuisines");
  const [search, setSearch] = useState("");

  // First, find recipes in the selected meal category.
  const categoryRecipes = recipes.filter((recipe) => {
    return (
      category === "All Recipes" ||
      recipe.category === category
    );
  });

  // Get the available cuisines for this category.
  const cuisines = [
    "All Cuisines",
    ...new Set(categoryRecipes.map((recipe) => recipe.cuisine))
  ];

  // Filter by cuisine AND search text.
  const filteredRecipes = categoryRecipes.filter((recipe) => {
    const matchesCuisine =
      cuisine === "All Cuisines" ||
      recipe.cuisine === cuisine;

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

  // Group recipes under cuisine subtitles.
  const groupedRecipes = {};

  filteredRecipes.forEach((recipe) => {
    const group = recipe.cuisine || "Other";

    if (!groupedRecipes[group]) {
      groupedRecipes[group] = [];
    }

    groupedRecipes[group].push(recipe);
  });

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

          <Link to="/dashboard" className="rf-back">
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
        {/* MAIN CATEGORY NAVIGATION */}
        <section className="rf-filter-panel">
          <h2>🍳 What are we cooking?</h2>

          <nav
            className="rf-categories"
            aria-label="Recipe meal categories"
          >
            {categories.map((item) => (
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
              onChange={(event) =>
                setSearch(event.target.value)
              }
              aria-label="Search recipes"
            />
          </div>

          {/* CUISINE SUBCATEGORIES */}
          <h3>🌎 Choose a cuisine</h3>

          <nav
            className="rf-cuisines"
            aria-label="Recipe cuisines"
          >
            {cuisines.map((item) => (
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

        {/* RESULTS */}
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

        {/* CUISINE HEADINGS AND RECIPE CARDS */}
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
                {groupRecipes.map((recipe) => (
                  <article
                    className="rf-card"
                    key={recipe.id}
                  >
                    <img
                      src={recipe.image}
                      alt={recipe.name}
                      loading="lazy"
                    />

                    <div className="rf-card-content">
                      <span className="rf-card-type">
                        {recipe.category} •{" "}
                        {recipe.cuisine}
                      </span>

                      <h3>
                        {recipe.emoji} {recipe.name}
                      </h3>

                      <div className="rf-card-details">
                        <span>⏱️ {recipe.time}</span>
                        <span>
                          ⭐ {recipe.difficulty}
                        </span>
                      </div>

                      <Link
                        to={`/recipes/${recipe.id}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rf-cook-button"
                      >
                        👨‍🍳 Cook This!
                      </Link>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          ))}
      </main>
    </div>
  );
}
