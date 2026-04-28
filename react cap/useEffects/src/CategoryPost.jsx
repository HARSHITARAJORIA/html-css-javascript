import React, { useState } from 'react'

const CategoryPost = () => {
    let [name,setName]=useState("")
    let [image,setImage]=useState("")

    function handleSubmit(e){
        e.preventDefault()
        console.log(name);
        console.log(image);
        
        
        
        // fetch("https://api.escuelajs.co/api/v1/categories/",{
        //     method:"POST",
        //     headers:{"Content-Type":"application/json"},
        //     body:JSON.stringify({name:name,image:image})
        // })

        // fetch("https://api.escuelajs.co/api/v1/categories/37",{
        //     method:"PUT",
        //     headers:{"Content-Type":"application/json"},
        //     body:JSON.stringify({name:name,image:image})
        // })
        fetch("https://api.escuelajs.co/api/v1/categories/37",{
            method:"Delete",
            headers:{"Content-Type":"application/json"},
            body:JSON.stringify({name:name,image:image})
        })

    }

  return (
    <div >
        <form onSubmit={handleSubmit}>
      <input type="text" placeholder='Enter Name' value={name} onChange={(e)=>{setName(e.target.value)}}/>
      <br /><br />
      <input type="text" placeholder='Enter Image Path' value={image} onChange={(e)=>{setImage(e.target.value)}}/>
      <br /><br />
      <button>Submit</button>
      </form>
    </div>
  )
}

export default CategoryPost
