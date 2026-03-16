import { useState, useEffect } from "react";
import TaskInput from "./components/TaskInput";
import TaskList from "./components/TaskList";

function App() {

  const [task, setTask] = useState("");
  const [darkMode, setDarkMode] = useState(false);

  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem("tasks");
    return savedTasks ? JSON.parse(savedTasks) : [];
  });
useEffect(() => {
  document.body.className = darkMode ? "dark" : "light";
}, [darkMode]);
 
  function toggleDarkMode() {
    setDarkMode(prev => !prev);
  }

  function addTask() {
    if (task === "") return;

    setTasks([...tasks, { text: task, completed: false }]);
    setTask("");
  }

  function removeTask(index) {
    const newTasks = tasks.filter((_, i) => i !== index);
    setTasks(newTasks);
  }

  function toggleTask(index) {
    const updatedTasks = tasks.map((task, i) =>
      i === index ? { ...task, completed: !task.completed } : task
    );

    setTasks(updatedTasks);
  }

  function clearTasks() {
    setTasks([]);
  }

  return (
    <div className={`${darkMode ? "dark" : "light"} container`}>

      <div className="header">
        <h1>Todo App</h1>

        <button onClick={toggleDarkMode}>
          {darkMode ? "☀️ Modo Claro" : "🌙 Modo Escuro"}
        </button>
      </div>

      <TaskInput
        task={task}
        setTask={setTask}
        addTask={addTask}
      />

      <p>Total: {tasks.length} tarefas</p>

      <TaskList
        tasks={tasks}
        toggleTask={toggleTask}
        removeTask={removeTask}
      />

      {tasks.length > 0 && (
        <button className="clear-btn" onClick={clearTasks}>
          Limpar todas
        </button>
      )}

    </div>
  );
}

export default App;