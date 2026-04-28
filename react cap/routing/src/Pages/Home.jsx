import React from 'react'
import { useNavigate } from 'react-router-dom'

const Home = () => {
    let navigate=useNavigate()
    function handleClick(){
        navigate("/about")

    }
  return (
    <div>
        <h1>This is Home page</h1>
        <button onClick={handleClick}>Go to About</button>
      
    </div>
  )
}

export default Home
