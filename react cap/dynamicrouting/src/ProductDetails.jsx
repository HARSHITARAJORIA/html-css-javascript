import React from 'react'
import {useParams} from 'react-router-dom'
import data from './Data'
const ProductDetails = () => {
    let obj=useParams()
    let {id}=obj

    let actualdata=data.find((elem)=>{
        return elem.id===Number(id)
    })

  return (
    <div style={{display:"flex",justifyContent:"center",alignItems:"center"}}>
    <div style={{border:"2px solid black",height:"350px",width:"250px",textAlign:"center",marginTop:"50px",fontSize:"20px"}}>
        <img src={actualdata.img} alt="" style={{height:"150px",width:"100px"}}/>
        <p>Name: {actualdata.name}</p>
        <p>Brand: {actualdata.brand}</p>
        <p>Price: {actualdata.price}</p>
        <button style={{borderRadius:"5px",padding:"5px",background:"darkblue",color:"white"}}>BUY NOW</button>

      
    </div>
    </div>
  )
}

export default ProductDetails
