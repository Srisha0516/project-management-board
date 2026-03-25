import { createContext, useReducer, useEffect } from "react";

export const AppContext = createContext();

const initialState = {
  projects: [],
  currentUser: "User"
};

function reducer(state, action) {
  switch (action.type) {
    case "ADD_PROJECT":
      return {
        ...state,
        projects: [...state.projects, action.payload]
      };

    case "ADD_TASK":
      return {
        ...state,
        projects: state.projects.map(p =>
          p.id === action.payload.projectId
            ? { ...p, tasks: [...p.tasks, action.payload.task] }
            : p
        )
      };

    case "MOVE_TASK":
      return {
        ...state,
        projects: state.projects.map(p => {
          if (p.id !== action.payload.projectId) return p;

          const updatedTasks = p.tasks.map(t =>
            t.id === action.payload.taskId
              ? { ...t, status: action.payload.status }
              : t
          );

          return { ...p, tasks: updatedTasks };
        })
      };

    default:
      return state;
  }
}

export const AppProvider = ({ children }) => {
  const [state, dispatch] = useReducer(
    reducer,
    JSON.parse(localStorage.getItem("data")) || initialState
  );

  useEffect(() => {
    localStorage.setItem("data", JSON.stringify(state));
  }, [state]);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
};