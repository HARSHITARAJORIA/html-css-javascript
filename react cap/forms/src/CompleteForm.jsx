import React, { useState } from 'react'

const CompleteForm = () => {
    let [formData,setFormData]=useState({
        name:"",
        message:"",
        city:"",
        gender:"",
        hobbies:[]
    })
    
    function handleChange(e){
        // console.log(e);
        
        let name=e.target.name
        let type=e.target.type
        let value=e.target.value
        let checked=e.target.checked
        // console.log(name);
        // console.log(type);
        // console.log(value);
        // console.log(checked);

        let updatedData={...formData}

        if(type==="checkbox"){
            if(checked){
            updatedData.hobbies=formData.hobbies.concat(value)
            }
            else{
                updatedData.hobbies=formData.hobbies.filter((item)=>{
                    return item!==value
                })
            }

        }
        else{
            updatedData[name]=value

        }
        setFormData(updatedData)
        
        
        
        

        

    }
    function handleSubmit(e){
        e.preventDefault()
        console.log(formData);
        

    }
  return (
    <div>
        <form onSubmit={handleSubmit} style={{border:"2px solid black", padding:"20px", height:"350px", width:"500px", margin:"80px auto", borderRadius:"8px"}}>
            <label htmlFor="name">Name: </label>
            <input type="text" id="name" onChange={handleChange} name="name" style={{width:"100%"}}/>
            <br />
            <br />
            <label htmlFor="textArea">Message: </label>
            <textarea id="textArea" onChange={handleChange} name="message" style={{width:"100%"}}></textarea>
            <br /><br />
            <label htmlFor="city">City:</label>
            <select  id="city" onChange={handleChange} name="city" style={{width:"500px",height:"30px"}}>
                <option value="">Select</option>
                <option value="Agra">Agra</option>
                <option value="Vizag">Vizag</option>
                <option value="Delhi">Delhi</option>
            </select>
            <br /><br />
            <label htmlFor="gen">Gender: </label>
            <input type="radio" value="female" checked={formData.gender==="female"} onChange={handleChange} name="gender" id="gen"/>Female
            <input type="radio" value="male" checked={formData.gender==="male"} onChange={handleChange} name="gender" id="gen"/>Male

            <br /><br />
            <label htmlFor="hobbies">Hobbies: </label>
            <input type="checkbox" value="Travelling" onChange={handleChange} name="hobbies" id="hobbies"/>Travelling
            <input type="checkbox" value="Dancing" onChange={handleChange} name="hobbies" id="hobbies"/>Dancing
            <input type="checkbox" value="Cooking" onChange={handleChange} name="hobbies" id="hobbies"/>Cooking
             <br /><br />
            <button style={{width:"100%",height:"50px",backgroundColor:"darkgreen", color:"white"}}>Submit</button>
        </form>

    </div>
  )
}

export default CompleteForm