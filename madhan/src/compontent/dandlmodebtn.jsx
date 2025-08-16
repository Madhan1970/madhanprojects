
// import './App.css'; 

import React, { useState } from 'react';

function Btn() {
  const [isDarkMode, setIsDarkMode] = useState(false);

  const toggleTheme = () => {
    setIsDarkMode(prevMode => !prevMode);
  };

  
  const themeStyles = {
    backgroundColor: isDarkMode ? '#121212' : '#ffffff',
    color: isDarkMode ? '#ffffff' : '#000000',
    minHeight: '100vh',
    content:'center',
    padding: '2rem',
    transition: 'all 0.3s ease'
  };

  const buttonStyles = {
    padding: '10px 20px',
    marginTop: '10px',
    border: 'none',
    content:'center',
    backgroundColor: isDarkMode ? '#ffffff' : '#121212',
    color: isDarkMode ? '#121212' : '#ffffff',
    cursor: 'pointer',
    fontSize: '16px',
    borderRadius: '5px'
  };

  return (
    <div style={themeStyles}>
      <h1>{isDarkMode ? 'Dark Mode' : 'Light Mode'} Enabled</h1>
      <button onClick={toggleTheme} style={buttonStyles}>
        Switch to {isDarkMode ? 'Light' : 'Dark'} Mode
      </button>
    </div>
  );
}

export default Btn;
