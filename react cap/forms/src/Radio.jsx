import React, { useState } from 'react'

const Radio = () => {
    let [gender,setGender]=useState("")
    function handleChange(e){
        console.log(e.target.value);
        
        setGender(e.target.value)
    }
  return (
    <div>
        Male<input type="radio" onChange={handleChange} value="male" checked={gender==="male"}/>
        Female<input type="radio" onChange={handleChange} value="female" checked={gender==="female"}/>

    </div>
  )
}

export default Radio