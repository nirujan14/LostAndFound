import React from 'react'
import { Link } from 'react-router-dom'

export default function AdminDashboard(){
  return (
    <div style={{maxWidth:900, margin:'2rem auto'}}>
      <h2>Admin Dashboard</h2>
      <nav>
        <Link to="/lost">Manage Lost</Link> | <Link to="/found">Manage Found</Link>
      </nav>
    </div>
  )
}
