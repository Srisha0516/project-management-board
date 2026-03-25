import React from "react";

const colors = {
  High: "#f03e3e",
  Medium: "#fcc419",
  Low: "#37b24d"
};

const TaskCard = ({ task }) => {
  const today = new Date();
  const dueDate = task.dueDate ? new Date(task.dueDate) : null;
  const isOverdue = dueDate && dueDate < today;

  return (
    <div
      draggable
      className={`task-card ${isOverdue ? "overdue" : ""}`}
      data-priority={task.priority}
      style={{ borderLeft: `6px solid ${colors[task.priority] || "#868e96"}` }}
    >
      <p style={{ margin: 0, fontWeight: 500 }}>{task.title}</p>
      {task.description && (
        <small style={{ display: "block", marginTop: 2 }}>{task.description}</small>
      )}
      <small style={{ display: "block", marginTop: 5, opacity: 0.8 }}>
        {task.priority} {task.dueDate && `| Due: ${task.dueDate}`}
      </small>
    </div>
  );
};

export default TaskCard;