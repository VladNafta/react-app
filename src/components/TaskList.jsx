import Task from "./Task";

const TaskList = ({
  tasks,
  onDeleteTask,
  onToggleTaskComplete,
  onEditTask,
}) => {
  return (
    <div className="task-list">
      {tasks.map((task) => (
        <Task
          key={task.id}
          task={task}
          onDelete={onDeleteTask}
          onToggleComplete={onToggleTaskComplete}
          onEdit={onEditTask}
        />
      ))}
    </div>
  );
};

export default TaskList;
