import React from 'react';

export default function TaskItem({ task, onToggle, onEdit, onDelete }) {
  const isOverdue = !task.completed && task.dueDate && new Date(task.dueDate) < new Date();

  return (
    <article className={`task-item priority-${task.priority} ${task.completed ? 'completed' : ''} ${isOverdue ? 'overdue' : ''}`}>
      <div className="task-main">
        <input
          className="task-checkbox"
          type="checkbox"
          checked={task.completed}
          aria-label={`${task.completed ? 'Reopen' : 'Complete'} ${task.title}`}
          onChange={() => onToggle(task)}
        />
        <div className="task-copy">
          <h4>{task.title}</h4>
          {task.description && <p>{task.description}</p>}
          <div className="task-meta">
            <span className="badge">{task.priority}</span>
            {task.dueDate && (
              <span className={isOverdue ? 'due overdue-text' : 'due'}>
                Due {new Date(task.dueDate).toLocaleString(undefined, {
                  month: 'short',
                  day: 'numeric',
                  year: 'numeric',
                  hour: 'numeric',
                  minute: '2-digit'
                })}
              </span>
            )}
          </div>
        </div>
      </div>
      <div className="task-actions">
        <button type="button" onClick={() => onEdit(task)}>Edit</button>
        <button type="button" onClick={() => onDelete(task._id)}>Delete</button>
      </div>
    </article>
  );
}
