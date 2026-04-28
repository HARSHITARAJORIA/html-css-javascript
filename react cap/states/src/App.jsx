// import React, { useState } from 'react'

// const App = () => {
//   let [company,setCompany]=useState("testyantra...")
//   function handleChange(){
//   setCompany("Capgemini")
//   }
//   return (
//     <div>
//       <h1>Company name is {company}</h1>
//       <button onClick={handleChange}>Click to change</button>
      
//     </div>
//   )
// }

// export default App

// import React, { useState } from 'react'

// const App = () => {
//   let [battery,setBattery]=useState(50)
//   function handleUse(){
//     if(battery>=10){
//     setBattery(battery-10)
//     }
//   }
//   function handleCharge(){
//     setBattery(100)
//   }
//   return (
//     <div>
//       <h1>Phone Battery : {battery}%🔋</h1>
//       <button style={{padding:"10px",backgroundColor:"blue",color:"white",borderRadius:"5px",margin:"10px"}} onClick={handleUse}>Use Phone 📱</button>
//       <button style={{padding:"10px",backgroundColor:"blue",color:"white",borderRadius:"5px",margin:"10px"}} onClick={handleCharge}>Change 🔌</button>

//       {battery<=20 && <p>Turn on Power Saving Mode⚡</p> }
//     </div>
//   )
// }

// export default App

// import React, { useState } from 'react'

// const App = () => {

//   let [sleeping,setSleeping]=useState(false)
//   function handleSleep(){
//     setSleeping(!sleeping)
//   }
//   return (
//     <div>
//       <p>{sleeping?"Sleeping":"Awake"}</p>
//       <button onClick={handleSleep}>Toggle</button>
//     </div>
//   )
// }

// export default App

// import React, { useState } from 'react'

// const App = () => {
//   let [cricketers,setCricekters]=useState(["Virat","Rohit","Dhoni"])
//   function handleClick(){
//     setCricekters([...cricketers,"Krunal"])
//   }
//   return (
//     <div>
//       {
//         cricketers.map((elem,idx)=>{
//           return(
//           <ul>
//             <li key={idx}>{elem}</li>
//           </ul>
//           )
//         })
//       }
//       <button onClick={handleClick}>Add Cricketers</button>
      
//     </div>
//   )
// }

// export default App

// import React, { useState } from 'react'

// const App = () => {
//   let [user,setUser]=useState({name:"Harshita",age:20})
//   function handleClick(){
//     setUser({...user,name:"Harshita Rajoria",age:user.age+1})
//   }
//   return (
//     <div>
//       <p>UserName: <b>{user.name}</b></p>
//       <p>Age: <b>{user.age}</b></p>
//       <button onClick={handleClick}>Click</button>
      
//     </div>
//   )
// }

// export default App

// import React, { useState } from 'react'

// const App = () => {
//   let [count,setCount]=useState(0)
//   function handleIncrease(){
//     setCount(count+1)
//   }
//   function handleDecrease(){
//     if(count>0){
//       setCount(count-1)
//     }
//   }
//   function handleReset(){
//     setCount(count=0)
//   }
//   return (
//     <div>
//        <h1>Counter: {count}</h1>
//        <button style={{color:"white",backgroundColor:"darkred",borderRadius:"5px",margin:"10px"}} onClick={handleIncrease}>Increase</button>
//        <button style={{color:"white",backgroundColor:"darkgreen",borderRadius:"5px",margin:"10px"}} onClick={handleDecrease}>Decrease</button>
//        <button style={{color:"white",backgroundColor:"darkblue",borderRadius:"5px",margin:"10px"}} onClick={handleReset}>Reset</button>
//     </div>
//   )
// }

// export default App

import React, { useState } from 'react'

const App = () => {
  let [data,setData]=useState(undefined)
  return (
    <div>
      <h1>{data?"data is not undefined":"data is undefined"}</h1>
      
    </div>
  )
}

export default App






