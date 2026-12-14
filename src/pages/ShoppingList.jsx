
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { recipes } from "../data/recipes";
import "../ShoppingList.css";

const STORAGE_KEY = "billy-shopping-list";
const PLAN_KEY = "billy-weekly-meal-plan";

function loadItems() {
  try {
    const saved = JSON.parse(
      localStorage.getItem(STORAGE_KEY) || "[]"
    );

    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

function createItem(name, recipeName = "") {
  return {
    id: crypto.randomUUID(),
    name,
    recipeName,
    checked: false
  };
}

export default function ShoppingList() {
  const [items, setItems] = useState(loadItems);
  const [input, setInput] = useState("");
  const [message, setMessage] = useState("");
  const [selectedRecipe, setSelectedRecipe] =
    useState("");

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(items)
      );
    } catch {
      setMessage(
        "Browser storage is unavailable. " +
        "Your list may not be saved."
      );
    }
  }, [items]);

  function addItem(event) {
    event.preventDefault();

    const name = input.trim();

    if (!name) return;

    const item = createItem(name);

    setItems(previous => [...previous, item]);
    setInput("");
    setMessage("✅ Ingredient added!");
  }

  function toggleItem(id) {
    setItems(previous =>
      previous.map(item =>
        item.id === id
          ? { ...item, checked: !item.checked }
          : item
      )
    );
  }

  function removeItem(id) {
    setItems(previous =>
      previous.filter(item => item.id !== id)
    );
  }

  function getRecipeItems(recipe) {
    return (recipe.ingredients || []).map(
      ingredient =>
        createItem(ingredient, recipe.name)
    );
  }

  function addRecipe() {
    const recipe = recipes.find(
      item => item.id === selectedRecipe
    );

    if (!recipe) return;

    const newItems = getRecipeItems(recipe);

    setItems(previous => [
      ...previous,
      ...newItems
    ]);

    setMessage(
      `✅ Ingredients added from ${recipe.name}!`
    );
  }

  function importMealPlan() {
    try {
      const plan = JSON.parse(
        localStorage.getItem(PLAN_KEY) || "{}"
      );

      const plannedRecipes = Object.values(plan)
        .map(id =>
          recipes.find(recipe => recipe.id === id)
        )
        .filter(Boolean);

      if (plannedRecipes.length === 0) {
        setMessage(
          "📅 Your Meal Planner is empty. " +
          "Plan some meals first!"
        );

        return;
      }

      const newItems = plannedRecipes.flatMap(
        recipe => getRecipeItems(recipe)
      );

      const confirmed = window.confirm(
        "Add ingredients from your weekly meal plan? " +
        "Importing again will add another copy."
      );

      if (!confirmed) return;

      setItems(previous => [
        ...previous,
        ...newItems
      ]);

      setMessage(
        `✅ Added ${newItems.length} ingredient entries ` +
        "from your weekly meal plan!"
      );

    } catch {
      setMessage(
        "Could not load your meal plan."
      );
    }
  }

  function clearChecked() {
    setItems(previous =>
      previous.filter(item => !item.checked)
    );

    setMessage("✅ Checked items removed!");
  }

  function clearAll() {
    if (
      window.confirm("Clear your entire shopping list?")
    ) {
      setItems([]);
      setMessage("Shopping list cleared.");
    }
  }

  const completed = items.filter(
    item => item.checked
  ).length;

  const progress = items.length
    ? (completed / items.length) * 100
    : 0;

  return (
    <div className="sl-page">

      <header className="sl-header">

        <Link to="/" className="sl-brand">
          👨‍🍳 Billy the Chef
        </Link>

        <Link to="/dashboard">
          🏠 Dashboard
        </Link>

      </header>

      <main className="sl-main">

        <section className="sl-welcome">

          <span className="sl-new">
            🚀 NEW IN UPDATE 3.0
          </span>

          <h1>🛒 Billy's Shopping List</h1>

          <p>
            Get everything you need for your
            delicious cooking adventures!
          </p>

        </section>

        <section className="sl-card">

          <h2>📅 Import Your Meal Plan</h2>

          <p>
            Automatically collect ingredients
            from your planned weekly meals.
          </p>

          <div className="sl-actions">

            <button
              className="sl-green"
              onClick={importMealPlan}
            >
              📥 Import Meal Plan
            </button>

            <Link
              to="/meal-planner"
              className="sl-link"
            >
              📅 Open Meal Planner
            </Link>

          </div>

        </section>

        <section className="sl-card">

          <h2>🍕 Add Ingredients from a Recipe</h2>

          <div className="sl-add-row">

            <select
              aria-label="Choose a recipe"
              value={selectedRecipe}
              onChange={event =>
                setSelectedRecipe(event.target.value)
              }
            >

              <option value="">
                Choose a recipe...
              </option>

              {recipes.map(recipe => (
                <option
                  key={recipe.id}
                  value={recipe.id}
                >
                  {recipe.emoji} {recipe.name}
                </option>
              ))}

            </select>

            <button
              onClick={addRecipe}
              disabled={!selectedRecipe}
            >
              + Add Ingredients
            </button>

          </div>

        </section>

        <section className="sl-card">

          <h2>📝 My Shopping List</h2>

          <div className="sl-stats">

            <span>
              ✅ {completed} of {items.length} checked
            </span>

            <strong>
              {Math.round(progress)}%
            </strong>

          </div>

          <div className="sl-progress">

            <div
              className="sl-progress-fill"
              style={{ width: `${progress}%` }}
            />

          </div>

          <form
            className="sl-add-row"
            onSubmit={addItem}
          >

            <input
              type="text"
              placeholder="Add an ingredient..."
              aria-label="Shopping item"
              value={input}
              maxLength={150}
              onChange={event =>
                setInput(event.target.value)
              }
            />

            <button
              type="submit"
              disabled={!input.trim()}
            >
              + Add
            </button>

          </form>

          {message && (
            <p className="sl-message" role="status">
              {message}
            </p>
          )}

          {items.length === 0 && (

            <div className="sl-empty">

              <span>🛒</span>

              <h3>Your shopping list is empty!</h3>

              <p>
                Add an ingredient or import
                your weekly meal plan.
              </p>

            </div>

          )}

          <div className="sl-items">

            {items.map(item => (

              <div
                key={item.id}
                className={
                  item.checked
                    ? "sl-item checked"
                    : "sl-item"
                }
              >

                <label>

                  <input
                    type="checkbox"
                    checked={item.checked}
                    onChange={() => toggleItem(item.id)}
                  />

                  <div>

                    <span className="sl-item-name">
                      {item.name}
                    </span>

                    {item.recipeName && (
                      <small>{item.recipeName}</small>
                    )}

                  </div>

                </label>

                <button
                  className="sl-delete"
                  aria-label={`Remove ${item.name}`}
                  onClick={() => removeItem(item.id)}
                >
                  🗑️
                </button>

              </div>

            ))}

          </div>

          <div className="sl-actions">

            <button
              className="sl-green"
              onClick={() => window.print()}
              disabled={items.length === 0}
            >
              🖨️ Print List
            </button>

            <button
              className="sl-orange"
              onClick={clearChecked}
              disabled={completed === 0}
            >
              ✅ Clear Checked
            </button>

            <button
              className="sl-red"
              onClick={clearAll}
              disabled={items.length === 0}
            >
              🗑️ Clear All
            </button>

          </div>

        </section>

        <section className="sl-note">

          <h3>💡 Billy's Shopping Tip</h3>

          <p>
            Check what you already have at home
            before shopping. Review quantities
            and food allergies with a grown-up.
          </p>

          <p>
            Your shopping list is saved in your
            browser when storage is available.
          </p>

        </section>

      </main>
    </div>
  );
}
