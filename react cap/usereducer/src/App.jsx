import React, { useReducer } from 'react'

function reducer(state,action){
  switch(action.type){
    case "Increment":return state+1
    case "Decrement":return state-1
    case "Reset":return 0

  }
}

const App = () => {
  let initialState=0;
  let [state,dispatch]=useReducer(reducer,initialState);
  return (
    <div style={{margin:"50px auto", border:"2px solid black", borderRadius:"8px", height:"200px",width:"300px",textAlign:"center",backgroundColor:"#eee"}}>
      <h1>Count {state}</h1>
      <div>
      <button onClick={()=>{dispatch({type:"Increment"})}} style={{padding:"5px",backgroundColor:"darkgreen",color:"white",borderRadius:"5px",marginRight:"10px"}}>Increment</button>
      <button onClick={()=>{dispatch({type:"Decrement"})}} style={{padding:"5px",backgroundColor:"darkred",color:"white",borderRadius:"5px",marginRight:"10px"}}>Decrement</button>
      <button onClick={()=>{dispatch({type:"Reset"})}} style={{padding:"5px",backgroundColor:"darkblue",color:"white",borderRadius:"5px",marginRight:"10px"}}>Reset</button>
      </div>
    </div>
  )
}

export default App
