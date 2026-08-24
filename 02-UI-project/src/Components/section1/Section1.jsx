import React from 'react'
import Navbar from './Navbar'
import Page1content from './Page1content'
import'./Section1.css'

const Section1 = (props) => {
  return (
    <section className='section1'>
      <Navbar />
      <Page1content user={props.user} />
    </section>
  )
}

export default Section1