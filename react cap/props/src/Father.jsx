// import React from 'react'
import Child from './Child'
// import Image from "../src/image.png"

// const Father = () => {
//     let address={
//         college:"LPU",
//         city:"Phagwara",
//         state:"Punjab",
//         pincode:144411
//     }
//     function LunchBreak(){
//         alert("Only 5 mins are there")
//     }
//     let trainers=["Hari","Sushant","Kalam"] 
//     return (
//     <div>
//       <Child lunchBox="Upma 😍" pocketMoney={500} data={address} image={Image} clgname="Lovely Professional University" bell={LunchBreak} arr={trainers}/>
//     </div>

//   )
// }

// export default Father
//========================================================================================================

// import React from 'react'

// const Father = () => {
//   return (
//     <div>
//       <Child trainerName="Hari" rating="0"/>
//       <Child trainerName="Sushant" rating="4"/>
//       <Child trainerName="Kalam" rating="5" />
//     </div>
//   )
// }

// export default Father

//========================================================================================================

import React from 'react'
import bag from "../src/bag.png"
import cup from "../src/cup.png"
import car from "../src/car.png"
import shoes from "../src/shoes.png"
const Father = () => {
  let products=[
    {
      Image:bag,
      ItemName:"BAG",
      Price:500
    },
    {
      Image:cup,
      ItemName:"CUP",
      Price:100
    },
    {
      Image:car,
      ItemName:"CAR",
      Price:5000000
    },
    {
      Image:shoes,
      ItemName:"Shoes",
      Price:5000
    },
  ]
  return (
    <div>
      <Child arr={products}/>

      
    </div>
  )
}

export default Father

