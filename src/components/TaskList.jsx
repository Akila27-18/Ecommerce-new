import TaskItem from "./TaskItem";

export default function TaskList({ tasks, onDelete, onEdit }) {
  if (tasks.length === 0) {
    return <p className="text-gray-500">No tasks yet. Add one!</p>;
  }

  return (
    <div>
      {tasks.map((task) => (
        <TaskItem key={task.id} task={task} onDelete={onDelete} onEdit={onEdit} />
      ))}
    </div>
  );
}
