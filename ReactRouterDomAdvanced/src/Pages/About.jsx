import React from 'react'

const About = () => {
  return (
    <div className='min-h-[65vh] px-5 md:px-10 py-10'>
      <div className='max-w-5xl mx-auto bg-white rounded-2xl shadow-lg p-6 md:p-10'>
        <h1 className='text-3xl md:text-5xl font-bold text-slate-900 mb-6'>About Flying Machine</h1>

        <p className='text-slate-600 text-lg leading-relaxed mb-5'>
          Flying Machine is a practice project built to explore important React Router DOM concepts.
        </p>

        <p className='text-slate-600 text-lg leading-relaxed'>
          This application demonstrates navigation, nested routes, dynamic routing, query parameters, programmatic navigation and API data rendering using React.
        </p>
      </div>
    </div>
  )
}

export default About