import React from 'react'
import { useNavigate } from 'react-router-dom'


const Navigation = () => {

    const navigate = useNavigate();
    return (

        <div className='flex justify-between py-5 px-10 font-bold'>

            <button
                onClick={() => {
                    navigate('/')
                }}
                className='bg-emerald-800 px-4 py-2 rounded active:scale-95'>
                Back To Home Page
            </button>

            <div className='flex gap-8'>
                <button
                    onClick={() => {
                        navigate(-1)
                    }}
                    className='bg-emerald-800 px-4 py-2 rounded active:scale-95'>
                    Prev
                </button>

                <button
                    onClick={() => {
                        navigate(+  1)
                    }}
                    className='bg-emerald-800 px-4 py-2 rounded active:scale-95'>
                    Next
                </button>
            </div>

        </div>
    )
}

export default Navigation