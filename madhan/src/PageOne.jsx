import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { UserContext } from './UserContext';

export default function PageOne() {
  const [inputName, setInputName] = useState('');
  const { setName } = useContext(UserContext);
  const navigate = useNavigate();

  const handleClick = () => {
    setName(inputName);   // save the name in context
    navigate('/page2');   // go to second page
  };

  return (
    <div style={{ textAlign: 'center' }}>
      <h2>Page One</h2>
      <input 
        type="text" 
        placeholder="Type your name" 
        value={inputName}
        onChange={(e) => setInputName(e.target.value)}
      /><br/><br/>
      <button onClick={handleClick}>Go to Page Two</button>
    </div>
  );
}
