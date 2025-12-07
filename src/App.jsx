//import { useState } from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './App.css'
import Footer from './Components/Footer/Footer'
import Home from './Components/Home/Home'
import Navbar from './Components/Navbar/Navbar'
import About from './Components/About/About'
import Contact from './Components/Contact/Contact'
import Layout from './Components/Layout/Layout'
import Inventory from './Components/Inventory/Inventory'


const routers =createBrowserRouter([
 {path:'/',element:<Layout/>,children:[
   {path:'/home',element:<Home/> },
  {path:'/about',element:<About/> },
  {path:'/contact',element:<Contact/> },
  {path:'/inventory',element:<Inventory/> },
 ]},
 
  

])

function App() {
  // const [count, setCount] = useState(0)

  return (
    <>
    
     
         <RouterProvider router={routers}></RouterProvider>
    
    
    </>
  )
}

export default App
