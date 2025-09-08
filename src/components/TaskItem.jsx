import { useEffect, useState } from "react";

export default function TaskItem({ task, onDelete, onEdit }) {
  const [time, setTime] = useState(task.timer || 0);

  useEffect(() => {
    const interval = setInterval(() => {
      setTime((t) => t + 1);
    }, 1000);

    return () => clearInterval(interval); // cleanup
  }, []);

  return (
    <div className="flex justify-between items-center p-2 border rounded my-1">
      <div>
        <span className="font-medium">{task.text}</span>
        <p className="text-sm text-gray-500">⏱ {time}s</p>
      </div>
      <div className="flex gap-2">
        <button
          onClick={() => onEdit(task.id)}
          className="px-2 py-1 bg-yellow-400 rounded"
        >
          Edit
        </button>
        <button
          onClick={() => onDelete(task.id)}
          className="px-2 py-1 bg-red-500 text-white rounded"
        >
          Delete
        </button>
      </div>
    </div>
  );
}
