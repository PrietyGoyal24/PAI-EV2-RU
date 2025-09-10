import React from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import api from '../services/api';

export default function RecipeDetail(){
  const { id } = useParams();
  const [meal, setMeal] = React.useState(null);

  React.useEffect(() => {
    const fetch = async () => {
     
      try {
        const res = await axios.get('https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}');
        setMeal(res.data.meals?.[0] || null);
      } catch (err) {
        console.error(err);
      }
    };
    fetch();
  }, [id]);

  const addFavorite = async () => {
    try {
      await api.post('/meals/favorites', { mealId: id, mealData: meal });
      alert('Saved to favorites');
    } catch (err) {
      alert(err.response?.data?.message || 'Login required or error');
    }
  };

  if (!meal) return <div className="page"><p>Loading recipe...</p></div>;

  const ingredients = [];
  for (let i = 1; i <= 20; i++) {
    const ing = meal[`strIngredient${i}`];
    const measure = meal[`strMeasure${i}`];
    if (ing) ingredients.push(`${ing} - ${measure || ''}`);
  }

  return (
    <div className="page recipe-detail">
      <h1>{meal.strMeal}</h1>
      <div className="recipe-grid">
        <img src={meal.strMealThumb} alt={meal.strMeal} />
        <div>
          <p><strong>Category:</strong> {meal.strCategory}</p>
          <p><strong>Area:</strong> {meal.strArea}</p>
          <button className="btn" onClick={addFavorite}>Save to Favorites</button>
          <h3>Ingredients</h3>
          <ul>{ingredients.map((i, idx) => <li key={idx}>{i}</li>)}</ul>
        </div>
      </div>
      <div className="instructions">
        <h3>Instructions</h3>
        <p>{meal.strInstructions}</p>
      </div>
    </div>
  )
}