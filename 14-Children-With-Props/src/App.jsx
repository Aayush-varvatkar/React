import React, { useState } from 'react'
import Navbar from './Components/Navbar'

const App = () => {

  const [theme, setTheme] = useState('Light')

  return (
    <div>

      <Navbar theme={theme} >
        <h2>
          Testing
        </h2>
        <h4>
          Testing passing
        </h4>
      </Navbar>

    </div>
  )
}

export default App
