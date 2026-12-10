import { useState } from "react"
import Form from "./From"

const App = () => {

  const [User, setUser] = useState([]);
  console.log(User);
  

  return(
    <div className="app">
      <Form setUser={setUser}/>
    </div>
  )
}
export default App