import React from 'react'
import Img from '../src/image.png'
const Section = () => {
  return (
    <div style={{textAlign:"center",padding:"10px",height:"550px",fontSize:"20px"}}>
        <img src={Img} style={{height:"300px",padding:"10px"}} alt="" />
        <p><u>Name:</u> <b>Virat Kohli</b></p>
        
        <p><u>Date Of Birth: </u><b>November 5, 1988</b></p>
        <p><u>No. Of Matched Played: </u><b>559</b></p>
        <p><u>Wife: </u> <b>Anushka Sharma</b></p>
        <button style={{backgroundColor:"blue",color:"white",borderRadius:"5px",padding:"5px 20px"}}>Follow</button>
      
    </div>
  )
}

export default Section
