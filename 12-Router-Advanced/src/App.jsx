import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from './Pages/Home'
import About from './Pages/About'
import Courses from './Pages/Courses'
import Contact from './Pages/Contact'
import Clothes from './Pages/Clothes'
import Navbar from './Componente/Navbar'
import Navigation from './Componente/Navigation'
import PageNotFOund from './Pages/PageNotFOund'
import Mens from './Pages/Mens'
import Womens from './Pages/Womens'
import Kids from './Pages/Kids'
import CourseDetails from './Pages/CourseDetails'


const App = () => {

  return (
    <div className='h-screen bg-black text-white'>

      <Navbar />
      <Navigation />

      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/About' element={<About />} />

        <Route path='/Courses' element={<Courses />} />
        <Route path='/Courses/:Courseid' element={<CourseDetails />} />



        <Route path='/Clothes' element={<Clothes />}>


          <Route path='/Clothes/Mens' element={<Mens />} />
          <Route path='/Clothes/Womens' element={<Womens />} />
          <Route path='/Clothes/Kids' element={<Kids />} />
        </Route>

        <Route path='/Contact' element={<Contact />} />



        <Route path='*' element={<PageNotFOund />} />
      </Routes>

    </div>
  )
}

export default App