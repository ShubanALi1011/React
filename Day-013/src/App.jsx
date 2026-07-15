import { useState, useEffect, useRef } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0);
  const [time, setTime] = useState(0);

  let val = useRef(0);
  let btnRef = useRef(null);
  let intervalRef = useRef(null);

  const handleClick = () => {
    val.current = val.current + 1;
    console.log("Value of Val:", val.current);
    setCount(prev => prev + 1);
  }

  const changeColor = () => {
    btnRef.current.style.backgroundColor = "red";
    btnRef.current.style.color = "white";
  }

  const startTimer = () => {
    if (intervalRef.current !== null) return; // prevent multiple intervals

    intervalRef.current = setInterval(() => {
      setTime(prev => prev + 1);
    }, 1000);
  }

  const stopTimer = () => {
    clearInterval(intervalRef.current);
    intervalRef.current = null;
  }

  const resetTimer = () => {
    stopTimer();
    setTime(0);
  }

  useEffect(() => {
    console.log("mein phr se render ho gya hu.");
  });

  return (
    <div className="container">

      {/* Counter Section */}
      <div className="card">
        <button ref={btnRef} onClick={handleClick} className="btn">
          Increment
        </button>

        <div className="text">
          Count : {count}
        </div>

        <button onClick={changeColor} className="btn secondary">
          Change Color
        </button>
      </div>

      {/* Stopwatch Section */}
      <div className="card">
        <h1>Stopwatch : {time} seconds</h1>

        <div className="btn-group">
          <button onClick={startTimer} className="btn">
            Start
          </button>

          <button onClick={stopTimer} className="btn stop">
            Stop
          </button>

          <button onClick={resetTimer} className="btn reset">
            Reset
          </button>
        </div>
      </div>

    </div>
  )
}

export default App;