import React, { useState } from 'react'

const DropDown = () => {
    let [item,setItem]=useState("")
    function handleChange(e){
        setItem(e.target.value)
    }
  return (
    
    <div>
        <select name="" value={item} onChange={handleChange}>
            <option value="">Select Item</option>
            <option value="Pizza">Pizza 🍕</option>
            <option value="Burger">Burger 🍔</option>
            <option value="Icecream">Icecream 🍨</option>
        </select>
        <p>Selected Item is: {item}</p>
    </div>
  )
}

export default DropDown