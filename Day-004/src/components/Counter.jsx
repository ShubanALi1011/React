import React, { useState } from 'react'
import Button from './Button'
import './Counter.css'

const Counter = () => {
  const [count, setCount] = useState(0)

  const increase = () => {
    setCount(count + 1)
  }

  const reset = () => {
    setCount(0)
  }

  return (
    <div className='counter-container'>
      <p>You clicked {count} times.</p>

      <div className="buttons">
        <Button id="inc-button" text="Increase" onClick={increase} />
        <Button id="reset-button" text="Reset" onClick={reset} />
      </div>
    </div>
  )
}

export default Counter