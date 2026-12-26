import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import myApi from "../../api/apiHandler";
import getErrorMessage from "../../api/getErrorMessage";
import OneRecipeCard from "../../components/OneRecipeCard/OneRecipeCard";
// same layout and styles as the recipes section of the main page
import "../UserMainPage/UserMainPage.css";

function MyRecipesPage() {
  const [recipes, setRecipes] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchRecipes = async () => {
      try {
        const response = await myApi.get("/api/recipes/my-recipes");
        setRecipes(response.data);
      } catch (error) {
        console.error("Error fetching recipes", error);
        setError(getErrorMessage(error));
      }
    };
    fetchRecipes();
  }, []);

  return (
    <div className="UserMainPage">
      <h2>My Recipes</h2>
      <div className="my-recipes-wrapper">
        <div className="section-header">
          <Link to="/recipes/add">
            <button>⊕ Add Recipe</button>
          </Link>
        </div>
        {error && <p className="form-error">{error}</p>}
        {!recipes && !error && <p>Loading...</p>}
        {recipes?.length === 0 && <p>You haven't created any recipes yet.</p>}
        <div className="section-content">
          {recipes?.map((recipe) => (
            <OneRecipeCard key={recipe._id} recipe={recipe} />
          ))}
        </div>
      </div>
    </div>
  );
}

export default MyRecipesPage;
