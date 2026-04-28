import React from 'react'
import {BrowserRouter,Routes,Route} from 'react-router-dom'
import Producs from './Producs'
import ProductDetails from './ProductDetails'
const App = () => {
  return (
    <div>
      <BrowserRouter>
      <Routes>
        <Route path="/" element={<Producs></Producs>}></Route>
        <Route path="/products/:id" element={<ProductDetails />}></Route>
      </Routes>
      </BrowserRouter>

      
    </div>
  )
}

export default App
