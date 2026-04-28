import React, { useState } from 'react'

const Stock = () => {
    let [availabel,setAvailabel]=useState(true)
  return (
    <div>{
        availabel?
        <div>

        <h1>Stock is available click below to buy now</h1>
        <button>Buy Now</button>
        </div>:
        <div>
            <h1>Oops Stock is Un available</h1>
        </div>



        }
        </div>
  )
}

export default Stock