import React, { useState } from 'react'
import './Counter.css'
const Counter = () => {
  const [count, setCount] = useState(0)
  return (
    <div className='counter-container'>
      <p>You clicked {count} times.</p>
      <div className="buttons">
        <button id="click-button" onClick={()=> setCount(count+1)}>Click Me !</button>
        <button id="reset-button" onClick={()=> setCount(0)}>Reset</button>
      </div>
    </div>
  )
}

export default Counter
