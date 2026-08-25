import React from 'react'

const Help = () => {
  return (
    <div className='min-h-[65vh] px-5 md:px-10 py-10'>
      <div className='max-w-5xl mx-auto'>
        <h1 className='text-3xl md:text-5xl font-bold text-slate-900 mb-8'>Help Center</h1>

        <div className='grid grid-cols-1 md:grid-cols-3 gap-6'>
          <div className='bg-white shadow-md rounded-xl p-6'>
            <h2 className='text-xl font-bold mb-3'>Navigation</h2>
            <p className='text-slate-600'>Use the navigation menu to move between different pages.</p>
          </div>

          <div className='bg-white shadow-md rounded-xl p-6'>
            <h2 className='text-xl font-bold mb-3'>Collections</h2>
            <p className='text-slate-600'>Explore men's, women's and kids' collections using nested routes.</p>
          </div>

          <div className='bg-white shadow-md rounded-xl p-6'>
            <h2 className='text-xl font-bold mb-3'>Products</h2>
            <p className='text-slate-600'>Click a product to understand dynamic routing using route parameters.</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Help