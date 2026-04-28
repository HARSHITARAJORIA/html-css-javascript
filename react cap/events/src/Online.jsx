import React, { useState } from 'react'

const Online = () => {
    let [user,setUser]=useState(true)
  return (
    <div>
        {
            user?"user is online":"User is offline"
        }
    </div>

  )
}

export default Online