import React from 'react'
import Leftcontent from './Leftcontent'
import RightContent from './RightContent'
import './Page1content.css'

const Page1content = (props) => {
  return (
    <div className='page1content'>
        <Leftcontent />
        <RightContent user = {props.user} />
    </div>
  )
}

export default Page1content