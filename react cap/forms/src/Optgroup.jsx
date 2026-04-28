import React, { useState } from 'react'

const Optgroup = () => {
    const [category,setCategory]=useState("")
    function handleSubmit(e){
        e.preventDefault()
        console.log("Category: ",category);
        
        
        

    }
    function handleChange(e){
        setCategory(e.target.value)

    }
  return (
    <div>
      <form onSubmit={handleSubmit}>
        <select name="" id="" value={category} onChange={handleChange}>
            <optgroup label='Electronic'> 
                <option value="Phone">Phone</option>
                <option value="Laptop">Laptop</option>
            </optgroup>
            <optgroup label='Food'>
                <option value="Pizza">Pizza</option>
                <option value="Burger">Burger</option>

            </optgroup>
            
        </select>
        <br /><br />
        <button>Submit</button>
      </form>
    </div>
  )
}

export default Optgroup
