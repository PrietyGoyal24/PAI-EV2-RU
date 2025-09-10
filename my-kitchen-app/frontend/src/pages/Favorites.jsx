import React, { useEffect, useState } from 'react';
import api from '../services/api';
import MealCard from '../components/MealCard';

export default function Favorites(){
  const [favs, setFavs] = useState([]);

  const fetchFavs = async () => {
    try {
      const res = await api.get('/meals/favorites');
      setFavs(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => { fetchFavs(); }, []);

  const remove = async (meal) => {
    try {
      await api.delete(`/meals/favorites/${meal.mealId}`);
      setFavs(prev => prev.filter(f => f.mealId !== meal.mealId));
    } catch (err) {
      alert('Could not remove');
    }
  };

  return (
    <div className="page">
      <h1>Your Favorites</h1>
      {favs.length === 0 ? <p>No favorites yet.</p> : (
        <div className="grid">
          {favs.map(f => (
            <div className="fav-wrapper" key={f.mealId}>
              <MealCard meal={f} onFavorite={() => {}} isFavorited={true} />
              <button className="btn outline" onClick={() => remove(f)}>Remove</button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}