import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { increment, decrement, incrementByAmount } from './redux/feature/counterslice'
import { useState } from 'react'

const App = () => {
  const dispatch = useDispatch()
  const counter = useSelector((state) => state.counter.value)
  const [num, setNum] = useState(5)
  return (
    <div>
      <h1>{counter}</h1>
      <button onClick={() => dispatch(increment())} >Increment</button>
      <button onClick={() => dispatch(decrement())} >Decrement</button>
      <input type="number" value={num} onChange={(e) => setNum(e.target.value)} />
      <button onClick={() => dispatch(incrementByAmount(num))} >Increment by {num}</button>
    </div>
  )
}

export default App