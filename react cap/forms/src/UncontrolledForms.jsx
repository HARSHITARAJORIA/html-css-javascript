import React, { useRef } from 'react'

const UncontrolledForms = () => {
    let nameRef=useRef()
    let emailRef=useRef()
    

    function submit(e){
        e.preventDefault()
        let name=nameRef.current.value 
        let email=emailRef.current.value 
        console.log("Name: ",name);
        console.log("Email: ",email);
        
        
    }

  return (
    <div>
        <form onSubmit={submit}>
            <input ref={nameRef} type="text" placeholder='Enter your name'/>
            <br /><br />
            <input type="text" placeholder='Enter your email' ref={emailRef}/>
            <br /><br />
            
            <button>Submit</button>

        </form>
      
    </div>
  )
}

export default UncontrolledForms
