import { useState, useEffect } from "react";
import SearchBar from "../components/SearchBar";
import RecipeCard from "../components/RecipeCard";
import RecipeList from "../components/RecipeList";

export default function Home() {
  const [query, setQuery] = useState("");
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [mood, setMood] = useState('');

  const fetchRecipes = async (searchQuery) => {
    if (!searchQuery) return;
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${searchQuery}` );
      const data = await res.json();
      if (data.meals) {
        setRecipes(data.meals);
      } else {
        setRecipes([]);
        setError("No recipes found for your search. Please try another ingredient or dish!");
      }
    } catch (err) {
      setError("Sorry, we couldn't fetch recipes at the moment. Please check your connection and try again.");
      setRecipes([]);
    } finally {
      setLoading(false);
    }
  };

  const handleMoodSearch = (mood) => {
    setMood(mood);
    setQuery(mood);
    fetchRecipes(mood);
  };

  useEffect(() => {
    // Fetch a default set of recipes on initial load
    fetchRecipes("chicken");
  }, []);

  return (
    <div className="py-8 md:py-12">
      <div className="text-center mb-10">
        <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-white tracking-tight">
          Find Your Next Favorite Meal
        </h1>
        <p className="mt-4 text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
          Search for recipes by ingredient, dish, or even your mood!
        </p>
      </div>
      
      <SearchBar query={query} setQuery={setQuery} onSearch={() => fetchRecipes(query)} />

      <div className="flex justify-center gap-2 sm:gap-4 my-6 flex-wrap">
        <button onClick={() => handleMoodSearch('Pasta')} className="mood-button bg-yellow-400 hover:bg-yellow-500">🍝 Comfort Food</button>
        <button onClick={() => handleMoodSearch('Salad')} className="mood-button bg-green-400 hover:bg-green-500">🥗 Feeling Healthy</button>
        <button onClick={() => handleMoodSearch('Cake')} className="mood-button bg-pink-400 hover:bg-pink-500">🍰 Sweet Tooth</button>
        <button onClick={() => handleMoodSearch('Soup')} className="mood-button bg-orange-400 hover:bg-orange-500">🍲 Quick & Easy</button>
      </div>

      {loading && <p className="text-center text-xl mt-8">Searching for delicious recipes...</p>}
      {error && <p className="text-center text-red-500 bg-red-100 dark:bg-red-900/50 p-4 rounded-lg mt-8">{error}</p>}
      
      {!loading && !error && <RecipeList recipes={recipes} />}
    </div>
  );
}
