
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "../RecipeBook.css";

const STORAGE_KEY = "billy-personal-recipes";

const categories = [
  "Breakfast",
  "Lunch",
  "Dinner",
  "Desserts",
  "Snacks",
  "Drinks"
];

const emptyRecipe = {
  name: "",
  category: "Breakfast",
  time: "",
  ingredients: "",
  instructions: ""
};

function loadRecipes() {
  try {
    const saved = JSON.parse(
      localStorage.getItem(STORAGE_KEY) || "[]"
    );

    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

export default function RecipeBook() {
  const [recipes, setRecipes] = useState(loadRecipes);
  const [form, setForm] = useState({ ...emptyRecipe });
  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All Recipes");
  const [showForm, setShowForm] = useState(false);
  const [message, setMessage] = useState("");
  const [storageError, setStorageError] = useState(false);
  const [printId, setPrintId] = useState(null);

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(recipes)
      );
      setStorageError(false);
    } catch {
      setStorageError(true);
    }
  }, [recipes]);

  useEffect(() => {
    if (!printId) return;

    const timer = setTimeout(() => {
      window.print();
      setPrintId(null);
    }, 100);

    return () => clearTimeout(timer);
  }, [printId]);

  function updateField(event) {
    const { name, value } = event.target;

    setForm(previous => ({
      ...previous,
      [name]: value
    }));
  }

  function resetForm() {
    setForm({ ...emptyRecipe });
    setEditingId(null);
    setShowForm(false);
  }

  function createRecipe() {
    setForm({ ...emptyRecipe });
    setEditingId(null);
    setMessage("");
    setShowForm(true);
  }

  function saveRecipe(event) {
    event.preventDefault();

    if (
      !form.name.trim() ||
      !form.ingredients.trim() ||
      !form.instructions.trim()
    ) {
      setMessage(
        "Please enter a name, ingredients and instructions."
      );
      return;
    }

    const recipe = {
      ...form,
      name: form.name.trim(),
      ingredients: form.ingredients.trim(),
      instructions: form.instructions.trim(),
      id: editingId || crypto.randomUUID(),
      updatedAt: new Date().toISOString()
    };

    if (editingId) {
      setRecipes(previous =>
        previous.map(item =>
          item.id === editingId ? recipe : item
        )
      );

      setMessage("🎉 Recipe updated!");
    } else {
      setRecipes(previous => [recipe, ...previous]);
      setMessage("🎉 Your new recipe has been added!");
    }

    setSearch("");
    setCategory("All Recipes");
    resetForm();
  }

  function editRecipe(recipe) {
    setForm({
      name: recipe.name,
      category: recipe.category,
      time: recipe.time,
      ingredients: recipe.ingredients,
      instructions: recipe.instructions
    });

    setEditingId(recipe.id);
    setMessage("");
    setShowForm(true);

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  }

  function deleteRecipe(id) {
    if (!window.confirm("Delete this recipe permanently?")) {
      return;
    }

    setRecipes(previous =>
      previous.filter(recipe => recipe.id !== id)
    );

    if (editingId === id) resetForm();

    setMessage("Recipe deleted.");
  }

  const filteredRecipes = recipes.filter(recipe => {
    const text = [
      recipe.name,
      recipe.category,
      recipe.ingredients
    ].join(" ").toLowerCase();

    return (
      text.includes(search.toLowerCase().trim()) &&
      (
        category === "All Recipes" ||
        recipe.category === category
      )
    );
  });

  return (
    <div className="rb-page">

      <header className="rb-header">
        <Link to="/">👨‍🍳 Billy the Chef</Link>
        <Link to="/dashboard">🏠 Dashboard</Link>
      </header>

      <main className="rb-main">

        <section className="rb-welcome">
          <div className="rb-big-emoji">📖</div>
          <span className="rb-new">NEW IN UPDATE 3.0</span>

          <h1>My Recipe Book</h1>

          <p>
            Create your own delicious recipes
            and become a creative chef!
          </p>

          <div className="rb-count">
            {recipes.length} Saved Recipes
          </div>

          <button
            className="rb-button"
            onClick={createRecipe}
          >
            ➕ Create a Recipe
          </button>
        </section>

        {message && (
          <p className="rb-message" role="status">
            {message}
          </p>
        )}

        {storageError && (
          <p role="alert" className="rb-message">
            Your browser could not save your recipes.
            Print your recipes before leaving this page.
          </p>
        )}

        {showForm && (
          <section className="rb-card rb-editor">

            <h2>
              {editingId
                ? "✏️ Edit Your Recipe"
                : "📝 Create a New Recipe"}
            </h2>

            <form onSubmit={saveRecipe}>

              <label htmlFor="rb-name">
                Recipe Name
              </label>

              <input
                id="rb-name"
                name="name"
                value={form.name}
                onChange={updateField}
                placeholder="Example: Billy's Banana Pancakes"
                maxLength={100}
                required
              />

              <label htmlFor="rb-category">
                Category
              </label>

              <select
                id="rb-category"
                name="category"
                value={form.category}
                onChange={updateField}
              >
                {categories.map(item => (
                  <option key={item}>{item}</option>
                ))}
              </select>

              <label htmlFor="rb-time">
                Cooking Time
              </label>

              <input
                id="rb-time"
                name="time"
                value={form.time}
                onChange={updateField}
                placeholder="Example: 15 minutes"
                maxLength={50}
              />

              <label htmlFor="rb-ingredients">
                Ingredients
              </label>

              <textarea
                id="rb-ingredients"
                name="ingredients"
                value={form.ingredients}
                onChange={updateField}
                placeholder={"1 banana\n2 eggs\n1 cup flour"}
                rows={6}
                maxLength={5000}
                required
              />

              <label htmlFor="rb-instructions">
                Cooking Instructions
              </label>

              <textarea
                id="rb-instructions"
                name="instructions"
                value={form.instructions}
                onChange={updateField}
                placeholder={"Mix the ingredients.\nAsk a grown-up to help with cooking."}
                rows={8}
                maxLength={10000}
                required
              />

              <div className="rb-actions">
                <button className="rb-button" type="submit">
                  💾 Save Recipe
                </button>

                <button
                  className="rb-button rb-secondary"
                  type="button"
                  onClick={resetForm}
                >
                  Cancel
                </button>
              </div>

            </form>
          </section>
        )}

        <section className="rb-card rb-filters">

          <h2>🔍 Find My Recipes</h2>

          <input
            aria-label="Search personal recipes"
            value={search}
            onChange={event => setSearch(event.target.value)}
            placeholder="Search your recipes..."
          />

          <select
            aria-label="Filter by category"
            value={category}
            onChange={event => setCategory(event.target.value)}
          >
            <option>All Recipes</option>

            {categories.map(item => (
              <option key={item}>{item}</option>
            ))}
          </select>

        </section>

        {filteredRecipes.length === 0 && (
          <section className="rb-card rb-empty">
            <div className="rb-big-emoji">📚</div>

            <h2>
              {recipes.length === 0
                ? "Your Recipe Book Is Empty!"
                : "No Matching Recipes"}
            </h2>

            <p>
              {recipes.length === 0
                ? "Create your first recipe to get started!"
                : "Try another search or category."}
            </p>

            {recipes.length === 0 && (
              <button
                className="rb-button"
                onClick={createRecipe}
              >
                ➕ Create My First Recipe
              </button>
            )}
          </section>
        )}

        <section className="rb-grid">

          {filteredRecipes.map(recipe => (

            <article
              key={recipe.id}
              className={
                "rb-card rb-recipe " +
                (printId === recipe.id ? "rb-print-selected" : "")
              }
            >

              <div className="rb-category">
                {recipe.category}
              </div>

              <h2>🍴 {recipe.name}</h2>

              {recipe.time && (
                <p>⏱️ {recipe.time}</p>
              )}

              <h3>🥕 Ingredients</h3>

              <ul>
                {recipe.ingredients
                  .split("\n")
                  .filter(line => line.trim())
                  .map((line, index) => (
                    <li key={index}>{line}</li>
                  ))}
              </ul>

              <h3>👨‍🍳 Instructions</h3>

              <ol>
                {recipe.instructions
                  .split("\n")
                  .filter(line => line.trim())
                  .map((line, index) => (
                    <li key={index}>{line}</li>
                  ))}
              </ol>

              <div className="rb-actions">

                <button
                  className="rb-button"
                  onClick={() => editRecipe(recipe)}
                >
                  ✏️ Edit
                </button>

                <button
                  className="rb-button rb-secondary"
                  onClick={() => setPrintId(recipe.id)}
                >
                  🖨️ Print
                </button>

                <button
                  className="rb-button rb-delete"
                  onClick={() => deleteRecipe(recipe.id)}
                >
                  🗑️ Delete
                </button>

              </div>

            </article>

          ))}

        </section>

        <section className="rb-card rb-note">

          <h2>💡 Billy's Tip</h2>

          <p>
            Your recipes are saved on this browser.
            Clearing browser data may delete them.
          </p>

          <p>
            Don't include personal information
            in your recipes.
          </p>

          <p>
            Always ask a grown-up for help with
            knives, ovens and hot appliances.
          </p>

        </section>

      </main>

      <footer className="site-footer">
        © 2026 Billy the Chef • Version 3.0
      </footer>

    </div>
  );
}
