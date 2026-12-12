import React from 'react'
import { Link, Outlet } from 'react-router-dom'

const Clothes = () => {
  return (
    <div>
        <div className='flex justify-center gap-40 text-2xl font-bold py-6'>
            <Link className='active:scale-70' to='/Clothes/Mens' > Men's</Link>
            <Link className='active:scale-70' to='/Clothes/Womens' > Women's</Link>
            <Link className='active:scale-70' to='/Clothes/Kids' > Kid's</Link>
        </div>

        <Outlet/>
    </div>
  )
}

export default Clothes