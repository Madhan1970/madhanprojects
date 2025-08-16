import React, { useState } from 'react';
import { User } from './usecontexttask'; 
import Usecontpg2 from './usecontpg2';

export default function Usecontext() {
  const [name] = useState('mani');
  
  return (
    <div>
      <User.Provider value={name}>
        <Usecontpg2 />
        <button onClick={name}>Click Me!!!</button>
      </User.Provider>
    </div>
  );
}


