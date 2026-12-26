import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import myApi from "../../api/apiHandler";
import OneRecipeCard from "../OneRecipeCard/OneRecipeCard";

const FamilyRecipeList = ({ family }) => {
  const [recipes, setRecipes] = useState([]);

  const fetchFamilyRecipes = async () => {
    try {
      const response = await myApi.get(`api/families/${family._id}/recipes`);
      setRecipes(response.data);
    } catch (error) {
      console.error("Failed to fetch recipes for one family:", error);
    }
  };

  useEffect(() => {
    fetchFamilyRecipes();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [family]);

  return (
    <section className="page-section">
      <div className="section-header">
        <h3>The Family's Recipes</h3>
        <Link className="btn btn-light" to="/recipes/add">
          Add Recipe
        </Link>
      </div>
      {recipes.length === 0 ? (
        <p>
          No recipes found for this family. What a shame! Why don't you add
          some?
        </p>
      ) : (
        <ul className="recipe-index">
          {recipes.map((recipe) => (
            <OneRecipeCard key={recipe._id} recipe={recipe} />
          ))}
        </ul>
      )}
    </section>
  );
};

export default FamilyRecipeList;
