import React from 'react'
import { Outlet,Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <div>
        <div style={{backgroundColor:"purple",padding:"20px",display:"flex",justifyContent:"space-around"}}>
            <Link to="home" style={{color:"white",textDecoration:"none",fontSize:"30px"}}>Home</Link>
            <Link to="about" style={{color:"white",textDecoration:"none",fontSize:"30px"}}>About</Link>

            <Link to="contact" style={{color:"white",textDecoration:"none",fontSize:"30px"}}>Contact</Link>
            <Link to="service" style={{color:"white",textDecoration:"none",fontSize:"30px"}}>Service</Link>
            <Link to="dashboard" style={{color:"white",textDecoration:"none",fontSize:"30px"}}>Dashboard</Link>
            <br /><br />
            
        </div>
        <div style={{height:"20px"}}>

        </div>
        <div>
            <Outlet></Outlet>
        </div>
      
    </div>
  )
}

export default Navbar
