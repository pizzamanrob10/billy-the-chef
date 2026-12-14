
import { useState, useEffect, useRef } from "react";

import {
  HashRouter,
  Routes,
  Route,
  Navigate
} from "react-router-dom";

import Home from "./pages/Home";
import Dashboard from "./pages/Dashboard";
import CookingSchool from "./pages/CookingSchool";
import RecipeFinder from "./pages/RecipeFinder";
import RecipeDetail from "./pages/RecipeDetail";
import Achievements from "./pages/Achievements";
import AskBilly from "./pages/AskBilly";
import IngredientFinder from "./pages/IngredientFinder";
import CookingTimer from "./pages/CookingTimer";
import Favorites from "./pages/Favorites";
import RecipeWheel from "./pages/RecipeWheel";
import UnitConverter from "./pages/UnitConverter";
import CookingQuiz from "./pages/CookingQuiz";
import MealPlanner from "./pages/MealPlanner";
import ShoppingList from "./pages/ShoppingList";
import RecipeOfTheDay from "./pages/RecipeOfTheDay";
import RecipeBook from "./pages/RecipeBook";

import "./App.css";
import "./DarkMode.css";

const CURRENT_VERSION = "3.0";

// DARK MODE

function ThemeToggle() {
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem("billy-website-theme")
        === "dark" ? "dark" : "light";
    } catch {
      return "light";
    }
  });

  useEffect(() => {
    document.documentElement.dataset.billyTheme = theme;

    try {
      localStorage.setItem("billy-website-theme", theme);
    } catch {}
  }, [theme]);

  return (
    <button
      type="button"
      className="billy-theme-toggle"
      aria-pressed={theme === "dark"}
      onClick={() =>
        setTheme(previous =>
          previous === "light" ? "dark" : "light"
        )
      }
    >
      {theme === "dark"
        ? "☀️ Light Mode"
        : "🌙 Dark Mode"}
    </button>
  );
}

// AUTOMATIC UPDATE POPUP

function UpdatePopup() {
  const [newVersion, setNewVersion] = useState(null);
  const dismissed = useRef(new Set());

  useEffect(() => {
    let active = true;

    async function checkForUpdate() {
      try {
        const response = await fetch(
          `${import.meta.env.BASE_URL}version.json?t=${Date.now()}`,
          { cache: "no-store" }
        );

        if (!response.ok) return;

        const data = await response.json();
        const version = data.version;

        if (typeof version !== "string") return;

        const isNewer = version.localeCompare(
          CURRENT_VERSION,
          undefined,
          { numeric: true }
        ) > 0;

        let saved = false;

        try {
          saved = localStorage.getItem(
            `billy-dismissed-${version}`
          ) === "true";
        } catch {}

        if (!active) return;

        if (
          isNewer &&
          !saved &&
          !dismissed.current.has(version)
        ) {
          setNewVersion(version);
        } else {
          setNewVersion(null);
        }
      } catch {
        // Try again later.
      }
    }

    checkForUpdate();

    const timer = setInterval(checkForUpdate, 60000);

    window.addEventListener("focus", checkForUpdate);

    return () => {
      active = false;
      clearInterval(timer);
      window.removeEventListener("focus", checkForUpdate);
    };
  }, []);

  function closePopup() {
    dismissed.current.add(newVersion);

    try {
      localStorage.setItem(
        `billy-dismissed-${newVersion}`,
        "true"
      );
    } catch {}

    setNewVersion(null);
  }

  function refreshWebsite() {
    const url = new URL(window.location.href);
    url.searchParams.set("_update", Date.now());
    window.location.replace(url.toString());
  }

  if (!newVersion) return null;

  return (
    <section
      role="region"
      aria-label="Website update notification"
      style={{
        position: "fixed",
        top: "50%",
        left: "50%",
        transform: "translate(-50%, -50%)",
        zIndex: 99999,
        background: "white",
        color: "#49316b",
        border: "3px solid #7938e8",
        padding: "30px",
        borderRadius: "25px",
        width: "calc(100% - 40px)",
        maxWidth: "420px",
        maxHeight: "85vh",
        overflowY: "auto",
        boxSizing: "border-box",
        textAlign: "center",
        boxShadow: "0 10px 60px #00000050"
      }}
    >

      <button
        type="button"
        onClick={closePopup}
        aria-label="Dismiss this update permanently"
        style={{
          position: "absolute",
          top: "10px",
          right: "15px",
          border: "none",
          background: "transparent",
          color: "#64748b",
          fontSize: "30px",
          cursor: "pointer"
        }}
      >
        ×
      </button>

      <div style={{ fontSize: "65px" }}>🎉</div>

      <h2>New Update Available!</h2>

      <p>
        Billy the Chef has a new update!
        Refresh to enjoy the latest features.
      </p>

      <h3>Version {newVersion}</h3>

      <button
        type="button"
        onClick={refreshWebsite}
        style={{
          background: "#7938e8",
          color: "white",
          border: "none",
          borderRadius: "15px",
          padding: "16px",
          width: "100%",
          fontSize: "18px",
          fontWeight: "bold",
          cursor: "pointer"
        }}
      >
        🔄 Refresh Now
      </button>

      <p style={{ fontSize: "12px" }}>
        Click X to permanently dismiss this update.
      </p>

    </section>
  );
}

// MAIN WEBSITE

export default function App() {
  return (
    <HashRouter>

      <ThemeToggle />
      <UpdatePopup />

      <Routes>

        <Route path="/" element={<Home />} />

        <Route
          path="/dashboard"
          element={<Dashboard />}
        />

        <Route
          path="/cooking-school"
          element={<CookingSchool />}
        />

        <Route
          path="/recipes"
          element={<RecipeFinder />}
        />

        <Route
          path="/recipes/:recipeId"
          element={<RecipeDetail />}
        />

        <Route
          path="/achievements"
          element={<Achievements />}
        />

        <Route
          path="/ask-billy"
          element={<AskBilly />}
        />

        <Route
          path="/ingredient-finder"
          element={<IngredientFinder />}
        />

        <Route
          path="/cooking-timer"
          element={<CookingTimer />}
        />

        <Route
          path="/favorites"
          element={<Favorites />}
        />

        <Route
          path="/recipe-wheel"
          element={<RecipeWheel />}
        />

        <Route
          path="/unit-converter"
          element={<UnitConverter />}
        />

        <Route
          path="/cooking-quiz"
          element={<CookingQuiz />}
        />

        <Route
          path="/meal-planner"
          element={<MealPlanner />}
        />

        <Route
          path="/shopping-list"
          element={<ShoppingList />}
        />

        <Route
          path="/recipe-of-the-day"
          element={<RecipeOfTheDay />}
        />

        <Route
          path="/recipe-book"
          element={<RecipeBook />}
        />

        <Route
          path="/login"
          element={<Navigate to="/dashboard" replace />}
        />

        <Route
          path="/signup"
          element={<Navigate to="/" replace />}
        />

        <Route
          path="*"
          element={<Navigate to="/" replace />}
        />

      </Routes>

    </HashRouter>
  );
}
