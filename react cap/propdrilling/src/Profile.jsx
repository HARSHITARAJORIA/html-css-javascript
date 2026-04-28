import React from 'react'
import User from './User'

const Profile = (prop) => {
    let {username}=prop
  return (
    <div style={{display:"flex",gap:"30px"}}>
      <h1>Home</h1>
      <h1>About</h1>
      <User username={username}/>
    </div>
  )
}

export default Profile
