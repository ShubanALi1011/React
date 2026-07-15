import { useState, useMemo } from "react";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);
  const [input, setInput] = useState(0);

  const handleCounter = () => {
    setCount(count + 1);
  };

  const expensiveTask = (num) => {
    console.log("Inside Expensive Task...");

    let result = 0;

    for (let i = 0; i < 500000000; i++) {
      result += i;
    }

    return Number(num) * 2;
  };

  const doubleValue = useMemo(() => {
    return expensiveTask(input);
  }, [input]);

  console.log("Component Rendered");

  return (
    <div id="app-container">
      <div className="card">
        <h1 className="title">useMemo Hook</h1>

        <button
          id="increment-btn"
          onClick={handleCounter}
        >
          Increment Count
        </button>

        <p className="count-text">
          Count: <span>{count}</span>
        </p>

        <input
          id="number-input"
          type="number"
          placeholder="Enter a number"
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />

        <p className="result-text">
          Double Value: <span>{doubleValue}</span>
        </p>
      </div>
    </div>
  );
}

export default App;