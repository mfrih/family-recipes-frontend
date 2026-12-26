import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import myApi from "../../api/apiHandler";
import getErrorMessage from "../../api/getErrorMessage";
import "./RecipeFormPage.css";

const RecipeFormPage = ({ type }) => {
  const [formState, setFormState] = useState({
    name: "",
    servings: "",
    ingredients: "",
    instructions: "",
    familyId: [],
  });
  const { recipeId } = useParams();
  const [families, setFamilies] = useState([]);

  const [error, setError] = useState(null);
  const [isSaving, setIsSaving] = useState(false);

  const navigate = useNavigate();

  const fetchFamilies = async () => {
    try {
      const response = await myApi.get("/api/families/my-families");
      setFamilies(response.data);
    } catch (error) {
      console.error("Error fetching families", error);
    }
  };

  const fetchRecipe = async () => {
    try {
      const response = await myApi.get(`api/recipes/${recipeId}`);
      const recipeData = response.data;
      setFormState({
        name: recipeData.name,
        servings: recipeData.servings,
        ingredients: recipeData.ingredients,
        instructions: recipeData.instructions,
        familyId: recipeData.familyId,
      });
    } catch (error) {
      console.log("Failed to fetch recipe to update it", error);
    }
  };

  useEffect(() => {
    fetchFamilies();
    if (type === "update") {
      fetchRecipe();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [type, recipeId]);

  // this handle the change in any form field except from the family one
  const handleChange = (e) => {
    const key = e.target.id;
    const value = e.target.value;
    setFormState({ ...formState, [key]: value });
  };

  const handleToggleFamily = (e) => {
    // we get this from the fieldset data for each family
    const familyIdValue = e.target.id;
    const isChecked = e.target.checked;
    // we update the formState
    if (isChecked) {
      setFormState({
        ...formState,
        familyId: [...formState.familyId, familyIdValue],
      });
    } else {
      const filteredFamilyIds = formState.familyId.filter(
        (id) => id !== familyIdValue
      );
      setFormState({
        ...formState,
        familyId: filteredFamilyIds,
      });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSaving(true);
    try {
      if (type === "add") {
        const addRecipeResponse = await myApi.post("/api/recipes", formState);
        navigate(`/recipes/${addRecipeResponse.data._id}`);
      } else {
        const updateRecipeResponse = await myApi.put(
          `/api/recipes/${recipeId}`,
          formState
        );
        navigate(`/recipes/${updateRecipeResponse.data._id}`);
      }
    } catch (error) {
      console.error("Error whilst saving recipe", error);
      setIsSaving(false);
      setError(getErrorMessage(error));
    }
  };

  return (
    <>
      <h2 className="page-title">
        {type === "add" ? "Create a new" : "Update your"} recipe
      </h2>
      <form className="RecipeFormPage" onSubmit={handleSubmit}>
        <div className="field">
          <label htmlFor="name">Recipe name</label>
          <input
            type="text"
            id="name"
            onChange={handleChange}
            value={formState.name}
            required
          />
        </div>
        <div className="field field-short">
          <label htmlFor="servings">For how many people?</label>
          <input
            type="number"
            min="1"
            id="servings"
            onChange={handleChange}
            value={formState.servings}
            required
          />
        </div>
        <div className="field">
          <label htmlFor="ingredients">
            Ingredients <small>(one per line)</small>
          </label>
          <textarea
            id="ingredients"
            onChange={handleChange}
            value={formState.ingredients}
            rows="8"
            required
          />
        </div>
        <div className="field">
          <label htmlFor="instructions">
            Instructions <small>(one step per line)</small>
          </label>
          <textarea
            id="instructions"
            onChange={handleChange}
            value={formState.instructions}
            rows="10"
            required
          />
        </div>
        {families.length > 0 && (
          <fieldset>
            <legend>Wanna share your recipe with your family/families?</legend>
            {families.map((family) => (
              <label className="family-item" key={family._id}>
                <input
                  type="checkbox"
                  id={family._id}
                  value={family._id}
                  checked={formState.familyId.includes(family._id)}
                  onChange={handleToggleFamily}
                />
                {family.name}
              </label>
            ))}
          </fieldset>
        )}
        {error && <p className="form-error">{error}</p>}
        <button className="btn" type="submit" disabled={isSaving}>
          {type === "add" ? "Create" : "Update"} Recipe
        </button>
      </form>
    </>
  );
};

export default RecipeFormPage;
