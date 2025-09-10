import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function Navbar(){
  const navigate = useNavigate();
  const token = localStorage.getItem('token');
  const name = JSON.parse(localStorage.getItem('user'))?.name;

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  return (
    <nav className="nav">
      <div className="nav-left">
        <Link to="/" className="brand">MyKitchen</Link>
      </div>
      <div className="nav-right">
        <Link to="/">Home</Link>
        <Link to="/favorites">Favorites</Link>
        {token ? (
          <>
            <span className="user-name">Hi, {name || 'User'}</span>
            <button className="btn small" onClick={logout}>Logout</button>
          </>
        ) : (
          <>
            <Link to="/login" className="btn small">Login</Link>
            <Link to="/signup" className="btn small">Signup</Link>
          </>
        )}
      </div>
    </nav>
  )
}