import React, { useState } from 'react'
import axios from 'axios'

const App = () => {

  const [daata, setData] = useState([]);


  // const fetchData = async () => {
  //   const data = await fetch('https://jsonplaceholder.typicode.com/todos/1')
  //   console.log(data)

  //   // console.log(data.json())     // returns promises

  //   const response = await data.json()
  //   console.log(response);
  //   setData(response)
  // }


  const getdata = async () => {
    const response = await axios.get('https://picsum.photos/v2/list')
    setData(response.data);
    console.log(daata)
  }


  return (
    <div>

      <button onClick={getdata}>
        Click Here
      </button>

      {/* <h1>{JSON.stringify(daata)}</h1> */}

      {daata.map((elem, idx) => {
        return <h1>{elem.id}{elem.author}{idx}</h1>
      })}

    </div>
  )
}

export default App