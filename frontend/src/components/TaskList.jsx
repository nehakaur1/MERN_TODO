import React from 'react';
import TaskItem from './TaskItem';

export default function TaskList({ tasks, onChange }) {
  if (!tasks.length) return <p>No tasks yet.</p>;
  return (
    <ul className="task-list">
      {tasks.map(task => (
        <TaskItem key={task._id} task={task} onChange={onChange} />
      ))}
    </ul>
  );
}
