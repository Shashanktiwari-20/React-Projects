import React from 'react'
import RightCard from './RightCard'
import './RightContent.css'

const RightContent = (props) => {
  return (
    <div className='right-content'>
      {props.user.map((elem, idx) => {
        return (
          <RightCard
            key={idx}
            id={idx}
            color={elem.color}
            img={elem.img}
            tag={elem.tag}
          />
        )
      })}
    </div>
  )
}

export default RightContent