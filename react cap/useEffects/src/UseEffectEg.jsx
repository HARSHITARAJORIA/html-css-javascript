import React, { useEffect, useState } from 'react'

const UseEffectEg = () => {
    let [rating,setRating]=useState(10)
    useEffect(()=>{
        alert("UseEffect triggered")
    })
    // useEffect(()=>{
    //     console.log("Rating: ",rating);
        
    // },rating)
    // useEffect(()=>{
    //     alert("UseEffect triggered only once")
    // },[])

    // only 1 useEffect will work

    
    function handleClick(){
        setRating(rating+1)
    }
  return (
    <div>
        <p>Rating: {rating}</p>
        <button onClick={handleClick}>Click</button>
      
    </div>
  )
}

export default UseEffectEg
