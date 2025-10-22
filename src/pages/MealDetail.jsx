import { useEffect, useState } from "react"
import { Link, useParams } from "react-router-dom";
import "./MealDetail.css"
export default function MealDetail(){
  const {id}=useParams();
  const [meal, setMeal]=useState(null);

  useEffect(()=>{
    fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`).then((res)=>res.json()).then((data)=>setMeal(data.meals[0]));
  },[id]);

  if(!meal)return <p>Loading...</p>;
const ingredients=[];
for(let i=1;i<=20;i++){
  const ing=meal[`strIngredient${i}`];
  const measure=meal[`strMeasure${i}`];
  if(ing) ingredients.push(`${ing}-${measure}`);
}

  return(
    <div className="meal-detail">
      <img src={meal.strMealThumb} alt={meal.strMeal} />
      <h2>{meal.strMeal}</h2>
      <p><b>Category:</b>{meal.strCategory}</p>
      <p><b>Area:</b>{meal.strArea}</p>
      <h3>Ingredients:</h3>
      <ul>
        {ingredients.map((item, index)=><li key={index}>{item}</li>)}
      </ul>
      <h3>Instructions</h3>
      <p>{meal.strInstructions}</p>

      <Link to="/" className="back-btn">⬅ Back to Home</Link>
    </div>
  )
}