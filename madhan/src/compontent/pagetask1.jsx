import React, { createContext, useState } from 'react';
import Pagetask2 from './pagetask2';


export const User = createContext();

function Pagetask1() {
  const nameState = useState('Madhan');

  return (
    <div>
      <User.Provider value={nameState}>
        <Pagetask2 />
      </User.Provider>
    </div>
  );
}

export default Pagetask1;
