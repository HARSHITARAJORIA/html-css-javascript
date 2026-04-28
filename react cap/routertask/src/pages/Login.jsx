import React, { useState } from 'react'
import {useNavigate} from 'react-router-dom'

const Login = () => {
    let navigate=useNavigate()
    let [loginData,setLoginData]=useState({})

    function handleChange(e){
        let {name,value}=e.target
        
        setLoginData({...loginData,[name]:value})
        
    }
    function handleSubmit(e){
        e.preventDefault()

        let fetchLoginData=localStorage.getItem(loginData.name+loginData.password)
        
        if(!loginData || fetchLoginData!=loginData){
            alert("Invalid Credentials")
            return
        }
        
        

        alert("Logged In Successfully")
        navigate("/home")
    }

  return (
    <div style={{ textAlign: "center", marginTop: "100px", fontFamily: "Arial" }}>
  <h1 style={{ marginBottom: "20px", color: "#333" }}>
    Welcome to Login Page
  </h1>

  <label htmlFor="name" style={{ fontWeight: "bold" }}>
    Name:
  </label>
  <br />
  <input
    type="text"
    placeholder="Enter Name"
    id="name"
    name="name"
    onChange={handleChange}
    style={{
      padding: "10px",
      width: "250px",
      marginTop: "5px",
      borderRadius: "5px",
      border: "1px solid #ccc",
      marginBottom: "15px"
    }}
  />

  <br />

  <label htmlFor="pass" style={{ fontWeight: "bold" }}>
    Password:
  </label>
  <br />
  <input
    type="password"
    placeholder="Enter Password"
    id="pass"
    name="password"
    onChange={handleChange}
    style={{
      padding: "10px",
      width: "250px",
      marginTop: "5px",
      borderRadius: "5px",
      border: "1px solid #ccc",
      marginBottom: "20px"
    }}
  />

  <br />

  <button
    onClick={handleSubmit}
    style={{
      padding: "10px 20px",
      backgroundColor: "#4CAF50",
      color: "white",
      border: "none",
      borderRadius: "5px",
      cursor: "pointer",
      fontSize: "16px"
    }}
  >
    Register
  </button>
</div>
  )
}

export default Login
