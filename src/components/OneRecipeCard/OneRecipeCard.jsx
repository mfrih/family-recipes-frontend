import { Link } from "react-router-dom";
import "./OneRecipeCard.css";

// One line of the table of contents: to be placed in a <ul className="recipe-index">
function OneRecipeCard({ recipe }) {
  return (
    <li>
      <Link to={`/recipes/${recipe._id}`} className="OneRecipeCard">
        <span className="recipe-name">{recipe.name}</span>
        <span className="recipe-dots" aria-hidden="true" />
        <span className="recipe-servings">for {recipe.servings}</span>
        <span className="recipe-author">
          by {recipe.creatorId?.username ?? "a former member"}
        </span>
      </Link>
    </li>
  );
}

export default OneRecipeCard;
