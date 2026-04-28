import React, { useState } from 'react'
import {useParams} from 'react-router-dom'
const ProductDetails = () => {
    let obj=useParams()
    let {id}=obj
    let [data,setData]=useState({})
        async function fetching(){
            try{
                let response=await fetch(`https://fakestoreapi.com/products/${id}`)
                let actualData=await response.json()
    
                setData(actualData)
            }
            catch(err){
                console.log(err);
                
            }
    
        }
        fetching()
  return (
    <div style={{display:"flex",flexWrap:"wrap"}}>
        {
            
                
                    <div style={{border:"2px solid black",width:"200px"}}>
                        <img src={data.image} alt=""  style={{height:"200px",width:"200px"}}/>
                        <p>Title: {data.title}</p>
                        <p>Price: {data.price}</p>
                        <p>Category: {data.category}</p>
                        <button>Buy Now</button>
                    </div>
                
            }
        

      
    </div>
  )
}

export default ProductDetails
