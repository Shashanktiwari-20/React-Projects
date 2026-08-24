import React from 'react'
import Cards from './components/cards'

const App = () => {
  return (
    <div className='parent'>
      <Cards name = "shashank" age ={23} img = "https://plus.unsplash.com/premium_photo-1747851576159-8d483776648d?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"/>
      <Cards name = "saakshi" age ={21} img = "https://images.unsplash.com/photo-1762743412345-a31d94cd5a88?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"/>
    </div>
  )
}

export default App