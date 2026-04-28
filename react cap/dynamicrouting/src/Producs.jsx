import React from 'react'
import data from './Data'
import {Link} from 'react-router-dom'
const Producs = () => {
  return (
    <div>
        <div style={{display:"flex",justifyContent:"space-around"}}>
            {
                data.map((elem,idx)=>{
                    return(
                        <div style={{border:"2px solid black",height:"350px",width:"250px",textAlign:"center",marginTop:"50px",fontSize:"20px"}}>
                            <img src={elem.img} alt="" style={{height:"150px",width:"100px"}}/>
                    <p>Name: {elem.name}</p>
                    <p>Brand: {elem.brand}</p>
                    <p>Price: {elem.price}</p>
                    <Link to={`/products/${elem.id}`}><button style={{borderRadius:"5px",padding:"5px",background:"darkblue",color:"white"}}>View Details</button></Link>
                    </div>
                    )



                })
            }
        </div>
      
    </div>
  )
}

export default Producs
