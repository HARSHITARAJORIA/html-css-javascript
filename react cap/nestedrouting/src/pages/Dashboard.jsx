import React from 'react'
import { Link, Outlet } from 'react-router-dom'

const Dashboard = () => {
  return (
    <div style={{display:"flex",justifyContent:"space-around",height:"640px"}}>
    <div style={{width:"500px",paddingLeft:"10px"}}>
      <h1>This is DashBoard</h1>
      
      <Link to="settings" style={{textDecoration:"none",fontSize:"30px",color:"black"}}>Setting</Link>
      <br />
      <br />
      <Link to="users" style={{textDecoration:"none",fontSize:"30px",color:"black"}}>Users</Link>
      
      
    </div>
     <div style={{backgroundColor:"green",width:"100%",paddingLeft:"20px"}}>
    <h1>DashBoard Content</h1>
    < Outlet style={{}}/>
    </div>
    </div>


  )
}

export default Dashboard
