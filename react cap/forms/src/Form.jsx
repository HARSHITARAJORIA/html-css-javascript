import React, { useState } from 'react'

const Form = () => {
    let [name,setName]=useState("")
    let [email,setEmail]=useState("")
    let [pass,setPass]=useState("")
    let [add,setAdd]=useState("")
    let [city,setCity]=useState("")

    function changeName(e){
        setName(e.target.value)
    }
    function changeEmail(e){
        setEmail(e.target.value)
    }
    function changePassword(e){
        setPass(e.target.value)
    }
    function changeAdd(e){
        setAdd(e.target.value)
    }
    function changeCity(e){
        setCity(e.target.value)
    }
    function handleSubmit(e){
        e.preventDefault();
        console.log(name);
        console.log(email);
        console.log(pass);
        console.log(add);
        console.log(city);

        e.target[0].value=""
        e.target[1].value=""
        e.target[2].value=""
        e.target[3].value=""
        e.target[4].value=""
    }
  return (
    <div>
        <form action="" onSubmit={handleSubmit}>
        <label htmlFor="name">Name: </label>
        <input type="text" id="name" onChange={changeName}/>
        <br />
        <br />

        <label htmlFor="email">Email: </label>
        <input type="email" id="name" onChange={changeEmail}/>
        <br />
        <br />

        <label htmlFor="password">Password: </label>
        <input type="password" id="password" onChange={changePassword}/>
        <br />
        <br />

        <label htmlFor="textArea">Address: </label>
        <textarea is="textArea" onChange={changeAdd}></textarea>
        <br />
        <br />

        <label htmlFor="city">Select your city: </label>
        <select name="" id="city" onChange={changeCity}>
        <option value="">Select City</option>
        <option value="Agra">Agra</option>
        <option value="Pune">Pune</option>
        <option value="Hyderabad">Hyderabad</option>
        <option value="Vizag">Vizag</option>
        
        </select>
        <br />
        <br />

        <button>Submit</button>
        </form>
        </div>
  )
}

export default Form