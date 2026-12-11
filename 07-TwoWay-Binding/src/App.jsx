import React from 'react'
import { useState } from 'react'

const App = () => {

  const [Name, setName] = useState('')


  const SubmitForm = (e) => {
    e.preventDefault()
    console.log("form is submitted by", Name)
    console.log(e);

    setName('')
  }

  // const updating = () => {
  //   setName()
  // }


  return (
    <div>
      <form onSubmit={(e) => {
        SubmitForm(e)
      }}>
        <input
          type="text"
          placeholder='EnterName'
          value={Name}
          onChange={(e) => {
            setName(e.target.value)
          }}
        />
        <button>SUbmit</button>
      </form>
    </div>
  )
}

export default App