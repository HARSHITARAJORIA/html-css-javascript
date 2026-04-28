import React from 'react'
import { createBrowserRouter,RouterProvider } from 'react-router-dom'
import Home from './Home'
import About from './About'
import Contact from './Contact'
import Service from './Service'
import Navbar from './Navbar'
import Dashboard from './Dashboard'
import Users from './Users'
import Courses from './Courses'


// let router=createBrowserRouter([
//   {
//     path:"/",
//     element:<Home />
//   },
//   {
//     path:"/about",
//     element:<About />
//   }
// ])

let router=createBrowserRouter([
  {
    path:"/",
    element:<Navbar/>,
    children:[
      {
        path:"home",
        element:<Home />
      },
      {
        path:"about",
        element:<About />
      },
      {
        path:"contact",
        element:<Contact />
      },
      {
        path:"service",
        element:<Service />
      },
      {
        path:"dashboard",
        element:<Dashboard />,
        children:[
          {
            path:"users",
            element:<Users />
          },
          {
            path:"courses",
            element:<Courses />
          }
        ]
      }

    ]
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
