import React from 'react'

const NavRight = (props) => {

    return (
        <div className='flex gap-8 text-medium font-bold'>
            <a href="">HOME</a>
            <a href="">About</a>
            <a href="">Courses</a>
            <a href="">Contact</a>
            <h3> {props.theme} </h3>
        </div>
    )
}

export default NavRight