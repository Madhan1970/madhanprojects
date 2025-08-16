import React, { useState } from 'react'

export default function Eventwrkout() {
    const[name,setname]=useState();
    const handlesubmit = (event)=>(
        alert("form submitted")
    )
  return (
    <div>
        <form action="" onSubmit={"handlesubmit"}></form>
        <input type="text" value={name} onChange={(e)=>setname(e.target.value)}/>
    </div>
  )
};
