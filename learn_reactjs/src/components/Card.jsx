import React from 'react'

export const Card = () => {

    const user = ["shashank","shivansh"];
  return (
    <div className='user-card'>
        {user.map((Element)=> (
            <>
          <h1>hii,{Element}</h1>
            <p>whats up</p>
            <p>how oyu dpoing</p>
            </>
        ))}
    </div>
  )
}
