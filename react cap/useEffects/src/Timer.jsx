import React, { useEffect, useState } from 'react'

const Timer = () => {
    let [timer,setTimer]=useState(10)
    useEffect(()=>{
       let id= setInterval((prev)=>{
            setTimer((prev)=>{
                if(prev<=0){
                    clearInterval(id)
                    return 0
                }
                return prev-1

            })
            
        },1000)
    },[])
  return (
    <div>
        <div style={{height:"100px", width:"100%", backgroundColor:"skyblue",border:"2px solid black", borderRadius:"5px",textAlign:"center",padding:"0"}}>
      <p style={{color:timer===0?"red":"black",fontSize:"40px"}}>CountDown Starts: {timer}</p>
      </div>
    </div>
  )
}

export default Timer
