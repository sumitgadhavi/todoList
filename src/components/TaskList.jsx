import React from 'react';
import { RiDeleteBin6Fill } from "react-icons/ri";

function TaskList({
  tasks,
  toggleTask,
  deleteTask,
}) {
  return (
    <div className="task-list">
      {tasks.map((task) => (
        <div
          className={`task-item ${task.completed ? "completed" : ""}`}
          key={task.id}
        >

          <div
            className={`task-check ${task.completed ? "checked" : ""}`}
            onClick={() => toggleTask(task.id)}
          >
            {task.completed && "✓"}
          </div>

          <span className="task-title">{task.title}</span>

          {task.completed && (
            <button
              className="delete-btn"
              onClick={() => deleteTask(task.id)}
            >
              <RiDeleteBin6Fill />
            </button>
          )}


        </div>
      ))}
    </div>
  );
}

export default TaskList;
