import { Link } from "react-router-dom"
import "./MealCard.css"
export default function MealCard({meal}){
  return(
    <div className="meal-card">
      <img src={meal.strMealThumb} alt={meal.strMeal} />
      <h3>{meal.strMeal}</h3>
      <p>{meal.strArea} •{meal.strCatgory}</p>
       <Link to={`/meal/${meal.idMeal}`} className="view-btn">View Recipe</Link>
    </div>
  )
}