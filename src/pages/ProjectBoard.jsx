// File: src/pages/ProjectBoard.jsx
import { useParams } from "react-router-dom";
import { useContext, useState } from "react";
import { AppContext } from "../context/AppContext";
import KanbanColumn from "../components/KanbanColumn";
import AddTaskForm from "../components/AddTaskForm";

const columns = ["Backlog", "To Do", "In Progress", "In Review", "Done"];

export default function ProjectBoard() {
  const { id } = useParams();
  const { state } = useContext(AppContext);
  const project = state.projects.find(p => p.id === Number(id));

  const [filterPriority, setFilterPriority] = useState("");

  if (!project) return <h2 style={{ padding: 20 }}>No Project Found</h2>;

  return (
    <div style={{ padding: 20 }}>
      <h2 style={{ marginBottom: 20 }}>{project.name}</h2>

      {/* Add Task Form */}
      <AddTaskForm projectId={project.id} />

      {/* Priority Filter */}
      <div style={{ marginTop: 15, marginBottom: 10 }}>
        <label style={{ marginRight: 10 }}>Filter by Priority: </label>
        <select
          value={filterPriority}
          onChange={e => setFilterPriority(e.target.value)}
          style={{
            padding: 6,
            borderRadius: 5,
            border: "1px solid #555",
            backgroundColor: "#2c2c3c",
            color: "#fff"
          }}
        >
          <option value="">All</option>
          <option value="P0">P0</option>
          <option value="P1">P1</option>
          <option value="P2">P2</option>
          <option value="P3">P3</option>
        </select>
      </div>

      {/* Kanban Board Columns */}
      <div
        style={{
          display: "flex",
          gap: "20px",
          marginTop: 20,
          overflowX: "auto", // horizontal scroll for small screens
          paddingBottom: 10
        }}
      >
        {columns.map(col => (
          <KanbanColumn
            key={col}
            column={col}
            project={project}
            filterPriority={filterPriority}
          />
        ))}
      </div>
    </div>
  );
}