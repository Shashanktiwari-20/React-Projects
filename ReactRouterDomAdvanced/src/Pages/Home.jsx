import React from 'react'
import { Link } from 'react-router-dom'

const Home = () => {
  return (
    <div className='min-h-[65vh] flex items-center justify-center px-5'>
      <div className='max-w-4xl text-center'>
        <p className='text-blue-600 font-semibold mb-4'>Welcome to Flying Machine</p>

        <h1 className='text-4xl md:text-6xl font-bold text-slate-900 mb-6'>Discover Your Perfect Style</h1>

        <p className='text-lg md:text-xl text-slate-600 mb-8'>
          Explore our latest collections for men, women and kids while practicing important React Router DOM concepts.
        </p>

        <Link to='/Products' className='inline-block bg-slate-950 text-white px-8 py-3 rounded-lg text-lg hover:bg-slate-700 transition'>Explore Products</Link>
      </div>
    </div>
  )
}

export default Home