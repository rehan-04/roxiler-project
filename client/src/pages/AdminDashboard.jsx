import React, { useEffect, useState } from 'react';
import api from '../api/client.js';

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [users, setUsers] = useState([]);
  const [stores, setStores] = useState([]);
  const [uQuery, setUQuery] = useState({ search:'', role:'' });
  const [sQuery, setSQuery] = useState({ search:'' });

  const fetchStats = async () => {
    const { data } = await api.get('/admin/dashboard');
    setStats(data);
  };
  const fetchUsers = async () => {
    const { data } = await api.get('/admin/users', { params: { search: uQuery.search, role: uQuery.role || undefined, sortBy: 'name', sortOrder:'asc' } });
    setUsers(data.items);
  };
  const fetchStores = async () => {
    const { data } = await api.get('/admin/stores', { params: { search: sQuery.search, sortBy:'name', sortOrder:'asc' } });
    setStores(data.items);
  };

  useEffect(()=>{ fetchStats(); fetchUsers(); fetchStores(); }, []);

  const createUser = async (e) => {
    e.preventDefault();
    const form = new FormData(e.target);
    const payload = Object.fromEntries(form.entries());
    payload.role = payload.role || 'USER';
    try {
      await api.post('/admin/users', payload);
      e.target.reset();
      fetchUsers();
      alert('User created');
    } catch (e) {
      alert(e.response?.data?.error || 'Failed to create user');
    }
  };

  const createStore = async (e) => {
    e.preventDefault();
    const form = new FormData(e.target);
    const payload = Object.fromEntries(form.entries());
    if (payload.ownerId === '') delete payload.ownerId;
    payload.ownerId = payload.ownerId ? Number(payload.ownerId) : undefined;
    try {
      await api.post('/admin/stores', payload);
      e.target.reset();
      fetchStores();
      alert('Store created');
    } catch (e) {
      alert(e.response?.data?.error || 'Failed to create store');
    }
  };

  return (
    <div className="grid">
      <div className="card">
        <h2>Admin Dashboard</h2>
        <div className="row" style={{gap:12}}>
          <div className="tag">Users: {stats?.totalUsers ?? '—'}</div>
          <div className="tag">Stores: {stats?.totalStores ?? '—'}</div>
          <div className="tag">Ratings: {stats?.totalRatings ?? '—'}</div>
        </div>
      </div>

      <div className="card">
        <h3>Create User</h3>
        <form className="grid" onSubmit={createUser}>
          <input name="name" placeholder="Name (20-60)" required />
          <input name="email" placeholder="Email" required />
          <input name="address" placeholder="Address (max 400)" required />
          <input name="password" placeholder="Password (8-16, 1 uppercase, 1 special)" required />
          <select name="role" defaultValue="USER">
            <option value="ADMIN">ADMIN</option>
            <option value="USER">USER</option>
            <option value="STORE_OWNER">STORE_OWNER</option>
          </select>
          <button type="submit">Add User</button>
        </form>
      </div>

      <div className="card">
        <h3>Create Store</h3>
        <form className="grid" onSubmit={createStore}>
          <input name="name" placeholder="Store Name" required />
          <input name="email" placeholder="Email" type="email" required />
          <input name="address" placeholder="Address (max 400)" required />
          <input name="ownerId" placeholder="Owner ID (optional)" />
          <button type="submit">Add Store</button>
        </form>
      </div>

      <div className="card">
        <h3>All Users</h3>
        <ul>
          {users.map(u => (
            <li key={u.id}>{u.name} ({u.role})</li>
          ))}
        </ul>
      </div>

      <div className="card">
        <h3>All Stores</h3>
        <ul>
          {stores.map(s => (
            <li key={s.id}>{s.name} (Owner: {s.owner?.name ?? '—'})</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

