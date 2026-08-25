import React from 'react'
import { NavLink, Outlet } from 'react-router-dom'

const Products = ({ data }) => {
  return (
    <div className='min-h-[65vh]'>
      <div className='bg-slate-950 px-5 py-6'>
        <h1 className='text-white text-2xl md:text-3xl font-bold text-center mb-5'>Our Collections</h1>

        <div className='flex flex-col md:flex-row justify-center gap-4 md:gap-8'>
          <NavLink to='MensCollection?category=MensWear' className='text-center bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-500 transition'>Men's Collection</NavLink>

          <NavLink to='WomensCollection?category=WomensWear' className='text-center bg-pink-600 text-white px-6 py-3 rounded-lg hover:bg-pink-500 transition'>Women's Collection</NavLink>

          <NavLink to='KidsCollection?category=KidsWear' className='text-center bg-orange-600 text-white px-6 py-3 rounded-lg hover:bg-orange-500 transition'>Kids Collection</NavLink>
        </div>
      </div>

      <Outlet context={data} />
    </div>
  )
}

export default Products