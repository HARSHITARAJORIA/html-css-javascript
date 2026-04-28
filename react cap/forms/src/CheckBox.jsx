import React, { useState } from 'react'

const CheckBox = () => {
    let [check,setCheck]=useState(true)
    function handleCheck(e){
        console.log(e.target.checked);
        
        setCheck(e.target.checked)

    }
  return (
    <div>
        <input type="checkbox" checked={check} onChange={handleCheck}/>
    </div>
  )
}

export default CheckBox