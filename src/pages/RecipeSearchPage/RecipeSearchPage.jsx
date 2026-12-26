import { useState } from "react";
import myApi from "../../api/apiHandler";
import OneRecipeCard from "../../components/OneRecipeCard/OneRecipeCard";
import "./RecipeSearchPage.css";

const RecipeSearch = () => {
  const [searchQuery, setSearchQuery] = useState("");
  // null until a search is done
  const [recipes, setRecipes] = useState(null);

  const handleSearch = async (e) => {
    e.preventDefault();
    try {
      const response = await myApi.get("/api/recipes", {
        params: { searchQuery },
      });
      setRecipes(response.data);
    } catch (error) {
      console.error("Error fetching recipes", error);
    }
  };

  return (
    <>
      <h2>What would you like to eat?</h2>
      <p className="search-intro">
        Have an ingredient in mind? The name of a recipe? Our powerful search
        will look into all the recipes you have access to...
      </p>
      <form className="search-container" onSubmit={handleSearch}>
        <input
          type="text"
          placeholder="Search for recipes..."
          aria-label="Search for recipes"
          enterKeyHint="search"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        <button className="btn">Search</button>
      </form>
      {recipes?.length === 0 && <p>No recipe found.</p>}
      <ul className="recipe-index">
        {recipes?.map((recipe) => (
          <OneRecipeCard key={recipe._id} recipe={recipe} />
        ))}
      </ul>
    </>
  );
};

export default RecipeSearch;
