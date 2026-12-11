import React from 'react'

const App = () => {

  // localStorage.setItem('user','Aayush')         // setitem is used to store values in local storage of browser
  // localStorage.setItem('age2','28')              // Value is also stored in key-value pair
  // localStorage.setItem('age1','18')              // Value is also stored in key-value pair


  // localStorage.removeItem('age')                // used to remove item from localstorage

  // const name = localStorage.getItem('user');    // used to get/fetch item from localstorage
  // console.log(name) 

  // localStorage.clear()                          // clears entire local storage 



  const user = {name:'Aayush', age:21, gander:'male'}
  localStorage.setItem('user', JSON.stringify(user))     // converts objects to string format accepted by JSON..

  const detail = localStorage.getItem('user')
  console.log(detail)
  console.log(typeof(detail))

  const objDetails = JSON.parse(localStorage.getItem('user'))   // converts TO object from JSON format
  console.log(objDetails)

  return (
    <div>
      App
    </div>
  )
}

export default App