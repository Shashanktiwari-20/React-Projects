import React, { useState } from 'react'

const App = () => {

  const [title, setTitle] = useState('');
  const [details, setDetails] = useState('');
  const [tasks, setTasks] = useState([]);

  const submitHandler = (e) => {
    e.preventDefault();

    const copytask = [...tasks];

    copytask.push({title,details});

    setTasks(copytask)

    setTitle('')
    setDetails('')
  }

  const deletetask = (idx) => {
    const copytask = [...tasks];
    copytask.splice(idx,1);
    setTasks(copytask);
  }

  return (
    <div className='h-screen bg-black text-white lg:flex '>
      <form onSubmit={(e)=>{
        submitHandler(e);
      }} className='flex gap-4 lg:w-1/2 p-10 flex-col items-start '>
        <h1 className='text-4xl font-bold'>Add Notes</h1>
        <input
        value={title}
        onChange={(e)=> {
          setTitle(e.target.value);
        }}
         type="text"
         placeholder='Enter Notes Heading'
         className='bg-black px-5 w-full font-medium py-2 border-2 capitalize border-white outline-none rounded'  />
         <textarea 
         value={details}
         onChange={(e)=>{
          setDetails(e.target.value);
         }}
          type='text'
          className='bg-black px-5 w-full font-medium h-32 py-2 flex capitalize border-white items-start flex-row border-2 outline-none'
          placeholder='write Details'
         ></textarea>
         <button className='bg-white font-medium w-full outline-none text-black px-4 py-2 rounded'>Add Note</button>
      </form> 
      <div className='lg:w-1/2 lg:border-l-2 p-10 bg-black'>
        <h1 className='text-4xl font-bold'>Recent Notes</h1>
        <div className='flex flex-wrap gap-5 mt-5 h-full overflow-auto'>
          {tasks.map((elem,idx)=> {
            return <div key={idx} className='h-52 w-40 relative flex flex-col items-start justify-between gap-2 pt-9 pb-4 px-4 bg-[url("https://static.vecteezy.com/system/resources/previews/037/152/677/non_2x/sticky-note-paper-background-free-png.png")] bg-cover  '>
              <div>
                <h2 className='text-xl leading-tight font-bold text-black capitalize'>{elem.title}</h2>
                <h2 className='mt-3 text-black font-normal leading-tight capitalize '>{elem.details}</h2>
              </div>
              <button onClick={() => {
                deletetask(idx);
              }} className='bg-red-500 w-full font-bold cursor-pointer active:bg-red-800 hover:bg-red-800 text-white px-[12px] py-[3px] rounded-[5px] capitalize '>delete</button>
            </div>
          })}
        </div>
      </div>
    </div>

  )
}

export default App