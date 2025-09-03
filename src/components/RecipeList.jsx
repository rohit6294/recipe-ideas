import RecipeCard from "./RecipeCard";

function RecipeList({ recipes }) {
  if (!recipes || recipes.length === 0) {
    return null; // Error/empty message is handled in Home.jsx
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
      {recipes.map((meal) => (
        <RecipeCard key={meal.idMeal} recipe={meal} />
      ))}
    </div>
  );
}

export default RecipeList;
