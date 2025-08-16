import React, { useCallback, useEffect, useState } from 'react'

export default function Callback() {
    const[time,setTime]=useState(0);
    const[running,setRunning]=useState(false);
    useEffect(()=>{
        let interval;
        if(running){
            interval=setInterval(()=>{
                setTime(t=>{
                    if(t>=4){
                        clearInterval(interval);
                        setRunning(false);
                        return t;
                    }
                    return t+1;
                })
            },1000);
        }
        return ()=>clearInterval(interval)
    },[running])
    const startimer=useCallback(()=>{
        setRunning(true);
        setTime(0);
    },[]);

  return (
    <div>
        <h1>time:{time} seconds</h1>
        <button onClick={startimer} disabled={running}>
            {running?"running":"start"}
        </button>
    </div>
  )
}
