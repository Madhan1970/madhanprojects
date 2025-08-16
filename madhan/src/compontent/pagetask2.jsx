import React, { useContext } from 'react';
import Pagetask1, { User } from './pagetask1';

function Pagetask2() {
  const [name] = useContext(User); 

  return (
    <div>
      <h1>name: {name}</h1>
      <Pagetask1/>
    </div>
  );
}

export default Pagetask2;
