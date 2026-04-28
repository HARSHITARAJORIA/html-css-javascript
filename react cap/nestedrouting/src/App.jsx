import React from 'react'
import Home from './pages/Home'
import About from './pages/About'
import Contact from './pages/Contact'
import Dashboard from './pages/Dashboard'
import {BrowserRouter,Routes,Route} from 'react-router-dom'
import Navbar from './Navbar'
import Settings from './pages/Settings'
import Users from './pages/Users'

const App = () => {
  return (
    <div>
      <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home/>}></Route>
        <Route path="/about" element={<About/>}></Route>
        <Route path="/contact" element={<Contact/>}></Route>
        <Route path="/dashboard" element={<Dashboard/>}>
               <Route path="settings" element={<Settings></Settings>}></Route>
               <Route path="users" element={<Users />}></Route>
        </Route>
      </Routes>


      </BrowserRouter>
      
    </div>
  )
}

export default App
