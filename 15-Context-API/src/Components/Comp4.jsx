import React from 'react'
import { useContext } from 'react'
import { Mystore } from '../Context/Context';


function Comp4() {

    let data = useContext(Mystore);
    console.log(data);
    

  return (
    <div>
        <h1>component 4 inside 3</h1>
    </div>
  )
}

export default Comp4