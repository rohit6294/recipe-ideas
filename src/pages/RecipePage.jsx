import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import RecipeDetails from "../components/RecipeDetails";

export default function RecipePage() {
  const { id } = useParams();
  const [recipe, setRecipe] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchRecipe = async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}` );
        const data = await res.json();
        if (data.meals && data.meals[0]) {
          setRecipe(data.meals[0]);
        } else {
          setError("Oops! We couldn't find that recipe.");
        }
      } catch (err) {
        setError("Something went wrong while fetching the recipe. Please try again later.");
      } finally {
        setLoading(false);
      }
    };
    fetchRecipe();
  }, [id]);

  if (loading) return <p className="text-center text-xl mt-10">Loading recipe details...</p>;
  if (error) return <p className="text-center text-red-500 mt-10">{error}</p>;

  return (
    <div className="py-6 md:py-10">
      <div className="mb-6">
        <Link to="/" className="inline-flex items-center gap-2 text-blue-600 dark:text-blue-400 hover:underline">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd" />
          </svg>
          Back to Search
        </Link>
      </div>
      {recipe && <RecipeDetails recipe={recipe} />}
    </div>
   );
}
