import React from 'react'
import Navbar from '../Navbar'

const Home = () => {
  return (
    <div>
        <Navbar />
      <div style={{display:"flex", justifyContent:"center",alignItems:"center",backgroundColor:"darkgray",height:"600px"}}>
        <h1 style={{fontSize:"50px"}}>This is HOME Page</h1>

      </div>
    </div>
  )
}

export default Home
