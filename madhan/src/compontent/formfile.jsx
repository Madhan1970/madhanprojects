import React, { useState } from 'react'

export default function Formfile() {
    const[name,setname]=useState("");
    const[age,setage]=useState("");
    const handlesubmit=(e)=>{
        e.preventDefault();
        alert(`Name:${name} \n Age:${age}`);
    }

  return (
    <div>
        <form onSubmit={handlesubmit}>
            <label>Name:</label>
            <input type="text" value={name} onChange={(e)=>setname(e.target.value)} /> <br/><br/>
            <label>Age:</label>
            <input type="number"value={age} onChange={(e)=>setage(e.target.value)}/><br/><br/>
            <button type='submit'>Submit</button>
        </form>
    </div>
  )
}
