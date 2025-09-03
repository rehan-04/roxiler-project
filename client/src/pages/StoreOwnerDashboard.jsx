import React, { useEffect, useState } from 'react';
import api from '../api/client.js';

export default function StoreOwnerDashboard() {
  const [store, setStore] = useState(null);
  const [ratings, setRatings] = useState([]);

  const fetchDashboard = async () => {
    try {
      const { data } = await api.get('/owner/dashboard');
      setStore(data.store);
      setRatings(data.raters);
    } catch (e) {
      alert(e.response?.data?.error || 'Failed to fetch dashboard');
    }
  };

  const createStore = async (e) => {
    e.preventDefault();
    const form = new FormData(e.target);
    const payload = Object.fromEntries(form.entries());

    try {
      await api.post('/owner/stores', payload);
      e.target.reset();
      fetchDashboard();
      alert('Store created successfully');
    } catch (e) {
      alert(e.response?.data?.error || 'Failed to create store');
    }
  };

  useEffect(() => { fetchDashboard(); }, []);

  return (
    <div className="grid">
      <div className="card">
        <h2>Store Owner Dashboard</h2>
        {store ? (
          <>
            <h3>Your Store</h3>
            <p>Name: {store.name}</p>
            <p>Email: {store.email}</p>
            <p>Address: {store.address}</p>
            <p>Average Rating: {store.averageRating ?? '—'}</p>

            <h4>Ratings</h4>
            <ul>
              {ratings.map(r => (
                <li key={r.id}>{r.name} ({r.email}): {r.value}⭐</li>
              ))}
            </ul>
          </>
        ) : (
          <p>No store assigned yet.</p>
        )}
      </div>

      <div className="card">
        <h3>Create New Store</h3>
        <form className="grid" onSubmit={createStore}>
          <input name="name" placeholder="Store Name" required />
          <input name="email" placeholder="Store Email" type="email" required />
          <input name="address" placeholder="Address (max 400)" required />
          <button type="submit">Add Store</button>
        </form>
      </div>
    </div>
  );
}


