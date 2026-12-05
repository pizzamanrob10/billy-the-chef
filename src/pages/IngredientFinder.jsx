
import { useState } from "react";
import { Link } from "react-router-dom";
import { recipes } from "../data/recipes";
import "../IngredientFinder.css";

const ingredients = [
  "Eggs",
  "Milk",
  "Bread",
  "Cheese",
  "Butter",
  "Flour",
  "Sugar",
  "Rice",
  "Pasta",
  "Chicken",
  "Tomatoes",
  "Potatoes",
  "Bananas",
  "Apples",
  "Strawberries",
  "Blueberries",
  "Chocolate",
  "Yogurt",
  "Avocado",
  "Carrots",
  "Tortillas",
  "Lettuce",
  "Cucumber",
  "Beans",
  "Oats",
  "Salsa",
  "Ice Cream",
  "Honey"
];

function matchesIngredient(line, ingredient) {
  const words = {
    Eggs: "eggs?",
    Tomatoes: "tomato(es)?",
    Potatoes: "potato(es)?",
    Bananas: "bananas?",
    Apples: "apples?",
    Strawberries: "strawberr(y|ies)",
    Blueberries: "blueberr(y|ies)",
    Carrots: "carrots?",
    Tortillas: "tortillas?",
    Beans: "beans?",
    Cheese: "(cheese|mozzarella|cheddar)"
  };

  const pattern = words[ingredient] || ingredient;

  return new RegExp(
    "\\b" + pattern + "\\b", "i"
  ).test(line);
}

export default function IngredientFinder() {
  const [selected, setSelected] = useState([]);

  function toggleIngredient(ingredient) {
    setSelected(previous =>
      previous.includes(ingredient)
        ? previous.filter(item => item !== ingredient)
        : [...previous, ingredient]
    );
  }

  const results = recipes
    .map(recipe => {
      const matched = recipe.ingredients.filter(line =>
        selected.some(ingredient =>
          matchesIngredient(line, ingredient)
        )
      );

      return {
        ...recipe,
        matched,
        score: matched.length / recipe.ingredients.length
      };
    })
    .filter(recipe => recipe.matched.length > 0)
    .sort((a, b) => b.score - a.score);

  return (
    <div className="ingredient-page">

      <header className="ingredient-header">
        <h2>👨‍🍳 Billy the Chef</h2>

        <Link to="/dashboard">
          🏠 Dashboard
        </Link>
      </header>

      <main className="ingredient-main">

        <section className="ingredient-welcome">
          <h1>🥕 Ingredient Finder</h1>

          <p>
            What's in your kitchen? Select your
            ingredients and discover delicious recipes!
          </p>
        </section>

        <section className="ingredient-selector">

          <h2>🛒 Select Your Ingredients</h2>

          <div className="ingredient-buttons">

            {ingredients.map(ingredient => (
              <button
                key={ingredient}
                type="button"
                aria-pressed={selected.includes(ingredient)}
                className={
                  selected.includes(ingredient)
                    ? "ingredient-button selected"
                    : "ingredient-button"
                }
                onClick={() =>
                  toggleIngredient(ingredient)
                }
              >
                {selected.includes(ingredient)
                  ? "✅ "
                  : ""}
                {ingredient}
              </button>
            ))}

          </div>

          <p>
            {selected.length} ingredients selected
          </p>

          <button
            className="ingredient-clear"
            onClick={() => setSelected([])}
          >
            🔄 Clear All
          </button>

        </section>

        <section className="ingredient-results">

          <h2>🍽️ Suggested Recipes</h2>

          {selected.length === 0 ? (
            <p>Select ingredients to get started!</p>
          ) : results.length === 0 ? (
            <p>No matches yet. Try more ingredients!</p>
          ) : (
            <p>{results.length} matching recipes found!</p>
          )}

          <div className="ingredient-grid">

            {results.map(recipe => (
              <article
                className="ingredient-recipe-card"
                key={recipe.id}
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

                <div className="ingredient-card-content">

                  <h3>
                    {recipe.emoji} {recipe.name}
                  </h3>

                  <p>⏱️ {recipe.time}</p>

                  <p className="ingredient-match">
                    {recipe.matched.length} of{" "}
                    {recipe.ingredients.length} ingredient
                    entries matched
                  </p>

                  <p>
                    Matched: {recipe.matched.join(", ")}
                  </p>

                  <Link
                    to={`/recipes/${recipe.id}`}
                    className="ingredient-view"
                  >
                    📖 View Recipe
                  </Link>

                </div>
              </article>
            ))}

          </div>
        </section>

        <p className="ingredient-safety">
          🛡️ Check the full recipe, quantities, food
          allergies, and preparation requirements.
          Always ask a grown-up for help in the kitchen.
        </p>

      </main>
    </div>
  );
}
