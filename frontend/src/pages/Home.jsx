import React, { useEffect, useState } from 'react';
import API from '../api/api';
import AddTask from '../components/AddTask';
import TaskList from '../components/TaskList';

export default function Home() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all'); // all, completed, pending

  const fetchTasks = async () => {
    try {
      setLoading(true);
      const res = await API.get('/tasks');
      setTasks(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchTasks(); }, []);

  const filtered = tasks.filter(t => {
    if (filter === 'all') return true;
    if (filter === 'completed') return t.completed;
    return !t.completed;
  });

  return (
    <div className="container">
      <AddTask onTaskAdded={fetchTasks} />
      <div style={{marginBottom:12}}>
        <button onClick={() => setFilter('all')}>All</button>
        <button onClick={() => setFilter('pending')}>Pending</button>
        <button onClick={() => setFilter('completed')}>Completed</button>
      </div>
      {loading ? <p>Loading...</p> : <TaskList tasks={filtered} onChange={fetchTasks} />}
    </div>
  );
}
