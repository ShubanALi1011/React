import React from 'react'
import "./Navbar.css"
import { Outlet } from 'react-router-dom'
const Dashboard = () => {
  return (
    <div>
      Dashboard Page
      <Outlet />
    </div>
  )
}

export default Dashboard