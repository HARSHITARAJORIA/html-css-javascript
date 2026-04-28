import React, { useState } from 'react'

const FormValidationTwo = () => {
    let [name,setName]=useState("")
    let [email,setEmail]=useState("")
    let [password,setPassword]=useState("")

    let [nameError,setNameError]=useState("")
    let [emailError,setEmailError]=useState("")
    let [passwordError,setPasswordError]=useState("")
    function handleSubmit(e){
        e.preventDefault()
        if(name!=="" && email.includes("@") && email.includes(".") && password.length>6){
            setEmailError("")
            setNameError("")
            setPasswordError("")
            alert("Form submitted successfully")
        }
        else{
            alert("Fields are empty")
        }

    }
    function handleName(e){
        setName(e.target.value)
        if(e.target.value===""){
            setNameError("Name is required")
        }
        else{
            setNameError("")
        }

    }
    function handleEmail(e){
        let value=e.target.value

        setEmail(value)
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
        if(!emailRegex.test(value)){
            setEmailError("Email is invalid")
        }
        else{
            setEmailError("")
        }

    }
    function handlePassword(e){
        let value=e.target.value
        const passwordRegex = /^.{6,}$/

        setPassword(value)
        if(!passwordRegex.test(value)){
            setPasswordError("Password length must be 6")
        }
        else{
            setPasswordError("")
        }

    }

  return (
    <div>
        <form onSubmit={handleSubmit}>
      <input type="text" placeholder='Enter Name' value={name}  onChange={handleName}/>
      <br />
      <p style={{color:"red"}}>{nameError}</p>
      <br />
      <input type="text" placeholder='Enter email' value={email} onChange={handleEmail}/>
      <br />
      <p style={{color:"red"}}>{emailError}</p>
      <br />
      <input type="text" placeholder='Enter Password' value={password} onChange={handlePassword}/>
      <br />
      <p style={{color:"red"}}>{passwordError}</p>
      <br />
      <button>Submit</button>
      </form>
    </div>
  )
}

export default FormValidationTwo
