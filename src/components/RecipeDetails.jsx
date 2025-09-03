export default function RecipeDetails({ recipe }) {
  const ingredients = [];
  for (let i = 1; i <= 20; i++) {
    const ingredient = recipe[`strIngredient${i}`];
    const measure = recipe[`strMeasure${i}`];
    if (ingredient && ingredient.trim() !== "") {
      ingredients.push(`${measure} ${ingredient}`);
    }
  }

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl overflow-hidden">
      <div className="grid grid-cols-1 md:grid-cols-2">
        <div className="md:order-2">
          <img
            src={recipe.strMealThumb}
            alt={recipe.strMeal}
            className="w-full h-64 md:h-full object-cover"
          />
        </div>
        <div className="p-6 md:p-8 md:order-1">
          <span className="text-sm font-semibold text-blue-600 dark:text-blue-400 uppercase tracking-wider">
            {recipe.strCategory} • {recipe.strArea}
          </span>
          <h1 className="text-3xl md:text-4xl font-extrabold mt-2 text-gray-900 dark:text-white">
            {recipe.strMeal}
          </h1>
          {recipe.strTags && (
            <div className="mt-4 flex flex-wrap gap-2">
              {recipe.strTags.split(',').map(tag => (
                <span key={tag} className="bg-gray-200 dark:bg-gray-700 text-xs font-medium px-2.5 py-1 rounded-full">
                  #{tag}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
      <div className="p-6 md:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">📝 Instructions</h2>
            <div className="prose prose-lg dark:prose-invert max-w-none text-gray-700 dark:text-gray-300">
              {recipe.strInstructions.split('\n').map((line, index) => (
                <p key={index}>{line}</p>
              ))}
            </div>
          </div>
          <div>
            <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">🥗 Ingredients</h2>
            <ul className="space-y-2">
              {ingredients.map((item, index) => (
                <li key={index} className="flex items-center gap-3">
                  <span className="bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 text-xs font-bold w-6 h-6 flex items-center justify-center rounded-full">
                    {index + 1}
                  </span>
                  <span className="text-gray-700 dark:text-gray-300">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
