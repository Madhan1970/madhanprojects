// src/Method.js
import React from 'react';

function Method() {
  return (
    <div>
      <h2>This is the Method component</h2>
      let author = "mani";
      let manilogged = true
<h1 style={ {color:"blue",backgroundColor:"greenyellow"} }>Hello maamea</h1>
            <label htmlFor="user">username:</label>
      <input type="text"/>
      <p>{author}</p>
      {
        manilogged && <p>welcome to our page</p>
      }
    </div>
  );
}

export default Method;



