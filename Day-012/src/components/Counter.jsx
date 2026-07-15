import { useSelector, useDispatch } from 'react-redux'
import { increment, decrement } from '../features/counter/counterSlice'
import './Counter.css'

function Counter() {
  const count = useSelector((state) => state.counter.value)
  const dispatch = useDispatch()

  return (
    <div className="counter-container">
      <div className="counter-box">

        <h2 className="counter-title">Redux Toolkit Counter</h2>

        <h1 className="count">{count}</h1>

        <div className="btn-group">
          <button
            className="increment"
            onClick={() => dispatch(increment())}
          >
            + Increment
          </button>

          <button
            className="decrement"
            onClick={() => dispatch(decrement())}
          >
            - Decrement
          </button>
        </div>

      </div>
    </div>
  )
}

export default Counter