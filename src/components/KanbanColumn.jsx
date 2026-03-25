import React from "react";
import TaskCard from "./TaskCard";

const KanbanColumn = ({ column, project, filterPriority, onDrop, onDragOver }) => {
  return (
    <div className="kanban-column" onDrop={onDrop} onDragOver={onDragOver}>
      <h3 style={{ textAlign: "center", color: "#4c6ef5", marginBottom: 10 }}>
        {column}
      </h3>
      {project.tasks
        .filter(task => task.status === column)
        .filter(task => !filterPriority || task.priority === filterPriority)
        .map(task => <TaskCard key={task.id} task={task} />)}
    </div>
  );
};

export default KanbanColumn;