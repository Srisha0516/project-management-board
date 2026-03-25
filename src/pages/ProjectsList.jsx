// File: src/pages/ProjectsList.jsx
import { useContext, useState } from "react";
import { AppContext } from "../context/AppContext";
import { useNavigate } from "react-router-dom";

export default function ProjectsList() {
  const { state, dispatch } = useContext(AppContext);
  const [name, setName] = useState("");
  const navigate = useNavigate();

  const addProject = () => {
    if (!name) return;

    const newProject = {
      id: Date.now(),
      name,
      tasks: []
    };

    dispatch({ type: "ADD_PROJECT", payload: newProject });
    setName("");
  };

  return (
    <div style={{ padding: 20 }}>
      <h1 style={{ marginBottom: 20 }}>Project Management Board 🚀</h1>

      {/* Add Project Form */}
      <div style={{ marginBottom: 20, display: "flex", gap: 10 }}>
        <input
          placeholder="Enter project name"
          value={name}
          onChange={e => setName(e.target.value)}
          style={{
            flex: 1,
            padding: 8,
            borderRadius: 5,
            border: "1px solid #555",
            backgroundColor: "#2c2c3c",
            color: "#fff"
          }}
        />
        <button onClick={addProject}>Add Project</button>
      </div>

      {/* Project Cards */}
      <div>
        {state.projects.map(project => {
          const totalTasks = project.tasks.length;
          const doneTasks = project.tasks.filter(t => t.status === "Done")
            .length;
          const progressPercent =
            totalTasks > 0 ? Math.round((doneTasks / totalTasks) * 100) : 0;

          return (
            <div
              key={project.id}
              onClick={() => navigate(`/project/${project.id}`)}
              style={{
                border: "1px solid #555",
                padding: 15,
                marginTop: 10,
                cursor: "pointer",
                borderRadius: 8,
                backgroundColor: "#2c2c3c",
                transition: "0.2s"
              }}
              onMouseEnter={e =>
                (e.currentTarget.style.backgroundColor = "#3a3a50")
              }
              onMouseLeave={e =>
                (e.currentTarget.style.backgroundColor = "#2c2c3c")
              }
            >
              <h3 style={{ margin: 0 }}>{project.name}</h3>
              <p style={{ margin: "5px 0" }}>Tasks: {project.tasks.length}</p>

              {/* Progress Bar */}
              {totalTasks > 0 && (
                <div
                  style={{
                    background: "#555",
                    borderRadius: 5,
                    height: 10,
                    width: "100%",
                    marginTop: 5
                  }}
                >
                  <div
                    style={{
                      width: `${progressPercent}%`,
                      background: "#4c6ef5",
                      height: "100%",
                      borderRadius: 5,
                      transition: "0.3s"
                    }}
                  ></div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}