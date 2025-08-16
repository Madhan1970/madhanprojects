// src/Method.js
import React from 'react';
// import styled from 'styled-components';

// const button = styled.button
// `
// width:150px;
// height:50px;
// background-colour:blue;
// color: red;
// `;
function Method() {
  return (
    <div>
  <table>
  <tr>
    <th>Name</th>
    <th>Roll No</th>
    <th> Subject</th>
    <th>DOB</th>
  </tr>
  <tr>
    <td>ajay</td>
    <td>20203945</td>
    <td>Maths</td>
    <td>20/04/2002</td>
  </tr>
  <tr>
    <td>tamil</td>
    <td>20203040</td>
    <td>english</td>
    <td>30/07/2003</td>
  </tr>
</table>
<form>
  <input type="text" id='username' placeholder='Enter your Name'/><br/>
  <input type="number" id='age' placeholder='Enter your age'/><br/>
  <input type="text" id='dob' placeholder='Enter your DOB'/>
</form>
      
      <button onClick={form}>click me!</button>
    </div>
  
  );
}

export default Method;
