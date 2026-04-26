import { useState } from 'react';

const TodoList = () => {
  const [tasks, setTasks] = useState([]);
  const [inputValue, setInputValue] = useState('');

  const handleAdd = () => {
    if (inputValue.trim() !== '') {
      const newTask = { id: Date.now(), text: inputValue, completed: false };
      setTasks([...tasks, newTask]);
      setInputValue('');
    }
  };

  const handleDelete = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  const handleToggle = (id) => {
    setTasks(tasks.map(task => task.id === id ? { ...task, completed: !task.completed } : task));
  };

  const pendingCount = tasks.filter(task => !task.completed).length;

  return (
    <div className="formulario-container">
      <h2>Ejercicio 2: Lista de Tareas</h2>
      <div style={{ display: 'flex', gap: '10px', marginBottom: '15px' }}>
        <input type="text" value={inputValue} onChange={(e) => setInputValue(e.target.value)} placeholder="Nueva tarea" style={{ marginBottom: '0' }} />
        <button onClick={handleAdd}>Agregar</button>
      </div>
      
      <p style={{ textAlign: 'left', marginBottom: '15px' }}>Tareas pendientes: <strong>{pendingCount}</strong></p>
      
      <ul style={{ listStyle: 'none', padding: 0, textAlign: 'left' }}>
        {tasks.map(task => (
          <li key={task.id} style={{ display: 'flex', alignItems: 'center', marginBottom: '10px', background: 'var(--bg)', padding: '10px', borderRadius: '5px', border: '1px solid var(--border)' }}>
            <span 
              onClick={() => handleToggle(task.id)} 
              style={{ 
                textDecoration: task.completed ? 'line-through' : 'none', 
                cursor: 'pointer', 
                flexGrow: 1,
                color: task.completed ? 'var(--text)' : 'var(--text-h)'
              }}
            >
              {task.text}
            </span>
            <button onClick={() => handleDelete(task.id)} style={{ background: '#dc2626', padding: '5px 10px' }}>X</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default TodoList;