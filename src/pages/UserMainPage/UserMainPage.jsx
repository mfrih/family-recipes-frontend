import { useContext, useState, useEffect } from "react";
import { AuthContext } from "../../context/auth.context";
import { Link } from "react-router-dom";
import myApi from "../../api/apiHandler";
import OneFamilyCard from "../../components/OneFamilyCard/OneFamilyCard";
import OneRecipeCard from "../../components/OneRecipeCard/OneRecipeCard";

const UserMainPage = () => {
  const [families, setFamilies] = useState(null);
  const [recipes, setRecipes] = useState(null);
  const { user } = useContext(AuthContext);

  const fetchFamilies = async () => {
    try {
      const familyResponse = await myApi.get(`/api/families/my-families`);
      setFamilies(familyResponse.data);
    } catch (error) {
      console.log("Error fetching families", error);
    }
  };

  const fetchRecipes = async () => {
    try {
      const recipeResponse = await myApi.get(`/api/recipes/my-recipes`);
      setRecipes(recipeResponse.data);
    } catch (error) {
      console.log("Error fetching recipes", error);
    }
  };

  useEffect(() => {
    fetchFamilies();
    fetchRecipes();
  }, []);

  if (!families || !recipes) {
    return <p>Loading...</p>;
  }

  return (
    <>
      <h2 className="page-title">Welcome {user.username}</h2>
      <section className="page-section">
        <div className="section-header">
          <h3>Your family Recipe Books</h3>
          <Link className="btn btn-light" to="/my-families/add">
            Add Family
          </Link>
        </div>
        {families.length === 0 ? (
          <p>You don't belong to any family. Consider creating your own.</p>
        ) : (
          <div className="family-shelf">
            {families.map((family) => (
              <OneFamilyCard key={family._id} family={family} />
            ))}
          </div>
        )}
      </section>
      <section className="page-section">
        <div className="section-header">
          <h3>Your added recipes</h3>
          <Link className="btn btn-light" to="/recipes/add">
            Add Recipe
          </Link>
        </div>
        {recipes.length === 0 ? (
          <p>
            You haven't created any recipes yet. Why don't you add one and share
            it with your family?
          </p>
        ) : (
          <ul className="recipe-index">
            {recipes.map((recipe) => (
              <OneRecipeCard key={recipe._id} recipe={recipe} />
            ))}
          </ul>
        )}
      </section>
    </>
  );
};

export default UserMainPage;
