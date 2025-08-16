import React, { useState, useEffect } from 'react';
import './App.css';

function Button() {
  const [darkmode, setDarkmode] = useState(false);

  useEffect(() => {
    const savedMode = localStorage.getItem('darkmode');
    if (savedMode === 'true') {
      setDarkmode(true);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('darkmode', darkmode);
  }, [darkmode]);

  const toggleMode = () => {
    setDarkmode(!darkmode);
  };

  return (
    <div className={darkmode ? 'appdark' : 'applight'}>
      <button onClick={toggleMode} className="toggle-btn">
        Click Me to see a magic!!!
      </button>
      <h1>light mode</h1>
    </div>
  );
}

export default Button;
