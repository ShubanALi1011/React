import { useEffect, useState } from 'react'
import './App.css'
import Logger from './components/Logger';
import Timer from './components/Timer';

function App() {
    // const [count, setCount] = useState(0);
    // const [total, setTotal] = useState(1);

    // first -> side-effect function
    // second -> clean-up function 
    // third -> comma seprated dep list

    // Variation : 01
    // Run on every render
    // useEffect(() => {
    //     alert("I will run on each render");
    // });

    // Variation : 02
    // that runs on only first render
    // useEffect(() => {
    //   alert("I will run on only first render");
    // }, [])

    // variation : 03
    // useEffect(() => {
    //     alert("I will run every time when count updates")
    // }, [count])
    
    // variation : 04
    // Multiple dependencies
    // useEffect(() => {
    //     alert("Count or Total updated.")
    // }, [count, total])
    
    // variation : 05
    // is bar lets add a clean up fun

    // useEffect(() => {
    //   alert("count is updated.")
    
    //   return () => {
    //     alert("count is un-mounted from ui.")
    //   }
    // }, [count]) 
    
    
    // const updateCount = () => {
    //     setCount(count + 1);
    // }

    // const udateTotal = () => {
    //     setTotal(total+1);
    // }

    return (
        <div>
            <Logger />
            {/* <Timer /> */}


            {/* <button onClick={updateCount}>Update Count</button>
            <br />
            <h3>
                Count is : <span style={{ color: 'red' }}>{count}</span>
            </h3>

            <button onClick={udateTotal}>Update Total</button>
            <br />
            <h3>
                Total is : <span style={{ color: 'red' }}>{total}</span>
            </h3> */}

        </div>
    );
}

export default App;