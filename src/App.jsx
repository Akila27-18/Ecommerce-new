import { useState } from "react";
import { ThemeProvider, useTheme } from "./context/ThemeContext";
import { useLocalStorage } from "./hooks/useLocalStorage";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";

function MainApp() {
  const [tasks, setTasks] = useLocalStorage("tasks", []);
  const { toggleTheme } = useTheme();
  const [editingId, setEditingId] = useState(null);

  const handleAdd = (task) => setTasks([...tasks, task]);

  const handleDelete = (id) => setTasks(tasks.filter((t) => t.id !== id));

  const handleEdit = (id) => {
    const newText = prompt("Edit your task:");
    if (!newText) return;
    setTasks(tasks.map((t) => (t.id === id ? { ...t, text: newText } : t)));
  };

  return (
    <div className="max-w-lg mx-auto p-4">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">Task Manager</h1>
        <button
          onClick={toggleTheme}
          className="px-3 py-1 bg-gray-600 text-white rounded"
        >
          Toggle Theme
        </button>
      </div>

      <TaskForm onAdd={handleAdd} />
      <TaskList tasks={tasks} onDelete={handleDelete} onEdit={handleEdit} />
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <MainApp />
    </ThemeProvider>
  );
}
