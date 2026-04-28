import React from 'react'
import { useNavigate } from 'react-router-dom'

const Service = () => {
    let navigate=useNavigate()
    function handleClick(){
        navigate("/")
    }
  return (
    <div>
        <h1>This is Service page</h1>
        <button onClick={handleClick}>Go to Home</button>
      
    </div>
  )
}

export default Service
