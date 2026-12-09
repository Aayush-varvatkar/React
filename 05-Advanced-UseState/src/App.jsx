import React, { useState } from 'react'

const App = () => {




  const [user, setUser] = useState({ name: "Aayush", age: 21 });

  const Changeuser = () => {

    const newUser = { ...user };
    newUser.name = 'Blha Blha';
    newUser.age = 32;

    setUser(newUser);

  }



  const [Num, setNum] = useState([10, 20, 30, 40, 50]);

  const changeNum = () => {
    const newNum = [...Num];
    newNum.push(100);
    setNum(newNum);
  }


  const [inum, setinum] = useState(10);
  const increaseinum = () => {
    setinum(prev => (prev + 1));
  }

  return (
    <div>
      <h1> {user.name} {user.age} </h1>
      <button onClick={Changeuser}> Click here </button>

      <h1> {Num} </h1>
      <button onClick={changeNum}>Click here</button>

      <h1> {inum} </h1>
      <button onClick={increaseinum}>Increase by 1</button>
    </div>
  )
}

export default App