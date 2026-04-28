import React, { useState } from 'react'

const MultipleCheck = () => {
    let [hobbies,setHobbies]=useState([])
    function handleRadio(e){
        let value=e.target.value 
        let check=e.target.checked 
        if(check){
            setHobbies([...hobbies,value])
        }
        else{
            setHobbies(hobbies.filter((elem,idx)=>{
                return elem!==value
            }))
        }
    }
  return (
    <div>
        <input type="checkbox" value="football" onChange={handleRadio}/> Football
        <input type="checkbox" value="Baseball" onChange={handleRadio}/> Baseball
        <input type="checkbox" value="Cricket" onChange={handleRadio}/> Cricket

        <p>hobbies: {hobbies}</p>
    </div>
  )
}

export default MultipleCheck