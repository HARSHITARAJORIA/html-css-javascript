import React from 'react'
import Trainer from './Trainer'
import Topper from './Topper'
import Duller from './Duller'

const Classroom = () => {
  return (
    <div style={{height:"300px",width:"500px",backgroundColor:"#eee",margin:"50px auto",textAlign:"center",paddingTop:"10px",border:"2px solid black",borderRadius:"5px"}}>
        <h1>Class is in 906A</h1>
        
        <Trainer />
        <Topper />
        <Duller />
      
    </div>
  )
}

export default Classroom
