import React from 'react'
import {useDispatch,useSelector} from 'react-redux'
const App = () => {

  // useDispatch is a hook use to send the action objecs
  // use selecor is a hook use to get the daa or read he data from the store so it will accepts the call backfuntion. this call backfuntion accept one parameter . this parameter is nothing but store automaticaly it comes from redux store
  let dispatch=useDispatch()
  let count=useSelector((state)=>{
    return state.count;
  })
  return (
    <div>
      <h1>Count: {count}</h1>
      <button onClick={()=>{dispatch({type:"Increment"})}}> inc</button>
      <button onClick={()=>{dispatch({type:"Decrement"})}}>dec</button>
      <button onClick={()=>{dispatch({type:"Reset"})}}>reset</button>
      
    </div>
  )
}

export default App

