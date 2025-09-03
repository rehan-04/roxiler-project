import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function Navbar() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user') || 'null');
  const logout = () => { localStorage.clear(); navigate('/login'); };
  return (
    <div className="row" style={{justifyContent:'space-between', marginBottom: 16}}>
      <div className="row" style={{gap:12}}>
        <Link to="/" className="tag">Roxiler Ratings</Link>
        {user?.role === 'ADMIN' && <Link to="/admin" className="tag">Admin</Link>}
        {user?.role === 'USER' && <Link to="/stores" className="tag">Stores</Link>}
        {user?.role === 'STORE_OWNER' && <Link to="/owner" className="tag">Owner</Link>}
        {user && <Link to="/change-password" className="tag">Change Password</Link>}
      </div>
      <div className="row" style={{gap:8}}>
        {user ? (<>
          <span className="muted">{user.name} • {user.role}</span>
          <button onClick={logout}>Logout</button>
        </>) : (<>
          <Link to="/login"><button>Login</button></Link>
          <Link to="/signup"><button>Signup</button></Link>
        </>)}
      </div>
    </div>
  );
}
