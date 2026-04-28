// import React from 'react'

// const App = () => {
//   function greeting(){
//     alert("function on click event")
//   }
//   function hello(stu){
//     alert(`Hello ${stu}`)
//   }
//   function check(e){
//     console.log(e);
//     console.log(e.target);
//     console.log(e.target.innerText);
    
    
    

//   }
//   return (
//     <div>
//       {/* // dont use () inside the function because it will automatically execute the function */}
//       <button onClick={greeting}>function on click</button>
//       <br />
//       <br />
//       <button onClick={()=>{alert("This is in line onclick event")}}>Inline on click</button>

//       // to pass arguement in the function 
//       <br />
//       <br />
//       <button onClick={()=>{
//         hello("Harshita")
//       }}>Click me</button>

//       <br />
//       <br />
//       <button onClick={check}>Click me</button>
      
//     </div>
//   )
// }

// export default App

// onchange works on each and every change that is key press

// import React, { useState } from 'react'

// const App = () => {
//   let [name,setName]=useState("")
//   let [email,setEmail]=useState("")
//   function handleChange(e){
//     setName(e.target.value)
    

//   }
//   function handleEmail(e){
//     setEmail(e.target.value)

//   }
//   return (
//     <div>
//       <p>Name: {name}</p>
//       <p>Email: {email}</p>
//       <label htmlFor="name">Name: 67</label>
//       <input type="text" onChange={handleChange} id="name"/>

//       <label htmlFor="email">Email: </label>
//       <input type="text" onChange={handleEmail} id="email" />
//     </div>
//   )
// }

// export default App

// import React, { useState } from 'react'

// const App = () => {
//   let [name,setName]=useState("")
//   let [email,setEmail]=useState("")

//   let [submittedName,setSubmittedName]=useState("")
//   let [submittedEmail,setSubmittedEmail]=useState("")
  
//   function handleSubmit(e){
//     e.preventDefault()
//     console.log(e);
    
//     alert("Submitted")
//     console.log(name);
//     console.log(email);

//     setSubmittedName(name)
//     setSubmittedEmail(email)

//     setName("")
//     setEmail("")
//     }
//   return (
//     <div>
//       <form action="" onSubmit={handleSubmit}>
//         <input type="text" placeholder='Enter your name' onChange={(e)=>{
//           setName(e.target.value)
//         }} value={name}/>
//         <br />
//         <br />
//         <input type="text" placeholder='Enter your email' onChange={(e)=>{
//           setEmail(e.target.value)
//         }} value={email}/>
//         <br />
//         <br />
//         <button>Submit</button>
//         <p>Name: {submittedName}</p>
//         <br />
//         <p>Email: {submittedEmail}</p>
//       </form>
//     </div>
//   )
// }

// export default App

// import React from 'react'

// const App = () => {
//   function handleKey(e){
//     console.log(e.key);
    

//   }
//   return (
//     <div>
//       <input type="text" onKeyDown={handleKey}/>
//     </div>
//   )
// }

// export default App

// import React from 'react'

// const App = () => {
//   function stop(e){
//     e.preventDefault()

//   }
//   return (
//     <div><a href="https://youtube.com" onClick={stop}>Dont go to Youtube</a></div>
//   )
// }

// export default App
// import React from 'react'

// const App = () => {
//    function handleOver(e){
//     e.target.style.backgroundColor="orange";
    


//   }
//   function handleOut(e){
//     e.target.style.backgroundColor="blue";

//   }
//   return (
//     <div style={{border:"2px solid black",height:"500px",width:"500px"}} onMouseOver={handleOver} onMouseOut={handleOut}></div>
//   )
// }

// export default App

// import React, { useState } from 'react'

// const App = () => {
//   let [color,setColor]=useState("red")
//    function handleOver(){
//     setColor("orange")
    
    


//   }
//   function handleOut(){
//     setColor("blue")
    

//   }
//   return (
//     <div style={{border:"2px solid black",height:"500px",width:"500px",backgroundColor:color}} onMouseOver={handleOver} onMouseOut={handleOut}></div>
//   )
// }

// export default App

import React from 'react'
import ConditionalRendering from './ConditionalRendering'
import Stock from './Stock'
import Password from './Password'
import DarkMode from './DarkMode'
import Loading from './Loading'

const App = () => {
  return (
    // <Stock />
    // <Password/>
    // <DarkMode />
    <Loading />

  )
}

export default App

