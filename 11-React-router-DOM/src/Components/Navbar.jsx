import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <div>
         <nav>
        <h2>Testing Routing</h2>
        <div>
          <Link to='/' >Home</Link>
          <Link to='/About' >About</Link>
          <Link to='/Orders' >Orders</Link>
          <Link to='/Contact' >Contact</Link>
        </div>
      </nav>

    </div>
  )
}

export default Navbar