import React from 'react'
import { Bookmark } from 'lucide-react'

const Cards = (props) => {
  return (
    <div className="card">
              <div className="top"> 
                <div className='imageholder'>
                    <img src={props.logo} alt="" />
                </div>
                <button>Save <Bookmark size={14} color='black'  /> </button>
              </div>
              <div className="centre">
                <h3>{props.company} <span>{props.date}</span></h3>
                <h2>{props.post}</h2>
                <div className='tag'>
                  <h4>{props.tag1}</h4>
                  <h4>{props.tag2}</h4>
                </div>
              </div>
              <div className="bottom">
                  <div>
                    <h3>{props.pay}</h3>
                    <p>{props.location.city}, {props.location.country}</p>
                  </div>
                  <button>Apply Now</button>
                </div>
            </div>
)
}

export default Cards