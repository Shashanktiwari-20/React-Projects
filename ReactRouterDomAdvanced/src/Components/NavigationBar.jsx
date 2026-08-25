import React from 'react'
import { useNavigate } from 'react-router-dom'

const NavigationBar = () => {
  const navigate = useNavigate()

  function nextPage() {
    navigate(1)
  }

  function previousPage() {
    navigate(-1)
  }

  function returnHome() {
    navigate('/')
  }

  return (
    <div className='w-full bg-slate-200 px-5 md:px-10 py-4 flex flex-wrap items-center justify-center md:justify-start gap-3'>
      <button onClick={returnHome} className='px-5 py-2 rounded-lg bg-slate-900 text-white hover:bg-slate-700 transition'>Home</button>
      <button onClick={previousPage} className='px-5 py-2 rounded-lg bg-blue-700 text-white hover:bg-blue-600 transition'>Previous</button>
      <button onClick={nextPage} className='px-5 py-2 rounded-lg bg-green-700 text-white hover:bg-green-600 transition'>Next</button>
    </div>
  )
}

export default NavigationBar