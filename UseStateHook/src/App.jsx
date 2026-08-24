import React from 'react'
import './App.css'
import { useState } from 'react';

const App = () => {

const [title, setTitle] = useState('');

 const submithandler = (e) => {
  e.preventDefault();
  console.log(title);
 }
 
  return (
    <div className='parent'>
      <form onSubmit={(e)=>{
        submithandler(e)
      }}>
        <input value={title} onChange={(e)=> {
          setTitle(e.target.value);
        }} type="text" placeholder='enter yourname' id="" />
        <button>submit</button>
      </form>
    </div>
)
}

export default App