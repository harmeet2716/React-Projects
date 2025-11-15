import { useState } from "react";
import './App.css';

function App() {
  const [tasks, setTasks] = useState([]);
  const [input, setInput] = useState("");

  // Add new task
  const addTask = () => {
    if (input.trim() !== "") {
      const item = {
        text: input,
        completed: false,
        time: new Date().toLocaleString(), // add current date & time
      };
      setTasks([...tasks, item]);
      setInput("");
    }
  };

  // Delete a task
  const deleteTask = (index) => {
    const updatedTasks = tasks.filter((_, i) => i !== index);
    setTasks(updatedTasks);
  };

  // Toggle task completed
  const toggleCompleted = (index) => {
    const updatedTasks = tasks.map((task, i) => {
      if (i === index) {
        return { ...task, completed: !task.completed };
      }
      return task;
    });
    setTasks(updatedTasks);
  };

  // Clear all tasks
  const clearAll = () => setTasks([]);

  return (
    <div>
      <h1>To-Do App</h1>

      <input
        type="text"
        placeholder="Enter new Task"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={(e)=>{
          if(e.key==="Enter") addTask();
        }}
      />
      <button onClick={addTask}>Add</button>
      

      <ul>
        {tasks.map((task, index) => (
          <li key={index}>
            <span
            onClick={() => toggleCompleted(index)}
            className={task.completed ? "completed" : ""}
            >
                {task.text} <small>({task.time})</small>
                </span>
            <button onClick={() => deleteTask(index)} style={{ marginLeft: "10px" }}>Delete</button>
          </li>
        ))}
      </ul>
      <button onClick={clearAll} style={{ marginLeft: "10px" }}>Clear All</button>
    </div>
  );
}

export default App;
