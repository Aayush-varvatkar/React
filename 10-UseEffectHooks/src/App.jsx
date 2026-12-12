import React, { useEffect, useState } from 'react'

const App = () => {

  const [value, setValue] = useState(10)
  const [secondvalue, setSecondvalue] = useState(100)

  // useEffect(() => {                     
  //   console.log("value is printed")
  // })            //  Runs after EVERY render (initial mount and all updates)


  // useEffect(() => {                     
  //   console.log("value is printed")
  // }, [])            // Empty dependency array ensures this runs only once

  // useEffect(() => {                     
  //   console.log("value is printed")
  // },[value])            // Triggers only when 'Value' changes  / when state changes

   useEffect(() => {                     
    console.log("value is printed") 
  },[value, secondvalue]) 


  return (
    <div>

      <h2>Value is {value} </h2>
      <button onClick={() => {
        setValue(value + 1);
      }}> click </button>




      <h2>Value is {secondvalue} </h2>
      <button onClick={() => {
        setSecondvalue(secondvalue + 10);
      }}> click </button>

    </div>
  )
}


export default App