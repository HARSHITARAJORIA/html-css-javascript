import React, { useState } from 'react'

const FormValidation = () => {
    let [name,setName]=useState("")
    let [email,setEmail]=useState("")
    let [password,setPassword]=useState("")

    let [nameError,setNameError]=useState("")
    let [emailError,setEmailError]=useState("")
    let [passwordError,setPasswordError]=useState("")
    function handleSubmit(e){
        e.preventDefault()

        if(name===""){
            setNameError("Name is required")
        }
        if(email===""){
            setEmailError("Email is Empty")
        }
        else if(!email.includes("@") && !email.includes(".")){
            setEmailError("Email is invalid")
        }
        if(password.length<=6){
            setPasswordError("Password length must be 6")
        }
        if(name!=="" && email.includes("@") && email.includes(".") && password.length>6){
            setEmailError("")
            setNameError("")
            setPasswordError("")
            alert("Form submitted successfully")
        }

    }
  return (
    <div>
        <form onSubmit={handleSubmit}>
      <input type="text" placeholder='Enter Name' value={name}  onChange={(e)=>{setName(e.target.value)}}/>
      <br />
      <p style={{color:"red"}}>{nameError}</p>
      <br />
      <input type="text" placeholder='Enter email' value={email} onChange={(e)=>{setEmail(e.target.value)}}/>
      <br />
      <p style={{color:"red"}}>{emailError}</p>
      <br />
      <input type="text" placeholder='Enter Password' value={password} onChange={(e)=>{setPassword(e.target.value)}}/>
      <br />
      <p style={{color:"red"}}>{passwordError}</p>
      <br />
      <button>Submit</button>
      </form>
    </div>
  )
}

export default FormValidation
