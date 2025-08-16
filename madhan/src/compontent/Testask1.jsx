import React  from 'react'

export default function Fruittask1() {
  const friuts=["Apple","Orange","Mango"];
  return (
    <>
        <ul>
          {friuts.map((Friut,index)=>
            <li key={index}>
              {Friut}
            </li>
          )}
        </ul>
    </>
  )
}
