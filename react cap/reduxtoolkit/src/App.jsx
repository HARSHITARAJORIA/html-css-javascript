import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { increment,decrement,reset } from './Slice'
const App = () => {
  let count=useSelector((state)=>{
    return state.myCounter.count
  })
  let dispatch=useDispatch()
  return (
    <div>
      <p>Counter: {count}</p>
      <button onClick={()=>{dispatch(increment())}}>inc</button>
      <button onClick={()=>{dispatch(decrement())}}>dec</button>
      <button onClick={()=>{dispatch(reset())}}>reset</button>
      
    </div>
  )
}

export default App
