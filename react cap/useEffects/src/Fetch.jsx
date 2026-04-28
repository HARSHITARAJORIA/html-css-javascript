import React, { useEffect, useState } from 'react'

const Fetch = () => {
    let [actualData, setActualData]=useState([])
    useEffect(()=>{
        async function fetchData(){
            try{
                let res1=await fetch("https://fakestoreapi.com/users")
                let res2=await res1.json()
                console.log(res2);
                setActualData(res2)
                
            }
            catch(error){
                console.log(error);
                
            }
        }
        fetchData()
    },[])
  return (
    <div>
        <h1 style={{textAlign:"center"}}>User Data⬇</h1>
        <div style={{display:"flex", flexWrap:"wrap",gap:"10px"}}>
        {
            
            actualData.map((elem)=>{
                return(
                    <div style={{height:"150px",width:"200px",border:"2px solid black",borderRadius:"5px",padding:"10px",backgroundColor:"skyblue", textAlign:"center"}}>
                        <p>Name: {elem.name.firstname} {elem.name.lastname}</p>
                        <p>City: {elem.address.city}</p>
                        <p>ZipCode: {elem.address.zipcode}</p>
                    </div>
                )
            })
            
        }
        </div>
      
    </div>
  )
}

export default Fetch
