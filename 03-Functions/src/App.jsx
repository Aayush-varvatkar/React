import React from 'react'


const btnaction = () => {

 console.log("Button is clicked");
}


const App = () => {

  return (

    <div>

      <button onClick={btnaction}> FIrst </button>

      <button onMouseOver={(elwm)=>{
        console.log(elwm.clientX);
      }}> Second </button>

      <input type="text" placeholder='Enter Name' onChange={(elem)=>{
        console.log(elem.target.value)
      }}/>

    </div>
  )
}

export default App
