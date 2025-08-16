import React, { useState, useEffect } from 'react';

export default function TimerComponent() {
  const [t, setT] = useState(0), [run, setRun] = useState(false);
  useEffect(() => {
    if (!run) return;
    const i = setInterval(() => setT(x => x >= 4 ? (clearInterval(i), setRun(false), x + 1) : x + 1), 1000);
    return () => clearInterval(i);
  }, [run]);
  return (
    <div>
      <h2>Time: {t}s</h2>
      <button onClick={() => (setT(0), setRun(true))} disabled={run}>
        {run ? "Running..." : "Start Timer"}
      </button>
    </div>
  );
}
