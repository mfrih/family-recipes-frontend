import { useEffect, useState } from "react";
import { Link, Route, Routes, useLocation } from "react-router-dom";
import "./App.css";
import HomePage from "./pages/HomePage/HomePage";
import SignUpPage from "./pages/SignUpPage/SignUpPage";
import LoginPage from "./pages/LoginPage/LoginPage";
import UserMainPage from "./pages/UserMainPage/UserMainPage";
import FamilyPage from "./pages/FamilyPage/FamilyPage";
import NavBar from "./components/NavBar/NavBar";
import AddFamily from "./pages/AddFamily/AddFamily";
import MyRecipesPage from "./pages/MyRecipesPage/MyRecipesPage";
import RecipeFormPage from "./pages/RecipeFormPage/RecipeFormPage";
import OneRecipePage from "./pages/OneRecipePage/OneRecipePage";
import IsAuthenticated from "./components/Routing/IsAuthenticated";
import RecipeSearchPage from "./pages/RecipeSearchPage/RecipeSearchPage";
import LayoutWithSidebar from "./components/LayoutWithSidebar/LayoutWithSidebar";
import RecipeGenerationPage from "./pages/RecipeGenerationPage/RecipeGenerationPage";

// pages displayed with the side menu
const PAGES_WITH_MENU = /^\/(welcome|my-families|my-recipes|recipes)(\/|$)/;

function App() {
  const { pathname } = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const closeMenu = () => setIsMenuOpen(false);

  // a new page starts at the top, with the menu closed
  useEffect(() => {
    setIsMenuOpen(false);
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <>
      <NavBar
        hasMenu={PAGES_WITH_MENU.test(pathname)}
        isMenuOpen={isMenuOpen}
        onToggleMenu={() => setIsMenuOpen(!isMenuOpen)}
      />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/signup" element={<SignUpPage />} />
        <Route path="/login" element={<LoginPage />} />

        <Route element={<IsAuthenticated />}>
          <Route
            element={
              <LayoutWithSidebar isMenuOpen={isMenuOpen} closeMenu={closeMenu} />
            }
          >
            <Route path="/welcome" element={<UserMainPage />} />
            <Route path="/my-families/:familyId" element={<FamilyPage />} />
            <Route path="/my-families/add" element={<AddFamily />} />
            <Route path="/my-recipes" element={<MyRecipesPage />} />
            <Route
              path="/recipes/add"
              element={<RecipeFormPage key="add" type="add" />}
            />
            <Route
              path="/recipes/update/:recipeId"
              element={<RecipeFormPage key="update" type="update" />}
            />
            <Route path="/recipes/search" element={<RecipeSearchPage />} />
            <Route path="/recipes/:recipeId" element={<OneRecipePage />} />
            <Route
              path="/recipes/generated-by-MametteAI"
              element={<RecipeGenerationPage />}
            />
          </Route>
        </Route>

        <Route
          path="*"
          element={
            <main className="not-found">
              <h2 className="page-title">This page does not exist.</h2>
              <Link className="btn" to="/">
                Back to the home page
              </Link>
            </main>
          }
        />
      </Routes>
    </>
  );
}

export default App;
