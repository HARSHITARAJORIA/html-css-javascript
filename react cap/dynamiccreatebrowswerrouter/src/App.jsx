import React from 'react'
import {createBrowserRouter,RouterProvider} from 'react-router-dom'
import Products from './Products'
import ProductsDetails from './ProductsDetails'
let router=createBrowserRouter([
  {
    path:"/",
    element:<Products />
  },
  {
    path:"/products/:id",
    element:<ProductsDetails />
  }
])
const App = () => {
  return (
    <div>
      <RouterProvider router={router}></RouterProvider>
    </div>
  )
}

export default App
