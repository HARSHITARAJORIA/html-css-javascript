import React from 'react'
import Navbar from '../Navbar'

const About = () => {
  return (
    <div>
        <Navbar />
      <div style={{display:"flex", justifyContent:"center",alignItems:"center",backgroundColor:"darkgray",height:"600px"}}>
        <h1 style={{fontSize:"50px"}}>This is ABOUT Page</h1>

      </div>
    </div>
  )
}

export default About
