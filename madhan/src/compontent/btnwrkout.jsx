import React, { useEffect, useState } from 'react';
import './App.css';

function Buttonwrkout() {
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
        click me
      </button>
      <h1>{darkmode ? 'Dark Mode' : 'Light Mode'}</h1>
    </div>
  );
}

export default Buttonwrkout;
