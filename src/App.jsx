
import {
  BrowserRouter,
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

import "./App.css";

function App() {
  return (
    <BrowserRouter>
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
          path="/login"
          element={<Navigate to="/dashboard" replace />}
        />

        <Route
          path="/signup"
          element={<Navigate to="/" replace />}
        />
<Route path="/ask-billy" element={<AskBilly />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
