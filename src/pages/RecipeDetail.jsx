
import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { recipes } from "../data/recipes";
import "../App.css";

export default function RecipeDetail() {
  const { recipeId } = useParams();

  const recipe = recipes.find(
    (item) => item.id === recipeId
  );

  const [currentStep, setCurrentStep] = useState(0);
  const [completedSteps, setCompletedSteps] = useState([]);
  const [finished, setFinished] = useState(false);
  const [checkedIngredients, setCheckedIngredients] = useState([]);
  const [imageFailed, setImageFailed] = useState(false);

  // Reset the page when a different recipe is opened.
  useEffect(() => {
    setCurrentStep(0);
    setCompletedSteps([]);
    setFinished(false);
    setCheckedIngredients([]);
    setImageFailed(false);
  }, [recipeId]);

  // Show a friendly message if the recipe doesn't exist.
  if (!recipe) {
    return (
      <div className="rd-page">
        <div className="rd-container">
          <div className="rd-card rd-center">
            <div className="rd-big-emoji">🔍</div>
            <h1>Recipe Not Found!</h1>
            <p>
              Billy couldn't find that recipe.
              Let's choose something else to cook!
            </p>

            <Link to="/recipes" className="rd-button">
              🍳 Explore Recipes
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const steps = recipe.steps || [];
  const ingredients = recipe.ingredients || [];

  const totalSteps = steps.length;

  const progress =
    totalSteps > 0
      ? Math.round(
          (completedSteps.length / totalSteps) * 100
        )
      : 0;

  const allIngredientsChecked =
    ingredients.length > 0 &&
    checkedIngredients.length === ingredients.length;

  function toggleIngredient(index) {
    setCheckedIngredients((previous) => {
      if (previous.includes(index)) {
        return previous.filter((item) => item !== index);
      }

      return [...previous, index];
    });
  }

  function completeCurrentStep() {
    if (finished || totalSteps === 0) {
      return;
    }

    setCompletedSteps((previous) => {
      if (previous.includes(currentStep)) {
        return previous;
      }

      return [...previous, currentStep];
    });

    if (currentStep < totalSteps - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      setFinished(true);
    }
  }

  function previousStep() {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  }

  function restartRecipe() {
    setCurrentStep(0);
    setCompletedSteps([]);
    setFinished(false);
    setCheckedIngredients([]);
  }

  const activeStep = steps[currentStep];

  return (
    <div className="rd-page">
      <div className="rd-container">

        {/* BACK BUTTON */}

        <Link to="/recipes" className="rd-back">
          ← Back to All Recipes
        </Link>

        {/* RECIPE HEADER */}

        <div className="rd-hero">

          <div className="rd-image-wrapper">
            {!imageFailed && recipe.image ? (
              <img
                src={recipe.image}
                alt={recipe.name}
                className="rd-image"
                onError={() => setImageFailed(true)}
              />
            ) : (
              <div className="rd-image-fallback">
                <span>{recipe.emoji || "🍽️"}</span>
              </div>
            )}
          </div>

          <div className="rd-hero-content">

            <div className="rd-recipe-emoji">
              {recipe.emoji || "🍽️"}
            </div>

            <h1>{recipe.name}</h1>

            <p className="rd-intro">
              Welcome to Billy's kitchen! 👨‍🍳
              Let's make something delicious together.
            </p>

            <div className="rd-tags">
              <span>⏱️ {recipe.time || "Quick recipe"}</span>
              <span>⭐ {recipe.difficulty || "Beginner"}</span>
              <span>🍽️ {recipe.category || "Recipe"}</span>
              <span>🌍 {recipe.cuisine || "International"}</span>
            </div>

            <p className="rd-photo-note">
              📸 Images are for illustration only.
              Your finished food may look different
              from the picture.
            </p>

          </div>
        </div>

        {/* KITCHEN SAFETY */}

        <div className="rd-safety">
          <h2>🧼 Kitchen Safety First!</h2>

          <p>
            Wash your hands before cooking.
            Ask a grown-up for help with knives,
            ovens, stoves, hot pans and blenders.
            Check ingredients for allergies before starting.
          </p>
        </div>

        {/* INGREDIENTS */}

        <div className="rd-card">

          <div className="rd-section-heading">
            <div>
              <h2>🥕 Ingredients</h2>
              <p>
                Check off each ingredient as you gather it.
              </p>
            </div>

            <span className="rd-count">
              {checkedIngredients.length}/{ingredients.length}
            </span>
          </div>

          <div className="rd-ingredients">

            {ingredients.map((ingredient, index) => {
              const checked =
                checkedIngredients.includes(index);

              return (
                <label
                  key={index}
                  className={
                    checked
                      ? "rd-ingredient rd-ingredient-checked"
                      : "rd-ingredient"
                  }
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => toggleIngredient(index)}
                  />

                  <span>{ingredient}</span>
                </label>
              );
            })}

          </div>

          {allIngredientsChecked && (
            <div className="rd-success">
              🎉 Great job! You've gathered all your ingredients!
            </div>
          )}

        </div>

        {/* COOKING STEPS */}

        <div className="rd-card">

          <div className="rd-section-heading">
            <div>
              <h2>👨‍🍳 Let's Get Cooking!</h2>
              <p>
                Follow Billy's instructions one step at a time.
              </p>
            </div>

            <span className="rd-count">
              {completedSteps.length}/{totalSteps}
            </span>
          </div>

          {/* PROGRESS BAR */}

          <div className="rd-progress-background">
            <div
              className="rd-progress-fill"
              style={{ width: `${progress}%` }}
            />
          </div>

          <p className="rd-progress-text">
            {progress}% Complete
          </p>

          {/* FINISHED CELEBRATION */}

          {finished ? (
            <div className="rd-finished">

              <div className="rd-celebration">
                🎉 🏆 🎉
              </div>

              <h2>You're a Super Chef!</h2>

              <p>
                Amazing work! You finished making
                <strong> {recipe.name}</strong>!
              </p>

              <p>
                Billy is proud of your cooking skills!
                Remember to clean up your kitchen.
              </p>

              <div className="rd-finished-buttons">

                <button
                  className="rd-button"
                  onClick={restartRecipe}
                >
                  🔄 Cook Again
                </button>

                <Link
                  to="/recipes"
                  className="rd-button rd-button-secondary"
                >
                  🍕 Try Another Recipe
                </Link>

                <Link
                  to="/achievements"
                  className="rd-button rd-button-secondary"
                >
                  🏆 View Achievements
                </Link>

              </div>

            </div>
          ) : totalSteps > 0 ? (
            <>

              {/* CURRENT STEP */}

              <div className="rd-step-card">

                <div className="rd-step-number">
                  Step {currentStep + 1} of {totalSteps}
                </div>

                <div className="rd-step-emoji">
                  {activeStep.emoji || "🥄"}
                </div>

                <h3>
                  {activeStep.title ||
                    `Step ${currentStep + 1}`}
                </h3>

                <p>{activeStep.text}</p>

              </div>

              {/* STEP NAVIGATION */}

              <div className="rd-navigation">

                <button
                  className="rd-button rd-button-secondary"
                  onClick={previousStep}
                  disabled={currentStep === 0}
                >
                  ← Previous
                </button>

                <button
                  className="rd-button"
                  onClick={completeCurrentStep}
                >
                  {currentStep === totalSteps - 1
                    ? "🏆 Finish Recipe!"
                    : "Next Step →"}
                </button>

              </div>

              {/* STEP DOTS */}

              <div className="rd-step-dots">
                {steps.map((step, index) => (
                  <button
                    key={index}
                    type="button"
                    title={`Go to step ${index + 1}`}
                    aria-label={`Go to step ${index + 1}`}
                    className={
                      index === currentStep
                        ? "rd-dot rd-dot-active"
                        : completedSteps.includes(index)
                        ? "rd-dot rd-dot-done"
                        : "rd-dot"
                    }
                    onClick={() => setCurrentStep(index)}
                  />
                ))}
              </div>

            </>
          ) : (
            <p>
              Cooking instructions are coming soon!
            </p>
          )}

        </div>

        {/* MORE RECIPES */}

        <div className="rd-bottom">
          <h2>🍽️ Hungry for More?</h2>

          <p>
            There are lots of delicious recipes
            waiting for you in Billy's kitchen!
          </p>

          <Link to="/recipes" className="rd-button">
            🔍 Find More Recipes
          </Link>
        </div>

      </div>
    </div>
  );
}
