import React from 'react'
import { RiArrowRightLine } from '@remixicon/react'
import './RightCardContent.css'

const RightCardContent = (props) => {
  return (
    <div className='right-card-content'>
      
      <div className='card-number'>
        {props.id + 1}
      </div>

      <div className='card-bottom-content'>
        
        <p>
          Lorem ipsum dolor sit, amet consectetur adipisicing elit.
          Iure accusamus cupiditate voluptatibus mollitia alias tempora.
        </p>

        <div className='card-buttons'>
          
          <button
            style={{ backgroundColor: props.color }}
            className='card-tag'
          >
            {props.tag}
          </button>

          <button
            style={{ backgroundColor: props.color }}
            className='card-arrow'
          >
            <RiArrowRightLine />
          </button>

        </div>

      </div>

    </div>
  )
}

export default RightCardContent