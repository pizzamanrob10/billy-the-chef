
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

import "./App.css";

function App() {
  return (
    <HashRouter>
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
          path="/ingredient-finder"
          element={<IngredientFinder />}
        />

        <Route
          path="/cooking-timer"
          element={<CookingTimer />}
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
          path="/login"
          element={<Navigate to="/dashboard" replace />}
        />

        <Route
          path="/signup"
          element={<Navigate to="/" replace />}
        />

      </Routes>
    </HashRouter>
  );
}

export default App;
