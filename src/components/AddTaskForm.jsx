import React, { useState } from "react";

const AddTaskForm = ({ onAdd }) => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [status, setStatus] = useState("To Do");
  const [dueDate, setDueDate] = useState("");

  const handleSubmit = e => {
    e.preventDefault();
    if (!title) return;
    onAdd({ title, description, priority, status, dueDate });
    setTitle(""); setDescription(""); setPriority("Medium"); setStatus("To Do"); setDueDate("");
  };

  return (
    <form className="add-task-form" onSubmit={handleSubmit}>
      <input 
        type="text" placeholder="Task title" 
        value={title} onChange={e => setTitle(e.target.value)} 
      />
      <textarea 
        placeholder="Description" 
        value={description} onChange={e => setDescription(e.target.value)} 
      />
      <select value={priority} onChange={e => setPriority(e.target.value)}>
        <option>High</option>
        <option>Medium</option>
        <option>Low</option>
      </select>
      <select value={status} onChange={e => setStatus(e.target.value)}>
        <option>To Do</option>
        <option>In Progress</option>
        <option>Done</option>
      </select>
      <input 
        type="date" value={dueDate} onChange={e => setDueDate(e.target.value)} 
      />
      <button type="submit">Add Task</button>
    </form>
  );
};

export default AddTaskForm;