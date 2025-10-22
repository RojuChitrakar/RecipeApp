import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./Home.css";

export default function Home() {
  const [searchTerm, setSearchTerm] = useState("");
  const [meals, setMeals] = useState([]);
  const [error, setError] = useState("");

  // Default load some meals (e.g., "chicken" meals)
  useEffect(() => {
    fetch("https://www.themealdb.com/api/json/v1/1/search.php?s=chicken")
      .then((res) => res.json())
      .then((data) => {
        if (data.meals) setMeals(data.meals.slice(0, 6)); // show only 6
      });
  }, []);

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!searchTerm) {
      setError("Please enter a dish name!");
      return;
    }
    const res = await fetch(
      `https://www.themealdb.com/api/json/v1/1/search.php?s=${searchTerm}`
    );
    const data = await res.json();
    if (data.meals) {
      setMeals(data.meals);
      setError("");
    } else {
      setError("No meals found!");
      setMeals([]);
    }
  };

  return (
    <div className="home">
      <h1>Find Your Favorite Recipe </h1>

      <form onSubmit={handleSearch} className="search-form">
        <input
          type="text"
          placeholder="Search recipes..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <button type="submit">Search</button>
      </form>

      {error && <p className="error">{error}</p>}

      <div className="meal-grid">
        {meals.map((meal) => (
          <div key={meal.idMeal} className="meal-card">
            <img src={meal.strMealThumb} alt={meal.strMeal} />
            <h3>{meal.strMeal}</h3>
            <p>{meal.strCategory}</p>
            <Link to={`/meal/${meal.idMeal}`} className="view-btn">
              View Recipe
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
