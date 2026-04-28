import React from 'react'
import {Link} from 'react-router-dom'
const Navbar = () => {
  return (
    <div style={{display:"flex",justifyContent:"space-around",marginTop:"10px",backgroundColor:"black",height:"80px",paddingTop:"30px"}}>
      <Link to="/home" style={{fontSize:"20px",textDecoration:"none",color:"white"}}>HOME</Link>
      <Link to="/about" style={{fontSize:"20px",textDecoration:"none",color:"white"}}>ABOUT</Link>
      <Link to="/contact" style={{fontSize:"20px",textDecoration:"none",color:"white"}}>CONTACT</Link>
      <Link to="/service" style={{fontSize:"20px",textDecoration:"none",color:"white"}}>SERVICES</Link>
    </div>
  )
}

export default Navbar
