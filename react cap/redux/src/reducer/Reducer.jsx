let initialState={
    count:0
}

function Reducer(state=initialState,action){
    switch(action.type){
        case "Increment":
            return {count:state.count+1}
        case "Decrement": 
        return state.count> 0 ? {count:state.count-1} :  state
        case "Reset":
             return {count:0}
        default:
            return state
    }
}

export default Reducer