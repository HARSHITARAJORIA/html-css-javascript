import React from 'react'

const Nav = () => {
  return (
    <div style={{height:"50px",backgroundColor:"#eee",display:"flex",gap:"50px",textAlign:"center"}}>
      <a style={{textDecoration:"none",fontWeight:"bold",color:"black",paddingLeft:"600px",paddingTop:"10px"}} href="#">Home</a>
      <a style={{textDecoration:"none",fontWeight:"bold",color:"black",paddingTop:"10px"}} href="#">About</a>
      <a style={{textDecoration:"none",fontWeight:"bold",color:"black",paddingTop:"10px"}} href="#">Contact</a>
      <a style={{textDecoration:"none",fontWeight:"bold",color:"black",paddingTop:"10px"}} href="#">Login</a>
    </div>
  )
}

export default Nav
