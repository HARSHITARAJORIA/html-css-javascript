import React from 'react'
import { useState } from 'react'

const Form = () => {
    let [data,setData]=useState({
        name:"",
        message:"",
        city:"",
        gender:"",
        hobbies:[]
    })
    function handleChange(e){
        let {name,type,value,checked}=e.target
        // console.log(name);
        // console.log(type);
        // console.log(value);
        // console.log(checked);

        let updatedData={...data}

        if(type==="checkbox"){
            if(checked){
                updatedData.hobbies=data.hobbies.concat(value)
            }
            else{
                updatedData.hobbies=data.hobbies.filter((elem)=>{
                    return elem.value!==value
                })

            }

        }
        else{
            updatedData[name]=value
        }
        setData(updatedData)
        
        
        
        
        

    }
    function handleSubmit(e){
        e.preventDefault();
        console.log(data);
        
        

    }
    return(
    <div style={{background:"skyblue"}}>
    <div style={{border:"2px solid grey",height:"650px",width:"400px",margin:"50px auto",textAlign:"center",borderRadius:"5px",backgroundColor:"#eee"}}>
        <h1>Form</h1>
      <form onSubmit={handleSubmit}>
        <label htmlFor="name"><h3>Name:</h3> </label>
        <input type="text" name="name" placeholder='Enter your name' onChange={handleChange} style={{width:"300px",height:"40px"}}/>
        <br /><br />
        <label htmlFor="textarea"><h3>Message:</h3> </label>
        <textarea name="message" id="textarea" onChange={handleChange} style={{width:"300px",height:"40px"}} placeholder='Enter Your text here...'>
            

        </textarea>
        
        <label htmlFor="city"><h3>City:</h3></label>
        <select name="city" id="city" onChange={handleChange} style={{width:"300px",height:"40px"}}>
            <option value="">select</option>
            <option value="Agra">Agra</option>
            <option value="Pune">Pune</option>
            <option value="Vizag">Vizag</option>
        </select>
        
        <label htmlFor="gen"><h3>Gender:</h3></label>
        <div style={{gap:"40px"}}>
        <input type="radio" name='gender' value="male" id="gen" checked={data.gender==="male"} onChange={handleChange}/>Male
        <input type="radio" name='gender' value="female" checked={data.gender==="female"} id="gen" onChange={handleChange}/>Female
        </div>
       

        <label htmlFor="hobbies"><h3>Hobbies:</h3></label>
        <input type="checkbox" name="Dancing" onChange={handleChange} value="Dancing" />Dancing
        <input type="checkbox" name="Singing" onChange={handleChange} value="Singing"/>Singing
        <input type="checkbox" name="Cooking" onChange={handleChange} value="Cooking"/>Cooking
        <input type="checkbox" name="Playing" onChange={handleChange} value="Playing"/>Playing
        <br /><br />

        <button style={{width:"200px",borderRadius:"5px",backgroundColor:"darkblue",color:"white"}}>Submit</button>




        
      </form>
    </div>
    </div>
  )
}

export default Form
