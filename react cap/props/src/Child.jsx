// import React from 'react'

// const Child = (prop) => {
//     console.log(prop)
//     let {lunchBox,pocketMoney,data,image,clgname,bell,arr}=prop
//     let {college,city,state,pincode}=data
//     console.log(image);
//     console.log(bell);
//     console.log(arr);
//     return (
//     <div>
//         <h1>My Fav Food: {lunchBox}</h1>
//         <h1>Father sent {pocketMoney} Moj karo🥹😎</h1>
//         <hr />
//         <h1>CollegeName: <b>{college}</b></h1>
//         <h1>City: <b>{city}</b></h1>
//         <h1>State: <b>{state}</b></h1>
//         <h1>Pincode: <b>{pincode}</b></h1>
//         <div style={{backgroundColor:"skyblue","textAlign":"center",fontSize:"40px",paddingTop:"10px"}}>
//         <p style={{color:"white"}}>Rey Dabba Fellow this is your College Name: 
//             <br />
//             <b style={{color:"black"}}><u>{clgname}</u></b>
//         </p>
//         <p style={{color:"white"}}>Here is the College Image ⬇</p>
//         <img src={image} alt="LPU" />
//         <br />
//         <button onClick={bell}>Click me </button>
//         <div>
//           {
//             arr.map((elem)=>{
//               return(
//                 <ul>
//                   <li>Trainer: {elem}</li>
//                 </ul>

//               )
              
//             })
//           }
//         </div>

//         <h2>Reusable Components:</h2>

//         </div>
//       </div>
//   )
// }

// export default Child
//===========================================================================================================
// import React from 'react'

// const Child = (prop) => {
//   let {trainerName,rating}=prop

//   return (
//     <div>
//       <h1>Name of the Trainer: <b>{trainerName}</b></h1>
//       <p>Rating for the Trainer: <b>{rating}</b></p>

      
//     </div>
//   )
// }

// export default Child

//========================================================================================================

import React from 'react'

const Child = (prop) => {
  console.log(prop);
  
  let {actualData}=prop
  console.log(actualData);
  
  
  return (
    <div>
      
    </div>
  )
}

export default Child
