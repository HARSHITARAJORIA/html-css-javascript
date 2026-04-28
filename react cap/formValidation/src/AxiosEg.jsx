import axios from 'axios'
import React, { useEffect, useState } from 'react'

const AxiosEg = () => {
    const [data,setData]=useState([])
    useEffect(()=>{
        axios.get("https://fakestoreapi.com/products")
        .then((res)=>{
            setData(res.data)
        })
        .catch((err)=>{
            console.log(err);
            
        }
        )

    },[])

  return (
    <div>
        <div style={{display:"flex",flexWrap:"wrap",gap:"10px"}}>
            {
                data.map((elem)=>{
                    return (
                        <div style={{border:"2px solid black", backgroundColor:"#E6E6FA", height:"280px", width:"200px", textAlign:"center",padding:"5px", borderRadius:"8px"}}>
                            <img src={elem.image} alt="" style={{height:"80px", width:"80px"}} />
                            <p>{elem.title}</p>
                            <p>{elem.price}</p>
                            <p>{elem.category}</p>
                        </div>
                    )
                })
            }
      
    </div>
      
    </div>
  )
}

export default AxiosEg
