import React, { useState } from 'react'

const Mock = () => {
    let [data,setData]=useState({
        name:"",
        email:"",
        password:"",
        gender:"",
        hobbies:[],
        city:"",
        skills:"",
        department:""

    })
    function handleChange(e){
        let {name,value,checked,type}

    }
    function handleSubmit(e){
        e.preventDefault()

    }
  return (
    <div>
        <form onSubmit={handleSubmit}>
      <input type="text" placeholder='name' onChange={handleChange} name='name'/>
      <br />
      <br />
      <input type="email" placeholder='email' onChange={handleChange} name="email"/>
      <br /><br />
      <input type="password" placeholder='password' onChange={handleChange} name="password"/>
      <br /><br />
      <input type="radio" onChange={handleChange} value="female" checked={gender==="female"}/>Female
      
      <input type="radio" onChange={handleChange} value="male" checked={gender==="male"}/>Male
      <br /><br />
       Hobbies:
      <input type="checkbox" onChange={handleChange} checked={}/>Cooking
      <input type="checkbox" onChange={handleChange}/>Playing
      <input type="checkbox" onChange={handleChange}/>Dancing 
      <br /><br />
      <textarea ></textarea>
      <br /><br />
      City:
      <select name="city" id="" onChange={handleChange}>
        <option value="">select</option>
        <option value="agra">agra</option>
        <option value="pune">pune</option>
        <option value="vizag">vizag</option>
      </select>
      <br /><br />
      <input type="text" list="skills" onChange={handleChange}/>
      Skills:
      <datalist id="skills" name="skills">
        <option value="html">html</option>
        <option value="css">css</option>
        <option value="js">js</option>
        <option value="react">react</option>
      </datalist>
      <br /><br />

      Department:
      <select name="department" id="" onChange={handleChange}>
        <optgroup label="IT">
            <option value="">CSE</option>
            <option value="">Data science</option>
            <option value="">mi</option>
        </optgroup>
        <optgroup label="others">
            <option value="Electrical">Electrical</option>
            <option value="Electronics">Electronics</option>
            <option value="Mechanical">Mechanical</option>
        </optgroup>
      </select>
      <br /><br />



      <button>Submit</button>
      </form>
    </div>
  )
}

export default Mock
