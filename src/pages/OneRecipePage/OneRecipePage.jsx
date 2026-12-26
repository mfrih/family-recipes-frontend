import { useState, useEffect, useContext } from "react";
import { AuthContext } from "../../context/auth.context";
import { useParams, useNavigate, Link } from "react-router-dom";
import myApi from "../../api/apiHandler";
import getErrorMessage from "../../api/getErrorMessage";
import "./OneRecipePage.css";

function OneRecipePage() {
  const [recipe, setRecipe] = useState(null);
  const [familyNames, setFamilyNames] = useState([]);
  const [error, setError] = useState(null);
  const { recipeId } = useParams();
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  const fetchRecipe = async () => {
    try {
      const response = await myApi.get(`api/recipes/${recipeId}`);
      setRecipe(response.data);
      // get the familyId array from response.data to pass it to the fonction that will fetch family names
      fetchFamilyNames(response.data.familyId);
    } catch (error) {
      console.error("Failed to fetch recipe:", error);
      setError(getErrorMessage(error));
    }
  };

  //fetch Family Names, since the recipe only has familyIds
  const fetchFamilyNames = async (familyIds) => {
    // families the user doesn't belong to can't be read: they are left out
    const results = await Promise.allSettled(
      familyIds.map((familyId) => myApi.get(`/api/families/${familyId}`))
    );
    setFamilyNames(
      results
        .filter((result) => result.status === "fulfilled")
        .map((result) => result.value.data.name)
    );
  };

  useEffect(() => {
    setError(null);
    setRecipe(null);
    fetchRecipe();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [recipeId]);

  const handleDelete = async () => {
    if (
      window.confirm(
        "Are you sure about deleting this recipe? Your family members won't be able to access it anymore"
      )
    )
      try {
        await myApi.delete(`api/recipes/${recipeId}`);
        navigate("/my-recipes");
      } catch (error) {
        console.error("Failed to delete recipe", error);
      }
  };

  function formatListItems(text) {
    return text.split("\n").map(
      (item, index) => item.trim() && <li key={index}>{item}</li> // This checks if the item is not empty
    );
  }

  if (error) {
    return <p className="form-error">{error}</p>;
  }

  if (!recipe) {
    return <p>Loading...</p>;
  }

  return (
    <article className="OneRecipePage">
      <header>
        <h2>{recipe.name}</h2>
        <p>
          For {recipe.servings} people, by{" "}
          {recipe.creatorId?.username ?? "a former member"}
        </p>
        {user && user._id === recipe.creatorId?._id && (
          <div className="recipe-buttons">
            <Link className="btn btn-light" to={`/recipes/update/${recipeId}`}>
              Update Recipe
            </Link>
            <button className="btn-text" onClick={handleDelete}>
              Delete Recipe
            </button>
          </div>
        )}
      </header>
      <section className="recipe-ingredients">
        <h3>Ingredients</h3>
        <ul>{formatListItems(recipe.ingredients)}</ul>
      </section>
      <section className="recipe-steps">
        <h3>Instructions</h3>
        <ol>{formatListItems(recipe.instructions)}</ol>
      </section>
      <footer>
        <h3>Families shared with</h3>
        <p>
          {familyNames.length > 0
            ? familyNames.join(", ")
            : "This recipe has not been shared with any family, yet."}
        </p>
      </footer>
    </article>
  );
}

export default OneRecipePage;
