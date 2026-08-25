import React from 'react'
import { NavLink } from 'react-router-dom'

const Navbar = () => {
  return (
    <nav className='min-h-[80px] w-full bg-slate-950 text-white px-5 md:px-10 flex flex-col md:flex-row items-center justify-between gap-5 py-4'>
      <div className='text-2xl md:text-3xl font-bold tracking-wide'>
        <h2>Flying Machine</h2>
      </div>

      <div className='flex flex-wrap justify-center gap-4 md:gap-8 text-lg'>
        <NavLink to='/' className={({ isActive }) => `transition duration-300 ${isActive ? 'text-blue-400' : 'hover:text-blue-300'}`}>Home</NavLink>
        <NavLink to='/About' className={({ isActive }) => `transition duration-300 ${isActive ? 'text-blue-400' : 'hover:text-blue-300'}`}>About</NavLink>
        <NavLink to='/Products' className={({ isActive }) => `transition duration-300 ${isActive ? 'text-blue-400' : 'hover:text-blue-300'}`}>Products</NavLink>
        <NavLink to='/Help' className={({ isActive }) => `transition duration-300 ${isActive ? 'text-blue-400' : 'hover:text-blue-300'}`}>Help</NavLink>
      </div>
    </nav>
  )
}

export default Navbar