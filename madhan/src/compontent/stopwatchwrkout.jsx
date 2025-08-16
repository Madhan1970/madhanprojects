import React, { useState, useEffect, useRef } from 'react';

export default function Stopwatch() {
  const [time, setTime] = useState(0);           // elapsed time in ms
  const [isRunning, setIsRunning] = useState(false);
  const [laps, setLaps] = useState([]);
  const timerRef = useRef(null);                 // store setInterval ID

  useEffect(() => {
    if (isRunning) {
      // Start interval
      timerRef.current = setInterval(() => {
        setTime(prevTime => prevTime + 10); // increase every 10 ms
      }, 10);
    } else if (!isRunning && timerRef.current) {
      // Pause interval
      clearInterval(timerRef.current);
      timerRef.current = null;
    }

    // Cleanup interval on unmount
    return () => clearInterval(timerRef.current);
  }, [isRunning]);

  const startPauseHandler = () => {
    setIsRunning(prev => !prev);
  };

  const resetHandler = () => {
    setTime(0);
    setLaps([]);
    setIsRunning(false);
    clearInterval(timerRef.current);
    timerRef.current = null;
  };

  const lapHandler = () => {
    if (isRunning) {
      setLaps(prev => [...prev, time]);
    }
  };

  // format time as mm:ss.ms
  const formatTime = (t) => {
    const minutes = Math.floor(t / 60000);
    const seconds = Math.floor((t % 60000) / 1000);
    const milliseconds = Math.floor((t % 1000) / 10);
    return (
      String(minutes).padStart(2, '0') + ':' +
      String(seconds).padStart(2, '0') + '.' +
      String(milliseconds).padStart(2, '0')
    );
  };

  return (
    <div style={{ textAlign: 'center', fontFamily: 'Arial' }}>
      <h1>⏱ Stopwatch</h1>
      <h2>{formatTime(time)}</h2>
      <button onClick={startPauseHandler}>
        {isRunning ? 'Pause' : 'Start'}
      </button>
      <button onClick={resetHandler} disabled={time === 0}>
        Reset
      </button>
      <button onClick={lapHandler} disabled={!isRunning}>
        Lap
      </button>

      <h3>Laps</h3>
      <ul>
        {laps.map((lap, index) => (
          <li key={index}>Lap {index + 1}: {formatTime(lap)}</li>
        ))}
      </ul>
    </div>
  );
}
