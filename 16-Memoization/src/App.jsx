import { useCallback, useMemo, useState } from "react"
import About from "./Components/About"
import Home from "./Components/Home"
import Contact from "./Components/Contact"

const App = () => {
    console.log("App is rendering")

    const [count, setCount] = useState(0)
    const [user, setUser] = useState({name:"Aayush", id:21});



    // Use Memo()
    const calculate = useMemo(() =>{

        console.log("calculation is rendering");
        let sum = 0;

        for(let i=0; i<=1000000; i++){
            sum += i;
        }  
         return sum;   
    },[])



//UseCallback:-

    // const greet = useCallback(() => {
    //     console.log();

    // },[]);   >empty dependencies means no rerender..


    const greet = useCallback(() => {
        console.log();

    // eslint-disable-next-line react-hooks/exhaustive-deps
    },[user]);     // changes / rerenders when value of dependencies changes
    


  return (
    <div>
        <h1>App is Rendering</h1>

        <p>Count is {count} </p>
        <p>Name is {user.name} </p>
        <p>sum is {calculate} </p>

        <button onClick={()=>setCount(count + 1)}>
            Increase
        </button>
        <button onClick={() => setUser({...user, name:"shivam"})}>
            ChangeName
        </button>

        <Home/>
        <About greet = {greet} />
        <Contact user = {user} />

    </div>
  )
}

export default App