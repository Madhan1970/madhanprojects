import React, { useContext } from 'react';
import { User } from './usecontexttask';

export default function Usecontpg2() {
  const name = useContext(User);

  return (
    <div>
        <form action="">
            <input type="text" value={name} onChange={handleChange} id="box"/>      
        </form>
      <
    </div>
  );
}

