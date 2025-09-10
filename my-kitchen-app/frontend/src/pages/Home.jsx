import React, { useState } from 'react';
import axios from 'axios';
import MealCard from '../components/MealCard';
import api from '../services/api';

export default function Home(){
  const [query, setQuery] = useState('');
  const [meals, setMeals] = useState([]);
  const [loading, setLoading] = useState(false);
  const [favorites, setFavorites] = useState([]);

  React.useEffect(() => {
   
    const fetchFavs = async () => {
      try {
        const res = await api.get('/meals/favorites');
        setFavorites(res.data.map(f => f.mealId));
      } catch (err) {
      
      }
    };
    fetchFavs();
  }, []);

  const search = async (e) => {
    e.preventDefault();
    if (!query) return;
    setLoading(true);
    try {
const res = await axios.get(
  `https://www.themealdb.com/api/json/v1/1/search.php?s=${encodeURIComponent(query)}`
);      setMeals(res.data.meals || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const addFavorite = async (meal) => {
    try {
      await api.post('/meals/favorites', {
        mealId: meal.idMeal,
        mealData: meal
      });
      setFavorites(prev => [...prev, meal.idMeal]);
      alert('Added to favorites');
    } catch (err) {
      alert(err.response?.data?.message || 'Could not add favorite');
    }
  };

  return (
    <div className="page">
      <h1>Search Meals</h1>
      <form onSubmit={search} className="search-form">
        <input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search meals by name (e.g., Arrabiata)" />
        <button className="btn" type="submit">Search</button>
      </form>

      {loading ? <p>Loading...</p> : (
        <div className="grid">
          {meals.map(m => (
            <MealCard key={m.idMeal} meal={m} onFavorite={addFavorite} isFavorited={favorites.includes(m.idMeal)} />
          ))}
        </div>
      )}
    </div>
  )
}