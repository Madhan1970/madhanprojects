import React, { useState, useEffect, useRef, useCallback, useContext, createContext } from 'react';

// Create context to share todos and count
const TodoContext = createContext();

export default function TodoApp() {
  const [todos, setTodos] = useState(() => {
    // Load from localStorage on init
    const saved = localStorage.getItem('todos');
    return saved ? JSON.parse(saved) : [];
  });
  const [count, setCount] = useState(todos.length);
  const inputRef = useRef(null);

  // Save todos to localStorage whenever todos change
  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
    setCount(todos.length);
  }, [todos]);

  // Memoized addTodo function
  const addTodo = useCallback((text) => {
    if (text.trim() !== '') {
      setTodos(prev => [...prev, text]);
    }
  }, []);

  // Inline CSS
  const appStyle = {
    maxWidth: '400px',
    margin: '30px auto',
    padding: '20px',
    border: '2px solid #444',
    borderRadius: '10px',
    fontFamily: 'Arial',
    textAlign: 'center'
  };

  return (
    <TodoContext.Provider value={{ todos, count, addTodo, inputRef }}>
      <div style={appStyle}>
        <h2>📝 Todo App with Hooks</h2>
        <AddTodo />
        <TodoList />
        <TodoCount />
      </div>
    </TodoContext.Provider>
  );
}

function AddTodo() {
  const { addTodo, inputRef } = useContext(TodoContext);
  const [text, setText] = useState('');

  const handleAdd = () => {
    addTodo(text);
    setText('');
    inputRef.current.focus(); // focus input after adding
  };

  const inputStyle = {
    padding: '8px',
    width: '70%',
    fontSize: '16px'
  };
  const buttonStyle = {
    padding: '8px',
    marginLeft: '5px',
    fontSize: '16px',
    cursor: 'pointer'
  };

  return (
    <div style={{ marginBottom: '15px' }}>
      <input
        ref={inputRef}
        style={inputStyle}
        type="text"
        value={text}
        onChange={e => setText(e.target.value)}
        placeholder="Enter todo..."
      />
      <button onClick={handleAdd} style={buttonStyle}>Add</button>
    </div>
  );
}

function TodoList() {
  const { todos } = useContext(TodoContext);
  const listStyle = {
    listStyle: 'none',
    padding: 0,
    textAlign: 'left'
  };
  const itemStyle = {
    padding: '5px 0',
    borderBottom: '1px solid #ccc'
  };

  return (
    <ul style={listStyle}>
      {todos.map((todo, idx) => (
        <li key={idx} style={itemStyle}>{todo}</li>
      ))}
    </ul>
  );
}

function TodoCount() {
  const { count } = useContext(TodoContext);
  const countStyle = {
    marginTop: '10px',
    fontSize: '16px',
    color: '#555'
  };
  return (
    <div style={countStyle}>Total Todos: {count}</div>
  );
}
