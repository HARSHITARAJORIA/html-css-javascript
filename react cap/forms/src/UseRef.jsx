import React, { useRef } from 'react'

const UseRef = () => {
    let nameRef=useRef()
    function login(e){
        e.preventDefault()
        nameRef.current.focus()
    }
  return (
    <div>
        <form onSubmit={login}>
            <input type="text" placeholder='Enter Your Name' ref={nameRef}/>
            <br /><br />
            <input type="text" placeholder='Enter your email' ref={nameRef}/>

            <br /><br />
            <button>Login</button>

        </form>
    </div>
  )
}

export default UseRef