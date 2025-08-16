import React, {useEffect}from 'react'

export default function Hooks() {
    useEffect(()=>{
        alert("Hii world");
    },[])
  return (
    <div>
        <h1>Effect</h1>
    </div>
  )
}
