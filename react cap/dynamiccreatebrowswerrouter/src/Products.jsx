import React from 'react'
import Data from '../src/Data'
import {Link} from 'react-router-dom'
const Products = () => {
  return (
    <div style={{display:"flex",justifyContent:"space-around",backgroundColor:"#eee",height:"700px"}}>
      {
        Data.map((elem)=>{
            return (
                <div style={{border:"2px solid black",height:"300px",width:"150px",textAlign:"center",borderRadius:"5px",marginTop:"50px"}}>
                    <img src={elem.img} alt=""  style={{height:"100px",width:"100px"}}/>
                    <p>Name: {elem.name}</p>
                    <p>Brand: {elem.brand}</p>
                    <p>Price: {elem.price}</p>
                    <Link to={`/products/${elem.id}`}><button style={{backgroundColor:"darkblue",padding:"5px",color:"white",borderRadius:"5px"}}>View Details</button></Link>

                </div>
            )
        })
      }
    </div>
  )
}

export default Products
