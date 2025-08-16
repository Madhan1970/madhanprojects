import React, { useState } from 'react'

 function Task() {
    const[state,setstate]=useState(0)
    
  return (
    <div>
        <h1>count:{state}</h1>
       <button onClick={()=>setstate(state+1)}>Increment</button>
       <button onClick={()=>setstate(state-1)}>Decrement</button>
    </div>
  );
}
export default Task;
