import { useParams, useNavigate } from "react-router-dom";
import { allRecipes } from "./Recipes";
import "./Recipes.css";

export default function RecipeDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const recipe = allRecipes.find((r) => r.id === parseInt(id));

  if (!recipe) return <p>Recipe not found!</p>;

  return (
    <div className="recipe-detail-container">
      <button className="btn" onClick={() => navigate("/recipes")}>
        Back to Recipes
      </button>

      <h1 className="recipes-title">{recipe.name}</h1>
      <p className="type">{recipe.type}</p>
      <div className="recipe-img">
        <img src={recipe.img} alt={recipe.name} />
      </div>

      <h3>Ingredients</h3>
      <ul>
        {recipe.ingredients.map((item, idx) => (
          <li key={idx}>{item}</li>
        ))}
      </ul>

      <h3>Instructions</h3>
      <ol>
        {recipe.instructions.map((step, idx) => (
          <li key={idx}>{step}</li>
        ))}
      </ol>
    </div>
  );
}
