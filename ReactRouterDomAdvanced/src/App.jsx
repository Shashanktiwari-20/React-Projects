import React, { useEffect, useState } from 'react'
import { Route, Routes } from 'react-router-dom'
import About from './Pages/About'
import Home from './Pages/Home'
import Products from './Pages/Products'
import Help from './Pages/Help'
import MensCollection from './Pages/MensCollection'
import WomensCollection from './Pages/WomensCollection'
import KidsCollection from './Pages/KidsCollection'
import Navbar from './Components/Navbar'
import Error from './Pages/Error'
import ProductDetails from './Pages/ProductDetails'
import NavigationBar from './Components/NavigationBar'
import Footer from './Components/Footer'

const App = () => {
  const [data, setData] = useState([])

  useEffect(() => {
    fetch('https://picsum.photos/v2/list?page=7&limit=12')
      .then(response => response.json())
      .then(data => setData(data))
      .catch(error => console.log(error))
  }, [])

  return (
    <div className='min-h-screen bg-slate-100'>
      <Navbar />
      <NavigationBar />

      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/About' element={<About />} />

        <Route path='/Products' element={<Products data={data} />}>
          <Route path='MensCollection' element={<MensCollection />} />
          <Route path='WomensCollection' element={<WomensCollection />} />
          <Route path='KidsCollection' element={<KidsCollection />} />
        </Route>

        <Route path='/Products/:id' element={<ProductDetails />} />
        <Route path='/Help' element={<Help />} />
        <Route path='*' element={<Error />} />
      </Routes>

      <Footer />
    </div>
  )
}

export default App