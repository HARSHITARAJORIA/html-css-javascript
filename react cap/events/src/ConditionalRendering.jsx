import React, { useState } from 'react'

const ConditionalRendering = () => {
    let [isLoggedIn,setIsLoggedIn]=useState(false)
    function handleLogout(){
        setIsLoggedIn(false)
    }
    function handleLogin(){
        setIsLoggedIn(true)
    }
  return (
    <div>
        {
            isLoggedIn?<div>
                <h1>Welcome back User</h1>
                <p>You are successfully LogedIn😎😎😎</p>
                <button onClick={handleLogout}>Logout</button>

            </div>:
            <div>
                <h1>Please Login😭😭😭</h1>
                <p>You can access dashboard</p>
                <button onClick={handleLogin}>Login</button>

            </div>

        }
        
    </div>
  )
}

export default ConditionalRendering