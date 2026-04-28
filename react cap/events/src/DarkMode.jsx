import React, { useState } from 'react'

const DarkMode = () => {
    let [darkMode,setDarkMode]=useState(false)
    function toggle(){
        setDarkMode(!darkMode)
    }
  return (
    <div style={{backgroundColor:darkMode?"black":"white",color:darkMode?"white":"black",height:"800px",width:"1000px"}}>
        <h1>{darkMode?"DarkMode 🌙":"LightMode ☀️"}</h1>
        <button onClick={toggle}>Change theme</button>

    </div>
  )
}

export default DarkMode