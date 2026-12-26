import { useState } from "react";
import myApi from "../../api/apiHandler";
import getErrorMessage from "../../api/getErrorMessage";
import Slider from "../../components/Slider/Slider";
import "./RecipeGenerationPage.css";

function RecipeGenerationPage() {
  const [healthyValue, setHealthyValue] = useState(7);
  const [traditionalValue, setTraditionalValue] = useState(5);
  const [frenchValue, setFrenchValue] = useState(5);
  const [moroccanValue, setMoroccanValue] = useState(10);
  const [spicyValue, setSpicyValue] = useState(0);
  const [vegetarianValue, setVegetarianValue] = useState(5);
  const [recipe, setRecipe] = useState(null);
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleHealthyChange = (e) => {
    setHealthyValue(e.target.value);
  };
  const handleTraditionalChange = (e) => {
    setTraditionalValue(e.target.value);
  };
  const handleFrenchChange = (e) => {
    setFrenchValue(e.target.value);
  };
  const handleMoroccanChange = (e) => {
    setMoroccanValue(e.target.value);
  };
  const handleSpicyChange = (e) => {
    setSpicyValue(e.target.value);
  };
  const handleVegetarianChange = (e) => {
    setVegetarianValue(e.target.value);
  };

  async function handleRecipeGeneration() {
    setIsLoading(true);
    setError(null);
    try {
      const response = await myApi.post("/api/recipes/generate", {
        healthy: healthyValue,
        traditional: traditionalValue,
        french: frenchValue,
        moroccan: moroccanValue,
        spicy: spicyValue,
        vegetarian: vegetarianValue,
      });
      setRecipe(response.data);
    } catch (error) {
      console.error("Failed to generate recipe", error);
      setError(getErrorMessage(error));
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <>
      <h2>Let our wonderful Mamette make the perfect recipe for you!</h2>
      <div className="mamette-intro">
        <span aria-hidden="true">👵🏼</span>
        <p>
          Hi I'm Mamette. So tell me what do you fancy and I'll try and imagine
          the tastiest recipe for you. Well I'm Franco-Moroccan so my recipes
          will probably have a hint of both gastronomies.
        </p>
      </div>
      <div className="mamette-kitchen">
        <section>
          <h3>Alors on mange quoi ?</h3>
          <Slider
            label="Sain (...pourtant le gras c'est la vie !)"
            value={healthyValue}
            onChange={handleHealthyChange}
          />
          <Slider
            label="Traditionnel (...on est bien d'accord)"
            value={traditionalValue}
            onChange={handleTraditionalChange}
          />
          <Slider
            label="Français"
            value={frenchValue}
            onChange={handleFrenchChange}
          />
          <Slider
            label="Marocain"
            value={moroccanValue}
            onChange={handleMoroccanChange}
          />
          <Slider
            label="Épicé"
            value={spicyValue}
            onChange={handleSpicyChange}
          />
          <Slider
            label="Végétarien"
            value={vegetarianValue}
            onChange={handleVegetarianChange}
          />
          <button
            className="btn"
            onClick={handleRecipeGeneration}
            disabled={isLoading}
          >
            Allez, une petite recette pour moi !
          </button>
        </section>
        <section className="mamette-recipe" aria-live="polite">
          {error && <p className="form-error">{error}</p>}
          {isLoading && <p>Mamette est en cuisine...</p>}
          {!isLoading && !recipe && !error && (
            <p>Mamette attend... son stylo à la main !</p>
          )}
          {!isLoading && recipe && (
            <>
              <h3>{recipe.name}</h3>
              <p>Pour {recipe.servings} personnes</p>
              <h4>Ingrédients</h4>
              <ul>
                {recipe.ingredients.map((ingredient, index) => (
                  <li key={index}>{ingredient}</li>
                ))}
              </ul>
              <h4>Préparation</h4>
              <ol>
                {recipe.instructions.map((instruction, index) => (
                  <li key={index}>{instruction}</li>
                ))}
              </ol>
              <p>{recipe.endSentence}</p>
            </>
          )}
        </section>
      </div>
    </>
  );
}

export default RecipeGenerationPage;
