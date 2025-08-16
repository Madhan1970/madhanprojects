import React, { useState, useEffect } from 'react'

function Task() {
    const[dark,setDark]=useState(false);

    const toggle = () => setDark(!dark);

    useEffect(() => {
    document.body.style.backgroundColor = dark ? 'black' : 'white';
  }, [dark]);

    const style={
        backgroundcolor:dark ? 'black':'white',
        color:dark ? 'white':'black',
        minheight:'100vh',
        textAlign:'center',
        padding:'20px',
        marginTop:'200px'
    }
    const togglebtn={
        border:'none',
        borderRadius:'3px',
        justifyContent:'center',
        height:'30px',
        cursor:'pointer',
        backgroundcolor:dark ? 'white':'black',
        color: dark?'black':'gray'
    }
  return (
    <div style={style}>
        <h1>{dark?'Darkmode':'Lightmode'} Enabled</h1>
        <button onClick={toggle} style={togglebtn}> Switch to {dark ?'Light':'Dark'} Mode </button>
    </div>
  )
}

export default Task;