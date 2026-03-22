import { useState } from "react";
import { Button, Form } from "react-bootstrap";
import "./Task.css";

const Task = ({ task, onDelete, onToggleComplete, onEdit }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [value, setValue] = useState(task.name);

  const handleSave = () => {
    const trimmed = value.trim();
    if (!trimmed) return;
    onEdit(task.id, trimmed);
    setIsEditing(false);
  };

  return (
    <div className={`task ${task.completed ? "completed" : ""}`}>
      <Form.Check
        type="checkbox"
        checked={task.completed}
        onChange={() => onToggleComplete(task.id)}
      />

      {isEditing ? (
        <input
          className="task-edit-input"
          value={value}
          onChange={(e) => setValue(e.target.value)}
        />
      ) : (
        <span className="task-name">{task.name}</span>
      )}

      {isEditing ? (
        <>
          <Button
            variant="success"
            size="sm"
            onClick={handleSave}
            className="ml-1"
          >
            Save
          </Button>
          <Button
            variant="secondary"
            size="sm"
            onClick={() => {
              setIsEditing(false);
              setValue(task.name);
            }}
            className="ml-1"
          >
            Cancel
          </Button>
        </>
      ) : (
        <>
          <Button
            variant="outline-secondary"
            size="sm"
            onClick={() => setIsEditing(true)}
            className="ml-1"
          >
            Edit
          </Button>
          <Button
            variant="danger"
            size="sm"
            onClick={() => onDelete(task.id)}
            className="ml-1"
          >
            Delete
          </Button>
        </>
      )}
    </div>
  );
};

export default Task;
