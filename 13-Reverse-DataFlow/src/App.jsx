import React, { useState } from 'react'
import Navbar from './Components/Navbar'

const App = () => {

  const [theme, setTheme] = useState('Light')

  return (
    <div>

      <Navbar theme={theme} setTheme={setTheme} />

    </div>
  )
}

export default App