import React, { useState } from 'react'

export default function Alert() {
    const[name,setName]=useState('');
    const handlesubmit=(e)=>{
        e.preventDefault();
    alert(`Submitted name:${name}`);
    console.log('submitted Name is',name);
    };
    
  return (
    <div>
        <form onSubmit={handlesubmit}>
            <label>Name:</label>
            <input type="text" value={name} onChange={(e)=>setName(e.target.value)}/>
            <button type='submit' >click</button>
        </form>
    </div>
  )
}
