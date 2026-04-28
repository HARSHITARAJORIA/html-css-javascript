import React from 'react'
import {Link, Outlet} from 'react-router-dom'
const Dashboard = () => {
  return (
    <div style={{display:"flex",flexDirection:"column",gap:"50px",backgroundColor:"#B2A4D4",justifyContent:"space-around"}}>
    <div style={{gap:"50px",display:"flex",justifyContent:"space-around",paddingTop:"10px"}}>
      <Link to="users" style={{color:"black",textDecoration:"none",fontSize:"30px"}}>Users</Link>
      <Link to="courses" style={{color:"black",textDecoration:"none",fontSize:"30px"}}>Courses</Link>
    </div>
    <div>
        <Outlet />

    </div>
    </div>
  )
}

export default Dashboard
