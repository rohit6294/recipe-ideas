import { Link } from "react-router-dom";

export default function RecipeCard({ recipe }) {
  return (
    <Link
      to={`/recipe/${recipe.idMeal}`}
      className="group bg-white dark:bg-gray-800 rounded-2xl shadow-lg overflow-hidden transform hover:-translate-y-2 transition-all duration-300 ease-in-out flex flex-col"
    >
      <div className="overflow-hidden">
        <img
          src={recipe.strMealThumb}
          alt={recipe.strMeal}
          className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
        />
      </div>
      <div className="p-5 flex flex-col flex-grow">
        <h3 className="text-xl font-bold text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-300">
          {recipe.strMeal}
        </h3>
        <p className="mt-2 text-gray-600 dark:text-gray-400 text-sm flex-grow">
          {recipe.strArea} • {recipe.strCategory}
        </p>
        <span className="mt-4 text-sm font-semibold text-blue-600 dark:text-blue-400 self-start">
          View Recipe →
        </span>
      </div>
    </Link>
  );
}
