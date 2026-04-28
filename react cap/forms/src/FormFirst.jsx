import React, { useState } from 'react'

const FormFirst = () => {
    let [name,setName]=useState("")
    function handleChange(e){
        setName(e.target.value)

    }
  return (
    <div>
        <label htmlFor="name">Name: </label>
        <input type="text" id="name" onChange={handleChange}/>
        <p>Name: {name}</p>

    </div>
  )
}

export default FormFirst