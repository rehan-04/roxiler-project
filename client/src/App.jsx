import React from 'react';
import { Routes, Route, Navigate, Link } from 'react-router-dom';
import Login from './pages/Login.jsx';
import Signup from './pages/Signup.jsx';
import AdminDashboard from './pages/AdminDashboard.jsx';
import Stores from './pages/Stores.jsx';
import StoreOwnerDashboard from './pages/StoreOwnerDashboard.jsx';
import ChangePassword from './pages/ChangePassword.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';
import Navbar from './components/Navbar.jsx';

export default function App() {
  return (
    <div className="container">
      <Navbar />
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/change-password" element={<ProtectedRoute><ChangePassword /></ProtectedRoute>} />
        <Route path="/admin" element={<ProtectedRoute role="ADMIN"><AdminDashboard /></ProtectedRoute>} />
        <Route path="/stores" element={<ProtectedRoute role="USER"><Stores /></ProtectedRoute>} />
        <Route path="/owner" element={<ProtectedRoute role="STORE_OWNER"><StoreOwnerDashboard /></ProtectedRoute>} />
        <Route path="*" element={<div>Not Found. <Link to="/">Go Home</Link></div>} />
      </Routes>
    </div>
  )
}
