import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import myApi from "../../api/apiHandler";
import getErrorMessage from "../../api/getErrorMessage";
import OneRecipeCard from "../../components/OneRecipeCard/OneRecipeCard";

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
    <>
      <div className="section-header page-title">
        <h2>My Recipes</h2>
        <Link className="btn btn-light" to="/recipes/add">
          Add Recipe
        </Link>
      </div>
      {error && <p className="form-error">{error}</p>}
      {!recipes && !error && <p>Loading...</p>}
      {recipes?.length === 0 && <p>You haven't created any recipes yet.</p>}
      <ul className="recipe-index">
        {recipes?.map((recipe) => (
          <OneRecipeCard key={recipe._id} recipe={recipe} />
        ))}
      </ul>
    </>
  );
}

export default MyRecipesPage;
