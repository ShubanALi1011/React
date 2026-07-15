import React from 'react'
import { useState, useEffect } from 'react'

const Logger = () => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    alert(`Component rendered or count changes: ${count}`)
  });

  return (
    <div>
      <h1>Count : {count}</h1>
      <button onClick={() => setCount(count + 1)}>
        Increment
      </button>
    </div>
  );
}

export default Logger;