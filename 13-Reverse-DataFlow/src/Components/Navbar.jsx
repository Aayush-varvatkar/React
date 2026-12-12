import React from 'react'
import NavRight from './NavRight'

const Navbar = (props) => {

    return (
        <div>
            <div className='flex justify-between px-10 py-4 bg-cyan-800'>
                <h1 className='text-2xl font-bold'>
                    Vedcode
                </h1>
                <NavRight theme={props.theme} />
            </div>
            <button
                onClick={() => {
                    props.setTheme('dark')
                }}
                className='bg-amber-700 active:scale-95'>
                Click Here to Trigger Action
            </button>
            {/* <h1> {props.theme} </h1> */}
        </div>
    )
}

export default Navbar