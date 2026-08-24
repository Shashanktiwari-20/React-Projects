import React, { useEffect, useState } from 'react'
import './App.css'
import Cards from './components/Cards'

const App = () => {

  const [userdata, setUserdata] = useState([])
  const [page, setPage] = useState(1)

  useEffect(() => {
    fetch(`https://picsum.photos/v2/list?page=${page}&limit=12`)
      .then(response => response.json())
      .then(data => {
        setUserdata(prev => [...prev, ...data])
      })
  }, [page])

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY
      const windowHeight = window.innerHeight
      const contentHeight = document.documentElement.scrollHeight

      if (scrollTop + windowHeight >= contentHeight - 100) {
        setPage(prev => {
          if (prev < 6) {
            return prev + 1
          }

          return prev
        })
      }
    }

    window.addEventListener('scroll', handleScroll)

    return () => {
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  return (
    <div className='min-h-screen bg-black px-4 py-8 sm:px-6 lg:px-10'>
      <div className='mx-auto max-w-7xl'>

        <div className='mb-8 text-center'>
          <h1 className='text-3xl font-bold text-white sm:text-4xl'>
            Photo Gallery
          </h1>

          <p className='mt-2 text-sm text-gray-400 sm:text-base'>
            Explore beautiful images from around the world
          </p>
        </div>

        <div className='grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4'>
          {userdata.map((e, idx) => {
            return <Cards key={idx} userData={e} />
          })}
        </div>

        {page < 6 && (
          <p className='mt-8 text-center text-gray-400'>
            Scroll down to load more images
          </p>
        )}

        {page === 6 && (
          <p className='mt-8 text-center text-gray-500'>
            No more images to load
          </p>
        )}

      </div>
    </div>
  )
}

export default App