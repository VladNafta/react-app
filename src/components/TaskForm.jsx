import { useState } from "react";
import { Button, Form } from "react-bootstrap";
import "./TaskForm.css";

const TaskForm = ({ onAddTask }) => {
  const [taskName, setTaskName] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (taskName.trim()) {
      onAddTask(taskName);
      setTaskName("");
    }
  };

  return (
    <Form onSubmit={handleSubmit} className="task-form">
      <Form.Group controlId="formTaskName">
        <Form.Control
          type="text"
          placeholder="Enter a new task"
          value={taskName}
          onChange={(e) => setTaskName(e.target.value)}
        />
      </Form.Group>
      <Button variant="primary" type="submit">
        Add Task
      </Button>
    </Form>
  );
};

export default TaskForm;
