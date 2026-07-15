import { useCallback, useState } from 'react'
import './App.css'
import ChildComponent from './components/ChildComponent';

function App() {
 const [count, setCount] = useState(0);
 
 const handleClick = useCallback(() => {
  setCount(count+1);
 }, [count]);

 return(
  <div style={{paddingTop : "170px"}}>
    <div>Count : {count}</div>

    <button onClick={handleClick}>
      Increment
    </button>
    <br /> <br />
    <div>
      <ChildComponent 
        buttonName="Click me" 
        handleClick={handleClick}
      />

    </div>

  </div>
 );

}

export default App
