import React, { useEffect, useState } from "react";
import api from "../api/client.js";

export default function Stores() {
  const [stores, setStores] = useState([]);
  const [ratings, setRatings] = useState([]);

  const fetchStores = async () => {
    try {
      const { data } = await api.get("/user/stores");
      setStores(data.items);
    } catch (err) {
      console.error(err);
      alert("Failed to fetch stores");
    }
  };

  const fetchRatings = async () => {
    try {
      const { data } = await api.get("/user/ratings");
      setRatings(data.items);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchStores();
    fetchRatings();
  }, []);

  const addRating = async (e) => {
    e.preventDefault();
    const form = new FormData(e.target);
    const payload = Object.fromEntries(form.entries());
    payload.storeId = Number(payload.storeId);
    payload.value = Number(payload.score);
    delete payload.score;

    try {
      await api.post(`/user/stores/${payload.storeId}/ratings`, payload);
      e.target.reset();
      fetchRatings();
      alert("Rating submitted");
    } catch (err) {
      alert(err.response?.data?.error || "Failed to add rating");
    }
  };

  return (
    <div className="grid">
      <div className="card">
        <h2>Available Stores</h2>
        <ul>
          {stores.map((s) => (
            <li key={s.id}>
              {s.name} – {s.description} – Avg: {s.overallRating ?? "N/A"}⭐
            </li>
          ))}
        </ul>
      </div>

      <div className="card">
        <h3>Add Rating</h3>
        <form className="grid" onSubmit={addRating}>
          <select name="storeId" required>
            <option value="">Select Store</option>
            {stores.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name}
              </option>
            ))}
          </select>
          <input
            name="score"
            type="number"
            min="1"
            max="5"
            placeholder="Score (1-5)"
            required
          />
          <input name="comment" placeholder="Comment" />
          <button type="submit">Submit Rating</button>
        </form>
      </div>

      <div className="card">
        <h3>Your Ratings</h3>
        <ul>
          {ratings.map((r) => (
            <li key={r.id}>
              {r.store?.name ?? "Unknown"}: {r.value}⭐ – {r.comment}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}




