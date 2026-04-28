import React from 'react'
import {Link, Outlet} from 'react-router-dom'
const Dashboard = () => {
  return (
    <div>
    <div>
      <h1>This is Dashboard</h1>
      <Link to="users">Users</Link>
      <Link to="settings">Settings</Link>

    </div>
    <Outlet />
    </div>
  )
}

export default Dashboard
