import "./App.css"
import { BrowserRouter, Routes, Route } from "react-router-dom";
import ProjectsList from "./pages/ProjectsList";
import ProjectBoard from "./pages/ProjectBoard";
import MyTasks from "./pages/MyTasks";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<ProjectsList />} />
        <Route path="/project/:id" element={<ProjectBoard />} />
        <Route path="/my-tasks" element={<MyTasks />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;