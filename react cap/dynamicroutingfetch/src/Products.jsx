import React, { useState } from 'react'
import {Link} from 'react-router-dom'
const Products = () => {
    let [data,setData]=useState([])
    async function fetching(){
        try{
            let response=await fetch("https://fakestoreapi.com/products")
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
            data.map((elem)=>{
                return (
                    <div style={{border:"2px solid black",width:"200px"}}>
                        <img src={elem.image} alt=""  style={{height:"200px",width:"200px"}}/>
                        <p>Title: {elem.title}</p>
                        <p>Price: {elem.price}</p>
                        <p>Category: {elem.category}</p>
                        <Link to={`/products/${elem.id}`}>View Details</Link>
                    </div>
                )
            })
        }

      
    </div>
  )
}

export default Products
