import React from 'react'
import { Link, useParams } from 'react-router-dom'

const ProductDetails = () => {
  const { id } = useParams()

  return (
    <div className='min-h-[65vh] flex items-center justify-center px-5'>
      <div className='bg-white shadow-xl rounded-2xl p-8 md:p-12 max-w-lg w-full text-center'>
        <p className='text-blue-600 font-semibold mb-3'>Dynamic Route</p>

        <h1 className='text-3xl md:text-5xl font-bold text-slate-900 mb-5'>Product Details</h1>

        <p className='text-xl text-slate-600 mb-8'>
          Product ID: <span className='font-bold text-slate-950'>{id}</span>
        </p>

        <Link to='/Products' className='inline-block bg-slate-950 text-white px-6 py-3 rounded-lg hover:bg-slate-700 transition'>Back to Products</Link>
      </div>
    </div>
  )
}

export default ProductDetails