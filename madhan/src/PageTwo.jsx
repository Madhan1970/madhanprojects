import React, { useContext } from 'react';
import { UserContext } from './UserContext';

export default function PageTwo() {
  const { name } = useContext(UserContext);

  return (
    <div style={{ textAlign: 'center' }}>
      <h2>Page Two</h2>
      <p>Your name is: <strong>{name}</strong></p>
    </div>
  );
}
