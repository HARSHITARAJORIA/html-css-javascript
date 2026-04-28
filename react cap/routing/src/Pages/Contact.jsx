import React from 'react'
import { useNavigate } from 'react-router-dom'

const Contact = () => {
    let navigate=useNavigate()
    function handleClick(){
        navigate("/login")
    }
  return (
    <div>
        <h1>This is Contact Page</h1>
        <button onClick={handleClick}>Go to Login page</button>
      
    </div>
  )
}

export default Contact
