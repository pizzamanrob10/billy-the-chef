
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

// Website styles
import "./App.css";

function App() {
  return (
    <HashRouter>
      <Routes>

        {/* HOME */}
        <Route
          path="/"
          element={<Home />}
        />

        {/* DASHBOARD */}
        <Route
          path="/dashboard"
          element={<Dashboard />}
        />

        {/* COOKING SCHOOL */}
        <Route
          path="/cooking-school"
          element={<CookingSchool />}
        />

        {/* RECIPE FINDER */}
        <Route
          path="/recipes"
          element={<RecipeFinder />}
        />

        {/* RECIPE DETAILS */}
        <Route
          path="/recipes/:recipeId"
          element={<RecipeDetail />}
        />

        {/* COOKING ACHIEVEMENTS */}
        <Route
          path="/achievements"
          element={<Achievements />}
        />

        {/* ASK BILLY 2.0 */}
        <Route
          path="/ask-billy"
          element={<AskBilly />}
        />

        {/* INGREDIENT FINDER */}
        <Route
          path="/ingredient-finder"
          element={<IngredientFinder />}
        />

        {/* COOKING TIMER */}
        <Route
          path="/cooking-timer"
          element={<CookingTimer />}
        />

        {/* FAVORITE RECIPES */}
        <Route
          path="/favorites"
          element={<Favorites />}
        />

        {/* NEW RECIPE WHEEL */}
        <Route
          path="/recipe-wheel"
          element={<RecipeWheel />}
        />

        {/* OLD LOGIN REDIRECT */}
        <Route
          path="/login"
          element={
            <Navigate to="/dashboard" replace />
          }
        />

        {/* OLD SIGNUP REDIRECT */}
        <Route
          path="/signup"
          element={
            <Navigate to="/" replace />
          }
        />

        {/* UNKNOWN PAGE REDIRECT */}
        <Route
          path="*"
          element={
            <Navigate to="/" replace />
          }
        />

      </Routes>
    </HashRouter>
  );
}

export default App;
