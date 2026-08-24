import React from 'react'

const Cards = ({ userData }) => {
  return (
    <div className='group relative aspect-square overflow-hidden rounded-xl bg-gray-900 shadow-lg'>
      <img
        className='h-full w-full object-cover transition duration-500 group-hover:scale-110'
        src={userData.download_url}
        alt={userData.author}
      />

      <div className='absolute inset-x-0 bottom-0 translate-y-full bg-gradient-to-t from-black to-transparent p-4 transition duration-300 group-hover:translate-y-0'>
        <p className='text-sm font-semibold text-white'>
          {userData.author}
        </p>
      </div>
    </div>
  )
}

export default Cards