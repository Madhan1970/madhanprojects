import React, { useState, useEffect } from 'react';

export default function Useeffecttask() {
  const [time, setTime] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setTime((t) => t + 1);
    }, 1000);
    return () => clearInterval(timer);
  }, []); 
  return (
    <div>
      <h1>Time: {time}seconds</h1>
    </div>
  );
}

