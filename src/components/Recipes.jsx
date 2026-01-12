import { useState } from "react";
import { Link } from "react-router-dom";
import "./Recipes.css";

export const allRecipes = [
  {
    id: 1,
    name: "Pizza",
    type: "Italian",
    description: "Delicious cheesy pizza with fresh toppings.",
    img: "/img/rc/pizza.jpg",
    ingredients: ["Dough", "Cheese", "Tomato Sauce", "Toppings"],
    instructions: ["Prepare dough", "Add sauce", "Add toppings", "Bake"]
  },
  {
    id: 2,
    name: "Butter Chicken",
    type: "Indian",
    description: "Classic creamy Indian butter chicken.",
    img: "/img/rc/chicken.jpg",
    ingredients: ["Chicken", "Butter", "Spices", "Cream"],
    instructions: ["Marinate chicken", "Cook with sauce", "Add cream"]
  },
  {
    id: 3,
    name: "Burger",
    type: "American",
    description: "Juicy beef burger with lettuce and tomato.",
    img: "/img/rc/burger.jpg",
    ingredients: ["Bun", "Beef patty", "Lettuce", "Tomato", "Cheese"],
    instructions: ["Grill patty", "Assemble burger", "Serve hot"]
  },
  {
    id: 4,
    name: "Sushi",
    type: "Japanese",
    description: "Fresh sushi rolls with rice and fish.",
    img: "/img/rc/sushi.jpg",
    ingredients: ["Rice", "Fish", "Seaweed", "Vegetables"],
    instructions: ["Cook rice", "Prepare fillings", "Roll sushi"]
  },
  {
    id: 5,
    name: "Pasta",
    type: "Italian",
    description: "Spaghetti pasta with tomato sauce and herbs.",
    img: "/img/rc/pasta.jpg",
    ingredients: ["Pasta", "Tomato sauce", "Herbs", "Cheese"],
    instructions: ["Boil pasta", "Prepare sauce", "Mix and serve"]
  },
  {
    id: 6,
    name: "Tacos",
    type: "Mexican",
    description: "Soft tacos with chicken, salsa, and cheese.",
    img: "/img/rc/tacos.jpg",
    ingredients: ["Taco shells", "Chicken", "Salsa", "Cheese"],
    instructions: ["Cook chicken", "Fill tacos", "Serve with salsa"]
  }
];

export default function Recipes() {
  const [search, setSearch] = useState("");

  const filteredRecipes = allRecipes.filter(
    (recipe) =>
      recipe.name.toLowerCase().includes(search.toLowerCase()) ||
      recipe.type.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="recipes-container">
      <h1 className="recipes-title">Discover Recipes</h1>

      <div className="search-bar">
        <input
          type="text"
          placeholder="Search for a recipe or cuisine..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="recipes-grid">
        {filteredRecipes.length > 0 ? (
          filteredRecipes.map((recipe) => (
            <div className="recipe-card" key={recipe.id}>
              <div className="recipe-img">
                <img src={recipe.img} alt={recipe.name} />
              </div>
              <div className="recipe-info">
                <h3>{recipe.name}</h3>
                <p className="type">{recipe.type}</p>
                <p className="desc">{recipe.description}</p>
                <Link to={`/recipes/${recipe.id}`} className="btn">
                  View Recipe
                </Link>
              </div>
            </div>
          ))
        ) : (
          <p className="no-results">No recipes found.</p>
        )}
      </div>
    </div>
  );
}
