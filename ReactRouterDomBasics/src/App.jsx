import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'

import Navbar from './Pages/Navbar'
import Home from './Pages/Home'
import About from './Pages/About'
import Skills from './Pages/Skills'
import Projects from './Pages/Projects'
import Others from './Pages/others'

const App = () => {
  return (
    <BrowserRouter>
      <div className='min-h-screen overflow-x-hidden bg-[#020617] text-white'>
        <Navbar />

        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/about' element={<About />} />
          <Route path='/skills' element={<Skills />} />
          <Route path='/projects' element={<Projects />} />
          <Route path='/others' element={<Others />} />
        </Routes>
      </div>
    </BrowserRouter>
  )
}

export default App