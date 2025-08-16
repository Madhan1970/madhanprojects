import React, { useState, useEffect, useMemo } from 'react';

export default function TypingGame() {
  const texts = [
    "React makes it painless to create interactive UIs.",
    "Hooks let you use state and other React features.",
    "Learn once write anywhere.",
    "Declarative views make your code more predictable."
  ];
  const randomText = useMemo(() => texts[Math.floor(Math.random() * texts.length)], []);

  const [input, setInput] = useState('');
  const [startTime, setStartTime] = useState(null);
  const [endTime, setEndTime] = useState(null);

  useEffect(() => {
    if (input.length === 1 && startTime === null) {
      setStartTime(Date.now());
    }
    if (input === randomText) {
      setEndTime(Date.now());
    }
  }, [input, randomText, startTime]);

  const timeTaken = endTime && startTime ? ((endTime - startTime) / 1000).toFixed(2) : null;
  const wpm = timeTaken ? ((randomText.split(' ').length / timeTaken) * 60).toFixed(2) : null;

  const containerStyle = {
    fontFamily: 'Arial, sans-serif',
    maxWidth: '800px',
    margin: '20px auto',
    padding: '20px',
    border: '2px solid #333',
    borderRadius: '10px',
    textAlign: 'center'
  };

  const inputStyle = {
    width: '100vh',
    padding: '10px',
    fontSize: '16px',
    marginTop: '10px'
  };

  const textStyle = {
    fontSize: '18px',
    marginBottom: '10px'
  };

  const resultStyle = {
    marginTop: '15px',
    fontSize: '16px',
    color: 'green'
  };

  return (
    <div style={containerStyle}>
      <h2>⚡ Typing Speed Test ⚡</h2>
      <p style={textStyle}>{randomText}</p>
      <input
        type="text"
        value={input}
        onChange={e => setInput(e.target.value)}
        placeholder="Start typing here..."
        style={inputStyle}
      />
      {timeTaken && (
        <div style={resultStyle}>
          <p>✅ Time taken: {timeTaken} seconds</p>
          <p>✏️ Words per minute: {wpm}</p>
        </div>
      )}
    </div>
  );
}
