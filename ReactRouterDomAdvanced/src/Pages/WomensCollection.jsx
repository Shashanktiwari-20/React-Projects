import React from 'react'
import { Link, useOutletContext, useSearchParams } from 'react-router-dom'

const WomensCollection = () => {
  const data = useOutletContext()

  const [categorySearch] = useSearchParams()
  const category = categorySearch.get('category')

  const womensProducts = data.slice(4, 8)

  return (
    <div className='px-5 md:px-10 py-10'>
      <div className='max-w-7xl mx-auto'>
        <div className='mb-8'>
          <p className='text-pink-600 font-semibold'>Collection</p>
          <h1 className='text-3xl md:text-5xl font-bold text-slate-900'>{category}</h1>
        </div>

        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6'>
          {womensProducts.map(product => (
            <Link to={`/Products/${product.id}`} key={product.id} className='bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl hover:-translate-y-1 transition duration-300'>
              <img src={product.download_url} alt={product.author} className='w-full h-72 object-cover' />

              <div className='p-4'>
                <h2 className='text-lg font-bold'>Women's Collection</h2>
                <p className='text-slate-500'>By {product.author}</p>
                <p className='text-pink-600 mt-3'>View Details →</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}

export default WomensCollection