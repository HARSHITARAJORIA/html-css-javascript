import React from 'react'
import { Link } from 'react-router-dom'
const Navbar = () => {
  return (
    <div style={{backgroundColor:"black",height:"50px", width:"100%", display:"flex",gap:"20px",justifyContent:"space-around",padding:"10px"}}>
      <Link to="/" style={{color:"white",fontSize:"30px",textDecoration:"none"}}>Home</Link>
       <Link to="/about" style={{color:"white",fontSize:"30px",textDecoration:"none"}}>About</Link>
       <Link to="/contact" style={{color:"white",fontSize:"30px",textDecoration:"none"}}>Contact</Link>
       <Link to="/dashboard" style={{color:"white",fontSize:"30px",textDecoration:"none"}}>Dashboard</Link>
      
    </div>
  )
}

export default Navbar
