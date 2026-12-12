import React from 'react'

const Navbar = ({children, theme}) => {            // no need to write/use props with destructing method

    // console.log({props})

    return (
        <div>
            <div className='flex justify-between px-10 py-4 bg-cyan-800'>
                <h1 className='text-2xl font-bold'>
                    Vedcode
                </h1>

                {/* {props.children} */}
                {children}

                <div className='flex gap-8 text-medium font-bold'>
                    <a href="">HOME</a>
                    <a href="">About</a>
                    <a href="">Courses</a>
                    <a href="">Contact</a>
                    {/* <h3> {props.theme} </h3> */}
                    <h3> {theme} </h3>
                </div>
            </div>
        </div>
    )
}

export default Navbar