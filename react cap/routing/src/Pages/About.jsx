import React from 'react'
import { useNavigate } from 'react-router-dom'

const About = () => {
    let navigate=useNavigate()
    function handleClick(){
        navigate("/contact")
    }
  return (
    <div>
      <h1>This is About Page</h1>
      <button onClick={handleClick}>Go to Contact</button>
    </div>
  )
}

export default About
