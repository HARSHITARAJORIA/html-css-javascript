import React from 'react'
import Data from './Data'
import { useState } from 'react'
import {useParams} from 'react-router-dom'
const ProductsDetails = () => {
    
    let obj=useParams();
    let {id}=obj

    let actualObj=Data.find((elem)=>{
      return elem.id===Number(id)
    })

  return (
    <div style={{display:"flex",justifyContent:"center",alignItems:"center"}}>
    <div style={{border:"2px solid black",height:"300px",width:"150px",textAlign:"center",borderRadius:"5px",marginTop:"50px"}}>
        <img src={actualObj.img} alt="" style={{height:"100px",width:"100px"}}/>
        <p>Name: {actualObj.name}</p>
        <p>Brand: {actualObj.brand}</p>
        <p>Price: {actualObj.price}</p>
        <button style={{backgroundColor:"darkblue",padding:"5px",color:"white",borderRadius:"5px"}}>Buy Now</button>


      </div>
    </div>
  )
}

export default ProductsDetails
