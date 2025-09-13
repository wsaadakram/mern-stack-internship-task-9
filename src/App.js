import React, { useState } from 'react';
import './App.css';

function App() {
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState('');
  const [error, setError] = useState('');

  const handleInputChange = (e) => {
    setNewTask(e.target.value);
    // Clear error when user starts typing
    if (error) {
      setError('');
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Validation: Check if input is empty
    if (newTask.trim() === '') {
      setError('Please enter a task.');
      return; // Prevent form submission
    }

    // If validation passes, add the task
    const task = {
      id: Date.now(),
      text: newTask.trim(),
      completed: false
    };

    setTasks([...tasks, task]);
    setNewTask('');
    setError(''); // Clear any previous errors
  };

  const toggleTask = (id) => {
    setTasks(tasks.map(task => 
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  return (
    <div className="app">
      <div className="container">
        <h1>Task Management</h1>
        
        <form onSubmit={handleSubmit} className="task-form">
          <div className="input-group">
            <input
              type="text"
              value={newTask}
              onChange={handleInputChange}
              placeholder="Enter a new task..."
              className="task-input"
            />
            <button type="submit" className="add-button">
              Add Task
            </button>
          </div>
          
          {/* Error message display - only show if error exists */}
          {error && (
            <p className="error-message">{error}</p>
          )}
        </form>

        <div className="tasks-container">
          <h2>Tasks ({tasks.length})</h2>
          {tasks.length === 0 ? (
            <p className="no-tasks">No tasks yet. Add one above!</p>
          ) : (
            <ul className="task-list">
              {tasks.map(task => (
                <li key={task.id} className={`task-item ${task.completed ? 'completed' : ''}`}>
                  <span 
                    className="task-text"
                    onClick={() => toggleTask(task.id)}
                    title={task.completed ? 'Mark as incomplete' : 'Mark as complete'}
                  >
                    {task.text}
                  </span>
                  <button 
                    onClick={() => deleteTask(task.id)}
                    className="delete-button"
                    title="Delete task"
                  >
                    🗑️ Delete
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
