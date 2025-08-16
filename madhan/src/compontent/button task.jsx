import React, { useState } from 'react'

export default function Button() {
    const [hovered,setHover]=useState();
  return (
    <div>
        <button onDoubleClick={()=>alert("button is clicked")}
            onMouseEnter={()=>setHover(true)}
            onMouseLeave={()=>setHover(false)}>
                Click me!!!!
        </button>
        {hovered && <p>welcome boy</p> }
    </div>
  )
}
