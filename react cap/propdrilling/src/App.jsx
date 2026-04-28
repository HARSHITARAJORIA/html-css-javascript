import React from 'react'
import Navbar from './Navbar'
import HarshitaContext from './UserContext'


const App = () => {
  let username="Vishnu"
  return (
    // <div>
    //   <Navbar username={username}/>
    // </div>
    <div>
      <HarshitaContext.Provider value={username}>
        <Navbar />
      </HarshitaContext.Provider>
    </div>
  )
}

export default App
