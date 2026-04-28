import React, { useRef } from 'react'

const UseRefCounter = () => {
    let countRef=useRef(0)
    let [statecount,setStateCount]=useState(0)
    function handleState(){
        setStateCount(statecount+1)
    }
    function handleRef(){
        countRef.current++;
        console.log(countRef.current);
        
    }
  return (
    <div>
        <p>CountRef Value: <b>{countRef.currect}</b></p>
        <p>State Count Value: <b>{statecount}</b></p>

        <br />
        <br />
        <button onClick={handleState}>State Button</button>
        <button onClick={handleRef}>Ref button</button>
    </div>
  )
}

export default useRefCounter