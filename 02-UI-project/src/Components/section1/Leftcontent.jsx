import React from 'react'
import './Leftcontent.css'
import { MoveUpRight } from 'lucide-react'

const Leftcontent = () => {
  return (
    <div className='leftcontent'>
        <div className='top'>
            <h3 className=' text-black leading-[1.2] text-4xl capitalize font-bold  '>prospective <br />
            <span className=' text-gray-950 rounded-full '>customer</span><br />
            segmentation</h3>
            <p className=' text-xl font-medium text-gray-600 '>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Alias sunt esse maxime voluptate ullam aliquid minima.</p>
        </div>
        <div className='text-[10rem]'>
            <MoveUpRight size={84} />
        </div>
    </div>
  )
}

export default Leftcontent