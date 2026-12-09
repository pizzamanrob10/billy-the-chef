
import { useState, useEffect, useRef } from "react";

import {
  HashRouter,
  Routes,
  Route,
  Navigate
} from "react-router-dom";

// Original pages
import Home from "./pages/Home";
import Dashboard from "./pages/Dashboard";
import CookingSchool from "./pages/CookingSchool";
import RecipeFinder from "./pages/RecipeFinder";
import RecipeDetail from "./pages/RecipeDetail";
import Achievements from "./pages/Achievements";
import AskBilly from "./pages/AskBilly";

// Update 2.0
import IngredientFinder from "./pages/IngredientFinder";
import CookingTimer from "./pages/CookingTimer";
import Favorites from "./pages/Favorites";

// Update 2.1
import RecipeWheel from "./pages/RecipeWheel";

import "./App.css";

const CURRENT_VERSION = "2.1";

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

        let alreadyDismissed = false;

        try {
          alreadyDismissed = localStorage.getItem(
            `billy-dismissed-${version}`
          ) === "true";
        } catch {}

        if (
          active &&
          isNewer &&
          !alreadyDismissed &&
          !dismissed.current.has(version)
        ) {
          setNewVersion(version);
        }
      } catch {
        // Try again during the next check.
      }
    }

    checkForUpdate();

    const timer = setInterval(
      checkForUpdate,
      60000
    );

    window.addEventListener("focus", checkForUpdate);

    return () => {
      active = false;
      clearInterval(timer);
      window.removeEventListener(
        "focus",
        checkForUpdate
      );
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
        aria-label="Dismiss update notification"
        style={{
          position: "absolute",
          top: "10px",
          right: "15px",
          background: "transparent",
          color: "#64748b",
          border: "none",
          fontSize: "30px",
          cursor: "pointer"
        }}
      >
        ×
      </button>

      <div style={{ fontSize: "65px" }}>
        🎉
      </div>

      <h2 style={{ color: "#7938e8" }}>
        New Update Available!
      </h2>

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
function App() {
  return (
    <HashRouter>

      <UpdatePopup />

      <Routes>

        <Route
          path="/"
          element={<Home />}
        />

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

export default App;
