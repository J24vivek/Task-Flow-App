import React, { useState, useEffect } from 'react';

export default function TaskForm({ onSubmit, editingTask, onCancel }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState('medium');
  const [dueDate, setDueDate] = useState('');

  useEffect(() => {
    if (editingTask) {
      setTitle(editingTask.title);
      setDescription(editingTask.description || '');
      setPriority(editingTask.priority);
      setDueDate(editingTask.dueDate ? editingTask.dueDate.slice(0, 16) : '');
    }
  }, [editingTask]);

  const resetForm = () => {
    setTitle('');
    setDescription('');
    setPriority('medium');
    setDueDate('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    onSubmit({ title, description, priority, dueDate: dueDate || null });

    if (!editingTask) resetForm();
  };

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <div className="form-header">
        <p className="eyebrow">{editingTask ? 'MAKE AN UPDATE' : 'QUICK CAPTURE'}</p>
        <h2>{editingTask ? 'Edit task' : 'What needs your attention?'}</h2>
      </div>
      <label className="form-field">
        <span>Task title</span>
        <input
          type="text"
          placeholder="e.g. Prepare the project proposal"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
      </label>
      <label className="form-field">
        <span>Notes <span className="field-optional">(optional)</span></span>
        <textarea
          placeholder="Add a few details to help you get started"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
      </label>
      <div className="form-row">
        <label className="form-field">
          <span>Priority</span>
          <select value={priority} onChange={(e) => setPriority(e.target.value)}>
            <option value="low">Low priority</option>
            <option value="medium">Medium priority</option>
            <option value="high">High priority</option>
          </select>
        </label>
        <label className="form-field">
          <span>Due date <span className="field-optional">(optional)</span></span>
          <input
            type="datetime-local"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
          />
        </label>
      </div>
      <div className="form-actions">
        <button className="primary-button" type="submit">
          {editingTask ? 'Save changes' : 'Add task'}
          <span aria-hidden="true">→</span>
        </button>
        {editingTask && (
          <button className="secondary-button" type="button" onClick={onCancel}>Cancel</button>
        )}
      </div>
    </form>
  );
}
