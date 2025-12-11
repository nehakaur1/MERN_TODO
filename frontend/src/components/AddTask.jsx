import React, { useState } from 'react';
import API from '../api/api';

export default function AddTask({ onTaskAdded }) {
  const [title, setTitle] = useState('');
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    try {
      setSaving(true);
      await API.post('/tasks', { title });
      setTitle('');
      onTaskAdded();
    } catch (err) {
      console.error(err);
      alert('Failed to add task');
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="add-task-form">
      <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Add a new task..." />
      <button type="submit" disabled={saving}>{saving ? 'Adding...' : 'Add'}</button>
    </form>
  );
}
