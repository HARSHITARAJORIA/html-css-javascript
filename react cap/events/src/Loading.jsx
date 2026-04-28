import React, { useEffect, useState } from 'react'

const Loading = () => {
    let [loading,setLoading]=useState(true)
    useEffect(()=>{
        setTimeout(()=>{
            setLoading(!loading)

        },4000)
    },[])
  return (
    <div>
        <h1>{loading?"Loading...":"Data Loaded"}</h1>
    </div>
  )
}

export default Loading

// edit, delete todo using usestate
// cart project