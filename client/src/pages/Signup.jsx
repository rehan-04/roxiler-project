import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../api/client.js';

export default function Signup() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    address: '',
    password: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  // Handle input changes
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Handle form submission
  const submit = async (e) => {
    e.preventDefault();
    setError(null);

    console.log("Submitting form:", form); // Debug log

    try {
      const response = await api.post('/auth/signup', form);
      console.log("Signup successful:", response.data);
      alert('Signup successful! Please login.');
      navigate('/login');
    } catch (err) {
      console.log("Signup error response:", err.response?.data);

      const resData = err.response?.data;

      // Safely handle backend errors: string, object, array
      if (!resData) {
        setError("Signup failed");
      } else if (typeof resData.error === "string") {
        setError(resData.error);
      } else {
        // Object or array -> stringify safely
        setError(JSON.stringify(resData.error || resData, null, 2));
      }
    }
  };

  return (
    <div className="card" style={{ maxWidth: 400, margin: 'auto', padding: 16 }}>
      <h2>Signup</h2>
      <form className="grid" onSubmit={submit} autoComplete="off">
        {/* Dummy hidden fields to block autofill */}
        <input type="text" name="fake-user" style={{ display: 'none' }} autoComplete="username" />
        <input type="password" name="fake-pass" style={{ display: 'none' }} autoComplete="current-password" />

        <input
          name="name"
          placeholder="Name (20-60 chars)"
          value={form.name}
          onChange={handleChange}
          autoComplete="off"
          required
        />
        <input
          name="email"
          placeholder="Email"
          type="email"
          value={form.email}
          onChange={handleChange}
          autoComplete="off"
          required
        />
        <input
          name="address"
          placeholder="Address (max 400 chars)"
          value={form.address}
          onChange={handleChange}
          autoComplete="off"
          required
        />

        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <input
            name="password"
            placeholder="Password (8-16, 1 uppercase, 1 special)"
            type={showPassword ? 'text' : 'password'}
            value={form.password}
            onChange={handleChange}
            autoComplete="new-password"
            style={{ flex: 1 }}
            required
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            style={{
              padding: '4px 8px',
              cursor: 'pointer',
              border: '1px solid #ccc',
              borderRadius: '4px',
              background: '#f0f0f0',
            }}
          >
            {showPassword ? '🙈' : '👁️'}
          </button>
        </div>

        {/* Error display safely */}
        {error && (
          <pre style={{ color: "tomato", marginTop: 8, whiteSpace: "pre-wrap" }}>
            {error}
          </pre>
        )}

        <button type="submit" style={{ marginTop: 12, padding: '8px 16px' }}>
          Signup
        </button>
      </form>

      <div className="muted" style={{ marginTop: 12 }}>
        Already have an account? <Link to="/login">Login</Link>
      </div>
    </div>
  );
}

