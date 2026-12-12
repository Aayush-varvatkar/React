import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import About from './pages/About'
import Contact from './pages/Contact'
import Orders from './pages/orders'
import Navbar from './Components/Navbar'



const App = () => {
  return (
    <div>

      <Navbar/>

      <Routes>

        <Route path='/' element={<Home />} >Home</Route>
        <Route path='About/' element={<About />} >About</Route>
        <Route path='/Orders' element={<Orders />} >Orders</Route>
        <Route path='/Contact' element={<Contact />} >Contact</Route>

      </Routes>
    </div>
  )
}

export default App