import React, { useEffect, useState } from 'react'
import Cards from './Components/Cards'

const App = () => {

  const [userdata, setUserdata] = useState([])
  const [index, setIndex] = useState(1)
  const [loading, setLoading] = useState(false)

  function NextPage() {
    setIndex(prev => prev + 1)
  }

  function PrevPage() {
    if (index > 1) {
      setIndex(prev => prev - 1)
    }
  }

  useEffect(() => {

    setUserdata([])
    setLoading(true)

    const timer = setTimeout(() => {

      fetch(`https://picsum.photos/v2/list?page=${index}&limit=8`)
        .then(response => response.json())
        .then(data => {
          setUserdata(data)
          setLoading(false)
        })
        .catch(error => {
          console.log(error)
          setLoading(false)
        })

    }, 700)

    return () => clearTimeout(timer)

  }, [index])

  return (
    <div className="min-h-screen w-full bg-[#080808] text-white">
      <div className="fixed inset-0 -z-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-200px] left-1/2 -translate-x-1/2 h-[400px] w-[600px] bg-purple-600/10 blur-[150px] rounded-full"></div>
        <div className="absolute bottom-[-200px] right-[-100px] h-[400px] w-[400px] bg-blue-600/10 blur-[150px] rounded-full"></div>
      </div>

      <main className="relative z-10 mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8">

        <header className="mb-10 text-center">
          <p className="mb-3 text-sm font-medium uppercase tracking-[0.35em] text-purple-400">
            Explore • Discover • Enjoy
          </p>

          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
            SHASHANK's <span className="text-purple-500">Gallery</span>
          </h1>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-6 capitalize text-gray-400 sm:text-base">
            Welcome To Shashank's photo Gallery
          </p>
        </header>

        <section className="rounded-3xl border border-white/10 bg-white/[0.03] p-3 shadow-2xl backdrop-blur-xl sm:p-5 lg:p-6">
          <Cards userdata={userdata} loading={loading} />
        </section>

        <div className="mt-8 flex flex-col items-center justify-center gap-5 sm:flex-row">

          <button onClick={PrevPage} disabled={index === 1 || loading} className="group flex w-full items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.06] px-6 py-3 text-sm font-semibold text-white transition-all duration-300 hover:border-purple-500/50 hover:bg-purple-500 hover:shadow-lg hover:shadow-purple-500/20 disabled:cursor-not-allowed disabled:opacity-30 sm:w-auto">
            <span className="text-lg transition-transform group-hover:-translate-x-1">←</span>
            Previous
          </button>

          <div className="order-first rounded-xl border border-white/10 bg-white/[0.05] px-6 py-3 text-sm font-medium text-gray-300 sm:order-none">
            Page
            <span className="mx-2 font-bold text-white">{index}</span>
            <span className="text-gray-600">/</span>
            <span className="ml-2 text-gray-500">Gallery</span>
          </div>

          <button onClick={NextPage} disabled={loading} className="group flex w-full items-center justify-center gap-2 rounded-xl border border-purple-500/30 bg-purple-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-purple-600/10 transition-all duration-300 hover:bg-purple-500 hover:shadow-xl hover:shadow-purple-500/20 disabled:cursor-not-allowed disabled:opacity-30 sm:w-auto">
            Next
            <span className="text-lg transition-transform group-hover:translate-x-1">→</span>
          </button>

        </div>

        <footer className="mt-10 text-center text-xs text-gray-600">
          Built by Shashank with React • Tailwind CSS • Picsum API 
        </footer>

      </main>
    </div>
  )
}

export default App