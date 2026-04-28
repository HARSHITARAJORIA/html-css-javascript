import React from 'react'
import {useNavigate} from 'react-router-dom'
const Welcome = () => {
    let navigate=useNavigate()

    function handleLogin(){
        navigate("/login")
    }
    function handleRegister(){
        navigate("/register")
    }
    
  return (
    <div
  style={{
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    height: "100vh",
    fontFamily: "Arial, sans-serif",
    background: "linear-gradient(135deg, #89f7fe, #66a6ff)"
  }}
>
  <h1
    style={{
      marginBottom: "30px",
      color: "#333",
      textAlign: "center"
    }}
  >
    Welcome to my website....🍨🍨🍨
  </h1>

  <button
    onClick={handleLogin}
    style={{
      padding: "12px 25px",
      marginBottom: "15px",
      backgroundColor: "#4CAF50",
      color: "white",
      border: "none",
      borderRadius: "6px",
      fontSize: "16px",
      cursor: "pointer",
      width: "200px"
    }}
  >
    Login
  </button>

  <button
    onClick={handleRegister}
    style={{
      padding: "12px 25px",
      backgroundColor: "#2196F3",
      color: "white",
      border: "none",
      borderRadius: "6px",
      fontSize: "16px",
      cursor: "pointer",
      width: "200px"
    }}
  >
    Register
  </button>
</div>
  )
}

export default Welcome
