import React from 'react'
import { Link } from 'react-router-dom'

const Error = () => {
  return (
    <div className='min-h-[65vh] flex items-center justify-center px-5'>
      <div className='text-center'>
        <h1 className='text-7xl md:text-9xl font-bold text-slate-900'>404</h1>

        <h2 className='text-2xl md:text-4xl font-bold mt-4'>Page Not Found</h2>

        <p className='text-slate-600 mt-4 mb-8'>The page you are looking for does not exist.</p>

        <Link to='/' className='bg-slate-950 text-white px-7 py-3 rounded-lg hover:bg-slate-700 transition'>Return Home</Link>
      </div>
    </div>
  )
}

export default Error