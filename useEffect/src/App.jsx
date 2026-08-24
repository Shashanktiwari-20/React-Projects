import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './App.css';

const App = () => {


  const [num, setNum] = useState(0)
  const [num2, setNum2] = useState(0)

  function Achange() {
    console.log("A is changing...");
  }

  function BChange() {
    console.log("B is changing");
  }

  useEffect(()=> {
    Achange;
  },[num])
  useEffect(()=> {
    BChange;
  },[num2])
  

  return (
    <div>
      <h2>num {num}</h2>
      <h2>num2 {num2}</h2>
      <button onClick={()=> {
        setNum(num+1);
      }}>Change A</button>
      <button onClick={()=> {
        setNum2(num2+10);
      }}>Change B</button>
    </div>
  )
}

export default App