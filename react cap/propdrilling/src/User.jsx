import React, { useContext } from 'react'
import HarshitaContext from './UserContext'

const User = (prop) => {
  let result=useContext(HarshitaContext)

  return (
    <div style={{padding:"30px"}}>
      {/* <span>👤 Username: {prop.username}</span> */}
      <span>👤 Username: {result}</span>
    </div>
  )
}

export default User
