import React from 'react'

export default function Fruittask() {
    const fruits=["Apple","Orange","Bannana"];
  return (
    <div>
        <ul>
            {fruits.map((fruit,index)=>
            <li key={index}>
                {fruit}
            </li>
            )}
        </ul>
    </div>
  )
}
