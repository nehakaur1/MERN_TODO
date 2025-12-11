import React, { useState } from 'react';
import API from '../api/api';

export default function TaskItem({ task, onChange }) {
  const [updating, setUpdating] = useState(false);

  const toggleComplete = async () => {
    try {
      setUpdating(true);
      await API.put(`/tasks/${task._id}`, { completed: !task.completed });
      onChange();
    } catch (err) {
      console.error(err);
      alert('Failed to update task');
    } finally {
      setUpdating(false);
    }
  };

  const deleteTask = async () => {
    if (!confirm('Delete this task?')) return;
    try {
      await API.delete(`/tasks/${task.__id ? task._id : task._id}`); // fallback
      onChange();
    } catch (err) {
      console.error(err);
      alert('Failed to delete task');
    }
  };

  return (
    <li className={`task-item ${task.completed ? 'done' : ''}`}>
      <label>
        <input type="checkbox" checked={task.completed} onChange={toggleComplete} disabled={updating} />
        <span>{task.title}</span>
      </label>
      <button onClick={deleteTask}>Delete</button>
    </li>
  );
}
