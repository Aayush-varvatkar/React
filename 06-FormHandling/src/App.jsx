import React from 'react'

const App = () => {


  const SubmitForm = (e) => {
    e.preventDefault()
    console.log("form is submitted")
  }



  return (
    <div>
      <form onSubmit={(e) => {
        SubmitForm(e)
      }}>
        <input type="text" placeholder='EnterName' />
        <button>SUbmit</button>
      </form>
    </div>
  )
}

export default App