import React from 'react'

const Cards = (props) => {
  return (
    <div>
        <div className='card'>
        <div className='imageholder'>
        <img src={props.img} alt="" />
        </div>
        <h2>{props.name}</h2>
        <h4>{props.age} yrs old</h4>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Sunt.</p>
      </div>
    </div>
  )
}

export default Cards