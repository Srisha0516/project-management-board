import { useContext, useState } from "react";
import { AppContext } from "../context/AppContext";

export default function MyTasks() {
  const { state } = useContext(AppContext);

  // Replace with your "logged-in user" name for now
  const currentUser = "Me";

  const myTasks = state.projects.flatMap(project =>
    project.tasks
      .filter(task => task.assignee === currentUser)
      .map(task => ({ ...task, projectName: project.name }))
  );

  return (
    <div style={{ padding: 20 }}>
      <h1>My Tasks</h1>
      {myTasks.length === 0 ? (
        <p>No tasks assigned to you.</p>
      ) : (
        <div>
          {myTasks.map(task => (
            <div
              key={task.id}
              style={{
                border: "1px solid #ccc",
                borderRadius: 8,
                padding: 10,
                marginBottom: 10,
                background: task.dueDate && task.dueDate < new Date().toISOString().split("T")[0] ? "#ffe6e6" : "white"
              }}
            >
              <p><strong>{task.title}</strong> ({task.projectName})</p>
              <p>Priority: {task.priority}</p>
              {task.dueDate && <p>Due: {task.dueDate}</p>}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}