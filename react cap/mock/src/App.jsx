import React from 'react'
import Form from './Form'
import {createBrowserRouter, RouterProvider} from 'react-router-dom'
import About from './About'
import Contact from './Contact'
import Dashboard from './Dashboard'
import Users from './Users'
import Settings from './Settings'
import Navbar from './Navbar'
import Home from './Home'
let router=createBrowserRouter([
  {
    path:"/",
    element:<Navbar />
  },
  {
    path:"/home",
    element:<Home />
  },
  {
    path:"/about",
    element:<About />
  },
  {
    path:"/contact",
    element:<Contact />
  },
  {
    path:"/dashboard",
    element:<Dashboard />,
    children:[
      {
        path:"users",
        element:<Users />
      },
      {
        path:"settings",
        element:<Settings />
      }
    ]
  }



])
const App = () => {
  return (
    <div>
      {/* <Form /> */}
      <RouterProvider router={router}></RouterProvider>
      

    </div>
  )
}

export default App
