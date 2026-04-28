import React from 'react'

import {BrowserRouter,Routes,Route} from 'react-router-dom'
import Navbar from './Navbar'
import Home from './Pages/Home'
import About from './Pages/About'
import Contact from './Pages/Contact'
import Service from './Pages/Service'

import PageNotFound from './Pages/PageNotFound'
import Signin from './Pages/Signin'


const App = () => {
  return (
    <div>
      <BrowserRouter>
      <Navbar />
      <Routes>
          <Route path="/" element={<Home></Home>}></Route>
          <Route path="/about" element={<About/>}></Route>
          <Route path="/contact" element={<Contact />}></Route>
          <Route path="/services" element={<Service />}></Route>
          <Route path='/signin' element={<Signin/>}></Route>
          <Route path="*" element={<PageNotFound />}></Route>
      </Routes>
      </BrowserRouter>
      
    </div>
  )
}

export default App
