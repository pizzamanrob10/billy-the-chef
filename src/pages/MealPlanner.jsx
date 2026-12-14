
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { recipes } from "../data/recipes";
import "../MealPlanner.css";

const days = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday"
];

const meals = [
  { name: "Breakfast", emoji: "🥞" },
  { name: "Lunch", emoji: "🥪" },
  { name: "Dinner", emoji: "🍕" },
  { name: "Snacks", emoji: "🍎" }
];

const STORAGE_KEY = "billy-weekly-meal-plan";

function loadPlan() {
  try {
    const saved = JSON.parse(
      localStorage.getItem(STORAGE_KEY) || "{}"
    );

    if (
      saved &&
      typeof saved === "object" &&
      !Array.isArray(saved)
    ) {
      return saved;
    }
  } catch {
    // Start with an empty meal plan.
  }

  return {};
}

export default function MealPlanner() {

  const [selectedDay, setSelectedDay] =
    useState("Monday");

  const [plan, setPlan] =
    useState(loadPlan);

  const [saved, setSaved] =
    useState(true);

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(plan)
      );

      setSaved(true);
    } catch {
      setSaved(false);
    }
  }, [plan]);

  function chooseMeal(day, meal, recipeId) {
    setPlan(previous => {

      const updated = { ...previous };
      const key = `${day}-${meal}`;

      if (recipeId) {
        updated[key] = recipeId;
      } else {
        delete updated[key];
      }

      return updated;
    });
  }

  function clearDay() {
    setPlan(previous => {

      const updated = { ...previous };

      meals.forEach(meal => {
        delete updated[
          `${selectedDay}-${meal.name}`
        ];
      });

      return updated;
    });
  }

  function clearWeek() {

    const confirmed = window.confirm(
      "Clear your entire weekly meal plan?"
    );

    if (confirmed) {
      setPlan({});
    }
  }

  const plannedCount = days.reduce(
    (total, day) =>
      total + meals.filter(meal =>
        recipes.some(recipe =>
          recipe.id === plan[`${day}-${meal.name}`]
        )
      ).length,
    0
  );

  return (
    <div className="mp-page">

      {/* HEADER */}
      <header className="mp-header">

        <Link to="/" className="mp-brand">
          👨‍🍳 Billy the Chef
        </Link>

        <Link to="/dashboard">
          🏠 Dashboard
        </Link>

      </header>

      <main className="mp-main">

        {/* WELCOME */}
        <section className="mp-welcome">

          <span className="mp-new">
            🚀 NEW IN UPDATE 3.0
          </span>

          <h1>📅 My Weekly Meal Planner</h1>

          <p>
            Plan your delicious week with Billy!
          </p>

        </section>

        {/* QUICK LINKS */}
        <div
          className="mp-actions"
          style={{ marginBottom: "25px" }}
        >

          <Link
            to="/recipes"
            className="mp-recipe-link"
          >
            🍕 Browse Recipes
          </Link>

          <Link
            to="/shopping-list"
            className="mp-recipe-link"
            style={{ background: "#e89924" }}
          >
            🛒 My Shopping List
          </Link>

        </div>

        {/* STATISTICS */}
        <section className="mp-stats">

          <div>
            <span>🍽️ Meals Planned</span>
            <strong>{plannedCount} / 28</strong>
          </div>

          <div>
            <span>📅 Planning Days</span>
            <strong>7</strong>
          </div>

          <div>
            <span>💾 Your Plan</span>

            <strong className="mp-save-status">
              {saved ? "Saved!" : "Not saved"}
            </strong>

          </div>

        </section>

        {/* DAYS OF THE WEEK */}
        <section className="mp-days">

          {days.map(day => {

            const count = meals.filter(meal =>
              recipes.some(recipe =>
                recipe.id === plan[`${day}-${meal.name}`]
              )
            ).length;

            return (

              <button
                key={day}
                type="button"
                aria-pressed={selectedDay === day}
                className={
                  selectedDay === day
                    ? "mp-day active"
                    : "mp-day"
                }
                onClick={() => setSelectedDay(day)}
              >

                <strong>{day}</strong>

                <small>
                  {count} planned
                </small>

              </button>

            );
          })}

        </section>

        {/* MEAL SELECTION */}
        <section className="mp-card">

          <h2>🍽️ {selectedDay}'s Meals</h2>

          <div className="mp-meals">

            {meals.map(meal => {

              const options = recipes.filter(
                recipe => recipe.category === meal.name
              );

              const selectedId =
                plan[`${selectedDay}-${meal.name}`] || "";

              const selectedRecipe = options.find(
                recipe => recipe.id === selectedId
              );

              return (

                <article
                  key={meal.name}
                  className="mp-meal"
                >

                  <h3>
                    {meal.emoji} {meal.name}
                  </h3>

                  <label htmlFor={`meal-${meal.name}`}>
                    Choose a recipe
                  </label>

                  <select
                    id={`meal-${meal.name}`}
                    value={selectedRecipe ? selectedId : ""}
                    onChange={event =>
                      chooseMeal(
                        selectedDay,
                        meal.name,
                        event.target.value
                      )
                    }
                  >

                    <option value="">
                      Not planned yet
                    </option>

                    {options.map(recipe => (

                      <option
                        key={recipe.id}
                        value={recipe.id}
                      >
                        {recipe.emoji} {recipe.name}
                      </option>

                    ))}

                  </select>

                  {selectedRecipe && (

                    <div className="mp-selected">

                      <img
                        key={selectedRecipe.id}
                        src={selectedRecipe.image}
                        alt={selectedRecipe.name}
                        loading="lazy"
                        onError={event => {
                          event.currentTarget.style.display =
                            "none";
                        }}
                      />

                      <h3>
                        {selectedRecipe.emoji}{" "}
                        {selectedRecipe.name}
                      </h3>

                      <p>
                        ⏱️ {selectedRecipe.time}
                      </p>

                      <p>
                        ⭐ {selectedRecipe.difficulty}
                      </p>

                      <Link
                        to={`/recipes/${selectedRecipe.id}`}
                        className="mp-recipe-link"
                      >
                        📖 View Recipe
                      </Link>

                    </div>

                  )}

                </article>

              );
            })}

          </div>

          <button
            className="mp-clear-day"
            onClick={clearDay}
          >
            🔄 Clear {selectedDay}'s Plan
          </button>

        </section>

        {/* WEEKLY OVERVIEW */}
        <section className="mp-summary">

          <h2>📋 Your Weekly Overview</h2>

          <div className="mp-table-scroll">

            <table className="mp-table">

              <thead>
                <tr>

                  <th>Day</th>

                  {meals.map(meal => (

                    <th key={meal.name}>
                      {meal.emoji} {meal.name}
                    </th>

                  ))}

                </tr>
              </thead>

              <tbody>

                {days.map(day => (

                  <tr key={day}>

                    <th>{day}</th>

                    {meals.map(meal => {

                      const recipe = recipes.find(
                        item =>
                          item.id ===
                          plan[`${day}-${meal.name}`]
                      );

                      return (

                        <td key={meal.name}>

                          {recipe ? (

                            <Link
                              to={`/recipes/${recipe.id}`}
                            >
                              {recipe.emoji} {recipe.name}
                            </Link>

                          ) : (

                            <span className="mp-empty">
                              Not planned
                            </span>

                          )}

                        </td>

                      );
                    })}

                  </tr>

                ))}

              </tbody>

            </table>

          </div>

          {/* SHOPPING LIST CONNECTION */}
          <div
            className="mp-note"
            style={{ marginTop: "25px" }}
          >

            <h3>🛒 Ready to Go Shopping?</h3>

            <p>
              Collect the ingredients from your weekly
              meal plan into your shopping list!
            </p>

            <Link
              to="/shopping-list"
              className="mp-recipe-link"
              style={{ background: "#e89924" }}
            >
              🛒 Create Shopping List
            </Link>

            <p>
              Select Import Meal Plan on the
              Shopping List page to add your ingredients.
            </p>

          </div>

          {/* ACTION BUTTONS */}
          <div className="mp-actions">

            <button
              className="mp-print"
              onClick={() => window.print()}
            >
              🖨️ Print Meal Plan
            </button>

            <button
              className="mp-clear-week"
              onClick={clearWeek}
            >
              🗑️ Clear Entire Week
            </button>

          </div>

        </section>

        {/* SAFETY REMINDER */}
        <section className="mp-note">

          <h3>💡 Billy's Meal Planning Tip</h3>

          <p>
            Explore a variety of foods, plan meals
            with your family, and check ingredients
            for allergies.
          </p>

          <p>
            Your meal planner is flexible.
            Change your meals whenever you like!
          </p>

          <p>
            💾 Your weekly meal plan is saved
            in this browser when storage is available.
            No account needed!
          </p>

        </section>

      </main>

    </div>
  );
}
