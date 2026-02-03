import React, { useState } from "react";

function TaskForm({ addTask }) {
  const [title, setTitle] = useState("")
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title.trim()) return;

    const newTask = {
      id: Date.now(),      
      title: title.trim(),
      completed: false,
    };

    addTask(newTask);      
    setTitle("");          
  };

  return (
    <form className="task-input-wrapper" onSubmit={handleSubmit}>
      <input
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Enter task"
      />
      <button type="submit">+</button>
    </form>
  );
}

export default TaskForm;
