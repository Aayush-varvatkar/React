import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <div>
        <nav className='flex justify-between px-12 py-4 bg-cyan-900'>
            <h2 className='text-3xl font-bold'>VedCode</h2>
            <div className='flex gap-6 font-medium text-lg'>
                <Link className='active:scale-95' to='/'>Home</Link>
                <Link className='active:scale-95' to='/About'>About</Link>
                <Link className='active:scale-95' to='/Courses'>Courses</Link>
                <Link className='active:scale-95' to='/Clothes'>Clothes</Link>
                <Link className='active:scale-95' to='/Contact'>Contact</Link>
            </div>
        </nav>
    </div>
  )
}

export default Navbar