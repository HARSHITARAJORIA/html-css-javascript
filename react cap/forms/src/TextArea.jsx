import React, { useState } from 'react'

const TextArea = () => {
    let [msg,setMsg]=useState("")
    function handleChange(e){
        setMsg(e.target.value)

    }
  return (
    <div>
        <textarea name="" id="" onChange={handleChange}></textarea>
        <p>Message: {msg}</p>
    </div>
  )
}

export default TextArea