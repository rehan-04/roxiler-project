import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../api/client.js';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const { data } = await api.post('/auth/login', { email, password });
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data.user));
      if (data.user.role === 'ADMIN') navigate('/admin');
      else if (data.user.role === 'STORE_OWNER') navigate('/owner');
      else navigate('/stores');
    } catch (e) {
      setError(e.response?.data?.error || 'Login failed');
    }
  };

  return (
    <div className="card">
      <h2>Login</h2>
      <form className="grid" onSubmit={submit} autoComplete="off">
        <input
          name="email"
          placeholder="Email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          autoComplete="off"
          required
        />

        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <input
            name="password"
            placeholder="Password"
            type={showPassword ? 'text' : 'password'}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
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
              background: '#f0f0f0'
            }}
          >
            {showPassword ? '🙈' : '👁️'}
          </button>
        </div>

        {error && <div style={{ color: 'tomato' }}>{error}</div>}
        <button type="submit">Login</button>
      </form>

      <div className="muted" style={{ marginTop: 8 }}>
        No account? <Link to="/signup">Sign up</Link>
      </div>
    </div>
  );
}
