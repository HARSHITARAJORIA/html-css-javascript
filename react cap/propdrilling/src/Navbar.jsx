import React from 'react'
import Profile from './Profile'

const Navbar = (prop) => {
    let {username}=prop
  return (
    <div style={{display:"flex",justifyContent:"space-between",border:"2px solid grey",height:"100px",padding:"10px",backgroundColor:"orange",color:"white"}}>
      <h1>MyWebsite</h1>
      <Profile username={username}/>

    </div>
  )
}

export default Navbar
