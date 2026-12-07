import React from 'react'
import { useState } from 'react'

const App = () => {

  // const [num, setNum] = useState(40);

  // const ChangeVal = () => {
  //   setNum(50);
  // }



  const [value, setvalue] = useState(0)

  const increaseValue = () => {
    setvalue(value + 1);
  }
  const decreaseeValue = () => {
    setvalue(value - 1);
  }
  const increaseby5 = () => {
    setvalue(value + 5);
  }
  const decreaseby5 = () => {
    setvalue(value - 5);
  }
  const resetValue = () => {
    setvalue(0)
  }
  return (
    <div>

      {/* <h3>{num}</h3>
      <button onClick={ChangeVal}>Click</button> */}


      <h3> {value} </h3>
      <button onClick={increaseValue}>Increase</button>
      <button onClick={decreaseeValue}>Decrease</button>
      <button onClick={increaseby5}>Increase by 5</button>
      <button onClick={decreaseby5}>Decrease by 5</button>
      <button onClick={resetValue}>Reset</button>

    </div>
  )
}

export default App