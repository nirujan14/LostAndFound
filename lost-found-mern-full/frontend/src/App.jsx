import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import Login from './pages/Login'
import LostItemsPage from './pages/LostItemsPage'
import FoundItemsPage from './pages/FoundItemsPage'
import AdminDashboard from './pages/admin/AdminDashboard'

function App(){
  const user = JSON.parse(localStorage.getItem('user') || 'null')

  return (
    <Routes>
      <Route path="/" element={user ? <Navigate to={user.role === 'admin' ? '/admin/dashboard' : '/lost'} /> : <Navigate to="/login" />} />
      <Route path="/login" element={<Login />} />

      <Route path="/lost" element={<LostItemsPage />} />
      <Route path="/found" element={<FoundItemsPage />} />

      <Route path="/admin/dashboard" element={user?.role === 'admin' ? <AdminDashboard /> : <Navigate to="/login" />} />
    </Routes>
  )
}

export default App
