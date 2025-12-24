import React, { useState } from 'react'

function Counter() {
    const[count,Setcount]=useState(0)
    const incre=()=>{
        Setcount(count+1)
    }
    const decre=()=>{
        Setcount(count-1)
    }
    const reset=()=>{
        Setcount(0)
    }
  return (
    <div style={{border:"20px",padding:"20px",color:'blue'}}>
      <h1>Counter-App</h1>
      <div style={{color:"red"}}>{count}</div>
      <button onClick={incre} style={{backgroundColor:"black",color:"white"}}>Increment</button>
      <button onClick={decre} style={{backgroundColor:"black",color:"white"}}>Decrement</button>
      <button onClick={reset} style={{backgroundColor:"black",color:"white"}}>Reset</button>
    </div>
  )
}

export default Counter
