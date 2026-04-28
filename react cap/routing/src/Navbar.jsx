import React from 'react'
import { Link, NavLink } from 'react-router-dom'

const Navbar = () => {

  return (
    // <div style={{backgroundColor:"black",height:"50px", width:"100%", display:"flex",gap:"20px",justifyContent:"space-around",padding:"10px"}}>
    //     <Link to="/" style={{color:"white",fontSize:"30px",textDecoration:"none"}}>HOME</Link>
    //     <Link to="/about" style={{color:"white",fontSize:"30px",textDecoration:"none"}}>ABOUT</Link>
    //     <Link to="/contact" style={{color:"white",fontSize:"30px",textDecoration:"none"}}>CONTACT</Link>
    //     <Link to="/signin" style={{color:"white",fontSize:"30px",textDecoration:"none"}}>SIGNIN</Link>
    //     <Link to="/services" style={{color:"white",fontSize:"30px",textDecoration:"none"}}>SERVICE</Link>
        
      
    // </div>
    <div style={{backgroundColor:"black",height:"50px", width:"100%", display:"flex",gap:"20px",justifyContent:"space-around",padding:"10px"}}>
        <NavLink to="/" style={NavLinkStyles}>HOME</NavLink>
        <NavLink to="/about" style={NavLinkStyles}>ABOUT</NavLink>
        <NavLink to="/contact" style={NavLinkStyles}>CONTACT</NavLink>
        <NavLink to="/signin" style={NavLinkStyles}>SIGNIN</NavLink>
        <NavLink to="/services" style={NavLinkStyles}>SERVICE</NavLink>
        
      
    </div>
  )
}

export default Navbar
let NavLinkStyles=({isActive})=>({
    color:isActive?"yellow":"white",textDecoration:"none"
})
